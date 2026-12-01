/* Proyecto 010 — módulo de calculadora (v2.2)
   Operaciones básicas, validación, historial persistente y formato es-EC. */
(function (global) {
  "use strict";

  const MAX_ENTRADA = 24;
  const MAX_HISTORIAL = 5;
  const CLAVE_HISTORIAL = "p010.historial";

  const estado = {
    operacion: "sumar",
    iniciado: false,
    historial: []
  };

  let refs = null;

  function normalizarNumero(valor) {
    let limpio = String(valor).trim().replace(/\s/g, "");

    if (!limpio) return NaN;
    if (limpio.includes(",")) {
      limpio = limpio.replace(/\./g, "").replace(",", ".");
    }

    if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(limpio)) return NaN;
    return Number(limpio);
  }

  function formatear(valor) {
    return valor.toLocaleString("es-EC", { maximumFractionDigits: 10 });
  }

  function leerHistorial() {
    try {
      const guardado = global.localStorage.getItem(CLAVE_HISTORIAL);
      const lista = guardado ? JSON.parse(guardado) : [];
      return Array.isArray(lista) ? lista.slice(0, MAX_HISTORIAL) : [];
    } catch (error) {
      return [];
    }
  }

  function guardarHistorial() {
    try {
      global.localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(estado.historial));
    } catch (error) {
      /* El almacenamiento puede estar bloqueado: el historial sigue en memoria. */
    }
  }

  function pintarHistorial() {
    if (!refs || !refs.lista) return;

    refs.lista.textContent = "";
    estado.historial.forEach(item => {
      const fila = document.createElement("li");
      const operacion = document.createElement("span");
      const resultado = document.createElement("strong");

      operacion.textContent = item.operacion;
      resultado.textContent = "= " + item.resultado;
      fila.append(operacion, resultado);
      refs.lista.append(fila);
    });

    refs.historial.hidden = estado.historial.length === 0;
  }

  function agregarHistorial(operacion, resultado) {
    estado.historial.unshift({ operacion, resultado });
    estado.historial = estado.historial.slice(0, MAX_HISTORIAL);
    guardarHistorial();
    pintarHistorial();
  }

  function mostrarError(mensaje) {
    refs.mensaje.textContent = "Atención";
    refs.valor.textContent = mensaje;
    refs.valor.classList.add("error");
  }

  function seleccionar(operacion) {
    if (!refs) return;

    refs.botones.forEach(boton => {
      const activo = boton.dataset.op === operacion;
      boton.classList.toggle("active", activo);
      boton.setAttribute("aria-pressed", String(activo));
    });

    estado.operacion = operacion;
    refs.caja.classList.remove("show");
  }

  function limpiar() {
    if (!refs) return;

    refs.num1.value = "";
    refs.num2.value = "";
    refs.valor.textContent = "0";
    refs.mensaje.textContent = "Resultado de la operación";
    refs.valor.classList.remove("error");
    refs.caja.classList.remove("show");
    refs.num1.focus();
  }

  function vaciarHistorial() {
    estado.historial = [];
    guardarHistorial();
    pintarHistorial();
  }

  function calcular() {
    if (!refs) return;

    const entrada1 = refs.num1.value.trim();
    const entrada2 = refs.num2.value.trim();
    const n1 = normalizarNumero(entrada1);
    const n2 = normalizarNumero(entrada2);

    refs.caja.classList.add("show");
    refs.valor.classList.remove("error");

    if (entrada1 === "" || entrada2 === "") {
      mostrarError("Ingresa los dos números para continuar.");
      return;
    }

    if (!Number.isFinite(n1) || !Number.isFinite(n2)) {
      mostrarError("Introduce números válidos.");
      return;
    }

    let resultado;
    let simbolo;
    let nombre;

    switch (estado.operacion) {
      case "sumar":
        resultado = n1 + n2;
        simbolo = "+";
        nombre = "Suma";
        break;

      case "restar":
        resultado = n1 - n2;
        simbolo = "−";
        nombre = "Resta";
        break;

      case "multiplicar":
        resultado = n1 * n2;
        simbolo = "×";
        nombre = "Multiplicación";
        break;

      case "dividir":
        if (n2 === 0) {
          mostrarError("No se puede dividir entre cero.");
          return;
        }
        resultado = n1 / n2;
        simbolo = "÷";
        nombre = "División";
        break;

      default:
        mostrarError("Selecciona una operación válida.");
        return;
    }

    if (!Number.isFinite(resultado)) {
      mostrarError("El resultado es demasiado grande.");
      return;
    }

    let resultadoFinal = Number(resultado.toPrecision(12));
    if (Object.is(resultadoFinal, -0)) resultadoFinal = 0;

    const detalle = nombre + ": " + formatear(n1) + " " + simbolo + " " + formatear(n2);
    const textoResultado = formatear(resultadoFinal);

    refs.mensaje.textContent = detalle;
    refs.valor.textContent = textoResultado;

    agregarHistorial(detalle, textoResultado);
  }

  function iniciar() {
    if (estado.iniciado) return;

    refs = {
      botones: Array.from(document.querySelectorAll(".operation")),
      boton: document.getElementById("calcular"),
      limpiar: document.getElementById("limpiar"),
      caja: document.getElementById("resultado"),
      valor: document.getElementById("valorResultado"),
      mensaje: document.getElementById("mensajeResultado"),
      num1: document.getElementById("num1"),
      num2: document.getElementById("num2"),
      historial: document.getElementById("historial"),
      lista: document.getElementById("listaHistorial"),
      vaciar: document.getElementById("vaciarHistorial"),
      inputs: Array.from(document.querySelectorAll(".field input"))
    };

    if (!refs.boton || !refs.caja || !refs.valor || !refs.mensaje || !refs.num1 || !refs.num2) {
      return;
    }

    estado.historial = leerHistorial();
    pintarHistorial();

    refs.botones.forEach(boton => {
      boton.addEventListener("click", () => seleccionar(boton.dataset.op));
    });

    refs.boton.addEventListener("click", calcular);
    refs.limpiar?.addEventListener("click", limpiar);
    refs.vaciar?.addEventListener("click", vaciarHistorial);

    refs.inputs.forEach(input => {
      input.addEventListener("keydown", evento => {
        if (evento.key === "Enter") {
          evento.preventDefault();
          calcular();
        }
        if (evento.key === "Escape") {
          evento.preventDefault();
          limpiar();
        }
      });

      input.addEventListener("input", () => {
        if (input.value.length > MAX_ENTRADA) {
          input.value = input.value.slice(0, MAX_ENTRADA);
        }
      });
    });

    estado.iniciado = true;
  }

  global.P010 = global.P010 || {};
  global.P010.calc = {
    iniciar,
    calcular,
    limpiar,
    vaciarHistorial,
    normalizarNumero,
    seleccionar,
    estado
  };
})(window);
