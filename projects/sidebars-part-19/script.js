(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const root = document.documentElement;
  const shell = $(".app-shell");
  const menuButton = $("#mobileMenuButton");
  const collapseButton = $("#collapseButton");
  const overlay = $("#sidebarOverlay");
  const searchBox = $("#searchBox");
  const searchInput = $("#sidebarSearch");
  const noResults = $("#noResults");
  const themeToggle = $("#themeToggle");
  const logoutButton = $("#logoutButton");
  const navLinks = $$(".nav-link[href]");
  const mobile = matchMedia("(max-width: 768px)");

  const store = {
    get: (k) => {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set: (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* storage unavailable */
      }
    },
  };

  /* ---------- Date ---------- */
  const dateEl = $("#currentDate");
  if (dateEl) {
    const now = new Date();
    dateEl.dateTime = now.toISOString().slice(0, 10);
    dateEl.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
  }

  /* ---------- Desktop collapse ---------- */
  const isCollapsed = () => shell.classList.contains("is-collapsed");

  function syncTooltips() {
    // Labels are hidden when collapsed, so expose them as tooltips
    const show = isCollapsed() && !mobile.matches;
    $$(".nav-link, .theme-switch").forEach((el) => {
      const label = $(".nav-text", el)?.textContent.trim();
      if (show && label) el.title = label;
      else el.removeAttribute("title");
    });
  }

  function setCollapsed(collapsed, persist = true) {
    shell.classList.toggle("is-collapsed", collapsed);
    const label = collapsed ? "Expand sidebar" : "Collapse sidebar";
    collapseButton.setAttribute("aria-expanded", String(!collapsed));
    collapseButton.setAttribute("aria-label", label);
    collapseButton.title = label;
    syncTooltips();
    if (persist) store.set("sa-collapsed", collapsed ? "1" : "0");
  }

  /* ---------- Mobile drawer ---------- */
  const isOpen = () => shell.classList.contains("is-mobile-open");

  function setOpen(open, { restoreFocus = true } = {}) {
    shell.classList.toggle("is-mobile-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );
    if (open) searchInput.focus({ preventScroll: true });
    else if (restoreFocus) menuButton.focus({ preventScroll: true });
  }

  /* ---------- Theme ---------- */
  function setTheme(dark, persist = true) {
    root.classList.toggle("dark-theme", dark);
    themeToggle.setAttribute("aria-checked", String(dark));
    $(".theme-icon i", themeToggle).className = dark
      ? "ph ph-sun"
      : "ph ph-moon";
    $('meta[name="theme-color"]')?.setAttribute(
      "content",
      dark ? "#10131b" : "#f4f6fb",
    );
    if (persist) store.set("sa-theme", dark ? "dark" : "light");
  }

  /* ---------- Menu search ---------- */
  function filterMenu() {
    const q = searchInput.value.trim().toLowerCase();
    let total = 0;

    $$(".sidebar-navigation .nav").forEach((list) => {
      let visible = 0;
      $$("li", list).forEach((li) => {
        const match = !q || li.textContent.toLowerCase().includes(q);
        li.hidden = !match;
        if (match) visible++;
      });
      const label = list.previousElementSibling;
      if (label?.classList.contains("section-label"))
        label.hidden = visible === 0;
      total += visible;
    });

    noResults.hidden = total > 0;
  }

  /* ---------- Active link ---------- */
  function setActive(hash) {
    const target = navLinks.find((l) => l.getAttribute("href") === hash);
    if (!target) return;
    navLinks.forEach((l) => {
      const on = l === target;
      l.classList.toggle("active", on);
      on
        ? l.setAttribute("aria-current", "page")
        : l.removeAttribute("aria-current");
    });
  }

  /* ---------- Events ---------- */
  collapseButton.addEventListener("click", () => setCollapsed(!isCollapsed()));
  menuButton.addEventListener("click", () => setOpen(!isOpen()));
  overlay.addEventListener("click", () => setOpen(false));
  themeToggle.addEventListener("click", () =>
    setTheme(!root.classList.contains("dark-theme")),
  );

  searchBox.addEventListener("click", () => {
    if (isCollapsed() && !mobile.matches) {
      setCollapsed(false);
      searchInput.focus();
    }
  });

  searchInput.addEventListener("input", filterMenu);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchInput.value) {
      e.stopPropagation();
      searchInput.value = "";
      filterMenu();
    }
  });

  navLinks.forEach((link) =>
    link.addEventListener("click", () => {
      setActive(link.getAttribute("href"));
      if (mobile.matches && isOpen()) setOpen(false, { restoreFocus: false });
    }),
  );

  window.addEventListener("hashchange", () => setActive(location.hash));

  logoutButton.addEventListener("click", () => {
    if (confirm("Log out of Student Admin?")) {
      // TODO: replace with your real logout (clear session, redirect to login)
      console.info("Logout confirmed");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      return;
    }
    // "/" focuses the menu search (unless the user is already typing somewhere)
    const t = e.target;
    const typing =
      t instanceof HTMLElement &&
      (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      if (mobile.matches) setOpen(true);
      else if (isCollapsed()) setCollapsed(false);
      searchInput.focus();
    }
  });

  // Close the drawer if the viewport grows to desktop size
  mobile.addEventListener("change", (e) => {
    if (!e.matches) setOpen(false, { restoreFocus: false });
    syncTooltips();
  });

  // Follow the OS theme until the user picks one manually
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!store.get("sa-theme")) setTheme(e.matches, false);
  });

  /* ---------- Init ---------- */
  setTheme(root.classList.contains("dark-theme"), false);
  setCollapsed(store.get("sa-collapsed") === "1", false);
  if (location.hash) setActive(location.hash);
})();
