/* Proyecto 010 — módulo de navegación (v2.1)
   Menú móvil accesible con cierre por Escape y por selección de enlace. */
(function (global) {
  "use strict";

  let menuToggle = null;
  let menuPrincipal = null;

  function cerrarMenu() {
    if (!menuPrincipal || !menuToggle) return;
    menuPrincipal.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
  }

  function iniciar() {
    menuToggle = document.getElementById("menuToggle");
    menuPrincipal = document.getElementById("menuPrincipal");

    if (!menuToggle || !menuPrincipal) return;

    menuToggle.addEventListener("click", () => {
      const abierto = menuPrincipal.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(abierto));
      menuToggle.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
      if (abierto) menuPrincipal.querySelector("a")?.focus();
    });

    menuPrincipal.querySelectorAll("a").forEach(enlace => {
      enlace.addEventListener("click", cerrarMenu);
    });

    document.addEventListener("keydown", evento => {
      if (evento.key === "Escape") cerrarMenu();
    });
  }

  global.P010 = global.P010 || {};
  global.P010.nav = { iniciar, cerrarMenu };
})(window);
