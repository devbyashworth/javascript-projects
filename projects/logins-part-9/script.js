"use strict";

// ========================================
// ELEMENTS
// ========================================

const card = document.querySelector(".card");

const forms = {
  login: document.querySelector("#loginForm"),
  register: document.querySelector("#registerForm"),
};

const switchButtons = document.querySelectorAll("[data-switch]");

// ========================================
// SWITCH BETWEEN LOGIN & REGISTER
// ========================================

function switchForm(type) {
  if (!card || !forms[type]) return;

  const isRegister = type === "register";

  card.classList.toggle("is-register", isRegister);
  card.classList.toggle("is-login", !isRegister);

  Object.entries(forms).forEach(([name, form]) => {
    const active = name === type;

    form.classList.toggle("active", active);
    form.inert = !active;
    form.setAttribute("aria-hidden", String(!active));

    if (!active) {
      form.reset();
      clearErrors(form);
    }
  });

  const firstInput = forms[type].querySelector("input");

  if (firstInput) {
    window.setTimeout(() => {
      firstInput.focus({ preventScroll: true });
    }, 450);
  }
}

switchButtons.forEach((button) => {
  button.addEventListener("click", () => {
    switchForm(button.dataset.switch);
  });
});

// ========================================
// PASSWORD VISIBILITY
// ========================================

document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);

    if (!input) return;

    const isVisible = input.type === "text";

    input.type = isVisible ? "password" : "text";

    button.setAttribute(
      "aria-label",
      isVisible ? "Show password" : "Hide password",
    );

    button.setAttribute("aria-pressed", String(!isVisible));

    const icon = button.querySelector("i");

    if (icon) {
      icon.classList.toggle("ph-eye", isVisible);
      icon.classList.toggle("ph-eye-slash", !isVisible);
    }
  });
});

// ========================================
// FORM ERROR HANDLING
// ========================================

function clearErrors(form) {
  form.querySelectorAll(".form-group").forEach((group) => {
    group.classList.remove("has-error");

    const error = group.querySelector(".field-error");
    const input = group.querySelector("input");

    if (error) error.textContent = "";

    if (input) {
      input.removeAttribute("aria-invalid");
    }
  });

  const status = form.querySelector(".form-status");

  if (status) status.textContent = "";
}

function showError(input, message) {
  const group = input.closest(".form-group");

  if (!group) return;

  const error = group.querySelector(".field-error");

  group.classList.add("has-error");

  input.setAttribute("aria-invalid", "true");

  if (error) {
    error.textContent = message;
  }
}

// ========================================
// VALIDATE FORM
// ========================================

function validateForm(form) {
  clearErrors(form);

  const inputs = form.querySelectorAll(".form-group input");

  let isValid = true;
  let firstInvalid = null;

  inputs.forEach((input) => {
    input.setCustomValidity("");

    if (
      input.id === "confirmPassword" &&
      input.value !== document.querySelector("#registerPassword").value
    ) {
      input.setCustomValidity("Passwords do not match.");
    }

    if (!input.checkValidity()) {
      isValid = false;

      let message = "Please check this field.";

      if (input.validity.valueMissing) {
        message = "This field is required.";
      } else if (input.validity.typeMismatch) {
        message = "Please enter a valid email address.";
      } else if (input.validity.tooShort) {
        message = `Please enter at least ${input.minLength} characters.`;
      } else if (input.id === "confirmPassword") {
        message = "Your passwords do not match.";
      }

      showError(input, message);

      if (!firstInvalid) {
        firstInvalid = input;
      }
    }
  });

  const terms = form.querySelector('input[name="terms"]');

  if (terms && !terms.checked) {
    isValid = false;

    const status = form.querySelector(".form-status");

    if (status) {
      status.textContent = "Please accept the terms to continue.";
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
  }

  return isValid;
}

// ========================================
// FORM SUBMISSION
// ========================================

Object.entries(forms).forEach(([type, form]) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm(form)) return;

    const status = form.querySelector(".form-status");

    if (status) {
      status.textContent =
        type === "login"
          ? "Validation successful. Connect your authentication service to sign in."
          : "Validation successful. Connect your authentication service to create your account.";
    }
  });
});

// ========================================
// CLEAR ERRORS WHILE TYPING
// ========================================

document.querySelectorAll(".auth-form input").forEach((input) => {
  input.addEventListener("input", () => {
    const group = input.closest(".form-group");

    if (group) {
      group.classList.remove("has-error");

      const error = group.querySelector(".field-error");

      if (error) error.textContent = "";

      input.removeAttribute("aria-invalid");
    }

    const form = input.closest(".auth-form");
    const status = form?.querySelector(".form-status");

    if (status) status.textContent = "";
  });
});

// ========================================
// COPYRIGHT YEAR
// ========================================

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// ========================================
// INITIAL STATE
// ========================================

switchForm("login");
