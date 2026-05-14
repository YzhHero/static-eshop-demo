// service-unavailable.js — intercepts all "write/account" interactions and
// routes them to login.html with the "service temporarily unavailable" message.

(function () {
  const NS = (window.SE = window.SE || {});

  function gotoLogin() {
    window.location.href = NS.rootUrl ? NS.rootUrl("login.html") : "login.html";
  }
  NS.gotoLogin = gotoLogin;

  document.addEventListener("click", (e) => {
    const target = e.target.closest('[data-action="unavailable"]');
    if (!target) return;
    e.preventDefault();
    gotoLogin();
  });

  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (form.dataset.form === "unavailable") {
      e.preventDefault();
      gotoLogin();
    }
  });
})();
