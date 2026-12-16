"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector("#auth-card");

  const loginForm = document.querySelector("#login-form");
  const registerForm = document.querySelector("#register-form");

  const loginMessage = document.querySelector("#login-message");
  const registerMessage = document.querySelector("#register-message");

  const switchButtons = document.querySelectorAll("[data-switch]");

  // Switch between login and registration
  function switchForm(form) {
    const isRegister = form === "register";

    card.classList.toggle("register", isRegister);

    loginMessage.textContent = "";
    registerMessage.textContent = "";

    // Keep keyboard focus in the newly visible form.
    const target = isRegister
      ? document.querySelector("#register-name")
      : document.querySelector("#login-email");

    window.setTimeout(() => {
      target?.focus({ preventScroll: true });
    }, 300);
  }

  switchButtons.forEach((button) => {
    button.addEventListener("click", () => {
      switchForm(button.dataset.switch);
    });
  });

  // Login form
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    loginMessage.textContent = "";

    if (!loginForm.reportValidity()) {
      return;
    }

    const formData = new FormData(loginForm);

    const email = formData.get("email").trim();

    loginMessage.textContent = `Login form validated for ${email}. Connect your authentication backend to sign in.`;
  });

  // Registration form
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    registerMessage.textContent = "";

    if (!registerForm.reportValidity()) {
      return;
    }

    const password = registerForm.querySelector("#register-password").value;

    const confirmPassword =
      registerForm.querySelector("#confirm-password").value;

    if (password !== confirmPassword) {
      registerMessage.textContent = "Passwords do not match.";
      registerForm.querySelector("#confirm-password").focus();
      return;
    }

    if (!document.querySelector("#terms").checked) {
      registerMessage.textContent = "Please accept the terms and conditions.";
      return;
    }

    registerMessage.textContent =
      "Registration form validated. Connect your backend to create an account.";
  });

  // Forgot password placeholder
  document
    .querySelector("#forgot-password")
    .addEventListener("click", (event) => {
      event.preventDefault();

      loginMessage.textContent =
        "Password recovery needs to be connected to your authentication backend.";
    });
});
