/* Heartstrong Coffee demo — shared, dependency-free form handling.
   There is no backend: every form is intercepted, shows a toast, then either
   navigates (data-redirect) or swaps in a confirmation panel (data-confirm). */

(function () {
  "use strict";

  // Clear the FOUC guard once the DOM + Tailwind CDN are in.
  function markReady() {
    document.documentElement.classList.add("tw-ready");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", markReady);
  } else {
    markReady();
  }

  // --- Toast --------------------------------------------------------------
  function showToast(message) {
    var existing = document.getElementById("hc-toast");
    if (existing) existing.remove();

    var toast = document.createElement("div");
    toast.id = "hc-toast";
    toast.className =
      "hc-toast fixed top-5 right-5 z-50 flex items-center gap-2 rounded-lg " +
      "bg-coffee-600 text-white px-4 py-3 shadow-lg shadow-coffee-900/20";
    toast.setAttribute("role", "status");
    toast.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">' +
      '<path fill-rule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.42l2.793 2.793 6.793-6.793a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>' +
      '<span class="text-sm font-medium"></span>';
    toast.querySelector("span").textContent = message;
    document.body.appendChild(toast);

    setTimeout(function () {
      toast.style.transition = "opacity 0.4s ease";
      toast.style.opacity = "0";
      setTimeout(function () {
        toast.remove();
      }, 400);
    }, 2600);
  }

  // --- Inline error helper -------------------------------------------------
  function setError(form, message) {
    var slot = form.querySelector("[data-error]");
    if (!slot) return;
    if (message) {
      slot.textContent = message;
      slot.classList.remove("hidden");
    } else {
      slot.textContent = "";
      slot.classList.add("hidden");
    }
  }

  // --- Confirmation panel swap --------------------------------------------
  function showConfirm(form) {
    var card = form.closest("[data-card]") || form.parentElement;
    var tpl = document.getElementById(form.dataset.confirm);
    if (!card || !tpl) return;

    // Build a simple order number for the order page (cosmetic only).
    var html = tpl.innerHTML.replace(
      /\{\{order\}\}/g,
      "HC-" + String(100000 + Math.floor((Date.now() % 900000))),
    );
    var panel = document.createElement("div");
    panel.className = "hc-rise";
    panel.innerHTML = html;
    card.innerHTML = "";
    card.appendChild(panel);
  }

  // --- Wire up every demo form --------------------------------------------
  function initForms() {
    var forms = document.querySelectorAll("form[data-demo]");
    forms.forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Signup: passwords must match (only real validation in the app).
        if (form.dataset.matchPasswords === "true") {
          var pw = form.querySelector('input[autocomplete="new-password"]');
          var confirm = form.querySelector('input[data-confirm-password]');
          if (pw && confirm && pw.value !== confirm.value) {
            setError(form, "Passwords don't match. Please try again.");
            confirm.focus();
            return;
          }
        }
        setError(form, "");

        showToast(form.dataset.toast || "Success!");

        if (form.dataset.confirm) {
          // Terminal step: swap in confirmation panel after the toast shows.
          setTimeout(function () {
            showConfirm(form);
          }, 700);
        } else if (form.dataset.redirect) {
          setTimeout(function () {
            window.location.href = form.dataset.redirect;
          }, 900);
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initForms);
  } else {
    initForms();
  }
})();
