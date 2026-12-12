const card = document.querySelector(".card");

document.querySelectorAll(".switch-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    card.classList.add("has-toggled");
    card.classList.toggle("register");
  });
});
