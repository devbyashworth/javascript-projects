const page = document.querySelector(".page");
const sidebar = document.querySelector(".sidebar");

const collapseBtn = document.querySelector("#collapse-btn");
const themeBtn = document.querySelector("#theme-btn");
const searchInput = document.querySelector("#search-input");

const navItems = document.querySelectorAll(".item");
const pageTitle = document.querySelector("#page-title");

// =========================
// SIDEBAR
// =========================

function setOpen(open) {
  sidebar.classList.toggle("open", open);

  collapseBtn.setAttribute("aria-expanded", String(open));

  collapseBtn.setAttribute(
    "aria-label",
    open ? "Collapse sidebar" : "Expand sidebar",
  );

  collapseBtn.innerHTML = open
    ? '<i data-lucide="panel-left-close"></i>'
    : '<i data-lucide="panel-left"></i>';

  lucide.createIcons();
}

collapseBtn.addEventListener("click", () => {
  const isOpen = sidebar.classList.contains("open");

  setOpen(!isOpen);
});

// =========================
// THEME
// =========================

function setTheme(dark) {
  page.classList.toggle("dark", dark);

  themeBtn.setAttribute("aria-pressed", String(dark));

  themeBtn.setAttribute(
    "aria-label",
    dark ? "Switch to light theme" : "Switch to dark theme",
  );

  localStorage.setItem("dashboard-theme", dark ? "dark" : "light");
}

const savedTheme = localStorage.getItem("dashboard-theme");

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

setTheme(savedTheme ? savedTheme === "dark" : prefersDark);

themeBtn.addEventListener("click", () => {
  const dark = !page.classList.contains("dark");

  setTheme(dark);
});

// =========================
// NAVIGATION
// =========================

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((navItem) => {
      navItem.classList.remove("active");
      navItem.removeAttribute("aria-current");
    });

    item.classList.add("active");
    item.setAttribute("aria-current", "page");

    const selectedPage = item.dataset.page;

    pageTitle.textContent = item.querySelector("span:not(.badge)").textContent;

    console.log(`Navigated to: ${selectedPage}`);
  });
});

// =========================
// SEARCH
// =========================

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();

  navItems.forEach((item) => {
    const label = item
      .querySelector("span:not(.badge)")
      .textContent.toLowerCase();

    const matches = label.includes(query);

    item.style.display = matches ? "flex" : "none";
  });
});

// =========================
// OTHER ACTIONS
// =========================

document.querySelector("#settings-btn").addEventListener("click", () => {
  console.log("Settings clicked");
});

document.querySelector("#add-btn").addEventListener("click", () => {
  console.log("Add clicked");
});

document.querySelector("#logout-btn").addEventListener("click", () => {
  console.log("Logout clicked");
});

// =========================
// INITIALIZATION
// =========================

lucide.createIcons();
