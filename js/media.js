/* Proyecto 010 — módulo de multimedia (v2.1)
   Selección aleatoria sin repetición + respaldo ante fallos de red. */
(function (global) {
  "use strict";

  function svgRespaldo(etiqueta, ancho = 800, alto = 450) {
    const esIcono = ancho <= 100;
    const texto = String(etiqueta || "Recurso").slice(0, 28);
    const tamano = esIcono ? 9 : 28;
    const subtitulo = esIcono ? "" :
      `<text x="50%" y="62%" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#6f9299">Recurso no disponible</text>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}">
      <rect width="${ancho}" height="${alto}" rx="${esIcono ? 8 : 0}" fill="#e6f6f7"/>
      <text x="50%" y="${esIcono ? "55%" : "45%"}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${tamano}" font-weight="700" fill="#3d737d">${texto}</text>
      ${subtitulo}
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function mostrarAvisoMedio(contenedor, mensaje, alReintentar) {
    if (!contenedor) return;
    let aviso = contenedor.querySelector(".media-error");

    if (!aviso) {
      aviso = document.createElement("div");
      aviso.className = "media-error";
      const caption = contenedor.querySelector(".media-caption");
      contenedor.insertBefore(aviso, caption || null);
    }

    aviso.replaceChildren();
    const titulo = document.createElement("strong");
    titulo.textContent = "Contenido no disponible";
    const detalle = document.createElement("span");
    detalle.textContent = mensaje;
    aviso.append(titulo, detalle);

    if (typeof alReintentar === "function") {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "media-retry";
      boton.textContent = "Reintentar";
      boton.addEventListener("click", () => {
        aviso.remove();
        alReintentar();
      });
      aviso.appendChild(boton);
    }
  }

  function protegerImagen(img) {
    if (!img) return;
    const aplicarRespaldo = () => {
      if (img.dataset.respaldoAplicado === "1") return;
      img.dataset.respaldoAplicado = "1";
      const ancho = Number(img.getAttribute("width")) || 800;
      const alto = Number(img.getAttribute("height")) || 450;
      img.src = svgRespaldo(img.dataset.fallback || img.alt, ancho, alto);
      img.classList.add("img-fallback");
    };

    img.addEventListener("error", aplicarRespaldo);
    if (img.complete && img.naturalWidth === 0) aplicarRespaldo();
  }

  function protegerVideo(video) {
    if (!video) return;
    const fuente = video.querySelector("source");
    let avisoMostrado = false;

    const mostrarError = () => {
      if (avisoMostrado) return;
      avisoMostrado = true;
      video.classList.add("is-failed");
      mostrarAvisoMedio(
        video.closest(".media-box"),
        "El video no pudo cargarse. Revisa la conexión o intenta de nuevo.",
        () => {
          avisoMostrado = false;
          video.classList.remove("is-failed");
          video.load();
        }
      );
    };

    video.addEventListener("error", mostrarError);
    if (fuente) fuente.addEventListener("error", mostrarError);
  }

  function configurarMediosSeguros() {
    document.querySelectorAll("img[data-fallback]").forEach(protegerImagen);
    document.querySelectorAll("video").forEach(protegerVideo);
  }

  function elegirAleatorio(lista) {
    if (!Array.isArray(lista) || lista.length === 0) return null;
    return lista[Math.floor(Math.random() * lista.length)];
  }

  function elegirDiferente(lista, clave) {
    let anterior = null;
    try {
      anterior = sessionStorage.getItem(clave);
    } catch {
      anterior = null;
    }

    let nuevo = elegirAleatorio(lista);

    if (lista.length > 1 && nuevo === anterior) {
      const opciones = lista.filter(elemento => elemento !== anterior);
      nuevo = elegirAleatorio(opciones);
    }

    try {
      sessionStorage.setItem(clave, nuevo);
    } catch {
      // Sesión privada o almacenamiento bloqueado: se mantiene el valor elegido.
    }

    return nuevo;
  }

  function iniciar() {
    const datos = global.P010 && global.P010.data;
    if (!datos) return;

    const imagen = document.getElementById("imagenAleatoria");
    const video = document.getElementById("videoAleatorio");

    if (imagen) {
      imagen.src = elegirDiferente(datos.imagenes, datos.claves.imagen);
    }

    if (video) {
      const fuente = video.querySelector("source");
      const nuevoVideo = elegirDiferente(datos.videos, datos.claves.video);
      if (fuente && nuevoVideo) fuente.src = nuevoVideo;
      video.load();
    }

    configurarMediosSeguros();
  }

  global.P010 = global.P010 || {};
  global.P010.media = {
    iniciar,
    configurarMediosSeguros,
    elegirAleatorio,
    elegirDiferente,
    mostrarAvisoMedio,
    protegerImagen,
    protegerVideo,
    svgRespaldo
  };
})(window);
