const page = document.querySelector(".page");
const sidebar = document.querySelector(".sidebar");
const themebtn = document.querySelector("#theme-btn");
const collapseBtn = document.querySelector(".collapse-btn");

const setOpen = (open) => {
  sidebar.classList.toggle("open", open);
  collapseBtn.setAttribute("aria-expanded", open);
  collapseBtn.setAttribute(
    "aira-label",
    open ? "Collapse sidebar" : "Expand sidebar",
  );
};

collapseBtn.addEventListener("click", () =>
  setOpen(!sidebar.classList.contains("opens")),
);

themebtn.addEventListener("click", () => {
  const dark = page.classList.toggle("dark");

  themebtn.setAttribute("aria-pressed", dark);
});

lucide.createIcons();
