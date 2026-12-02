/* Brightside — plain JavaScript interactions */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation: toggle visibility and keep ARIA state in sync.
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    // Close the menu with Escape for keyboard users.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        primaryNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.focus();
      }
    });
  }

  // Contact form: client-side validation and an accessible success message.
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  const fields = {
    name: {
      input: document.querySelector("#name"),
      error: document.querySelector("#name-error"),
      validate: (value) => value.trim().length >= 2 ? "" : "Please enter at least 2 characters."
    },
    email: {
      input: document.querySelector("#email"),
      error: document.querySelector("#email-error"),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address."
    },
    message: {
      input: document.querySelector("#message"),
      error: document.querySelector("#message-error"),
      validate: (value) => value.trim().length >= 10 ? "" : "Please enter at least 10 characters."
    }
  };

  function validateField(field) {
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("invalid", Boolean(message));
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  Object.values(fields).forEach((field) => {
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("invalid")) validateField(field);
    });
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.textContent = "";
      const isValid = Object.values(fields).map(validateField).every(Boolean);

      if (!isValid) {
        const firstInvalid = Object.values(fields).find((field) => field.input.getAttribute("aria-invalid") === "true");
        if (firstInvalid) firstInvalid.input.focus();
        status.textContent = "Please correct the highlighted fields.";
        status.style.color = "#bd3d3d";
        return;
      }

      // Demo-only behavior: no backend endpoint is connected.
      const firstName = fields.name.input.value.trim().split(/\s+/)[0];
      status.style.color = "#21845e";
      status.textContent = `Thanks, ${firstName}! Your form passed validation. This demo does not send messages to a server.`;
      form.reset();
      Object.values(fields).forEach((field) => {
        field.error.textContent = "";
        field.input.classList.remove("invalid");
        field.input.setAttribute("aria-invalid", "false");
      });
    });
  }

  // Keep the footer year current without manually editing the HTML each year.
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});
