/* Proyecto 010 — punto de entrada (v2.1)
   Orquesta los módulos después de que el DOM está disponible. */
(function (global) {
  "use strict";

  function iniciar() {
    const app = global.P010;
    if (!app) return;

    app.media?.iniciar();
    app.calc?.iniciar();
    app.nav?.iniciar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  } else {
    iniciar();
  }
})(window);
