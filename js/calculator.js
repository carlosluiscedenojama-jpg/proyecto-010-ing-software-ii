/* Proyecto 010 — módulo de calculadora (v2.1)
   Operaciones básicas, validación y formato es-EC. */
(function (global) {
  "use strict";

  const estado = {
    operacion: "sumar",
    iniciado: false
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

    refs.mensaje.textContent =
      nombre + ": " + n1.toLocaleString("es-EC") + " " + simbolo + " " + n2.toLocaleString("es-EC");

    refs.valor.textContent = resultadoFinal.toLocaleString("es-EC", {
      maximumFractionDigits: 10
    });
  }

  function iniciar() {
    if (estado.iniciado) return;

    refs = {
      botones: Array.from(document.querySelectorAll(".operation")),
      boton: document.getElementById("calcular"),
      caja: document.getElementById("resultado"),
      valor: document.getElementById("valorResultado"),
      mensaje: document.getElementById("mensajeResultado"),
      num1: document.getElementById("num1"),
      num2: document.getElementById("num2"),
      inputs: Array.from(document.querySelectorAll(".field input"))
    };

    if (!refs.boton || !refs.caja || !refs.valor || !refs.mensaje || !refs.num1 || !refs.num2) {
      return;
    }

    refs.botones.forEach(boton => {
      boton.addEventListener("click", () => seleccionar(boton.dataset.op));
    });

    refs.boton.addEventListener("click", calcular);

    refs.inputs.forEach(input => {
      input.addEventListener("keydown", evento => {
        if (evento.key === "Enter") calcular();
      });

      input.addEventListener("input", () => {
        if (input.value.length > 24) input.value = input.value.slice(0, 24);
      });
    });

    estado.iniciado = true;
  }

  global.P010 = global.P010 || {};
  global.P010.calc = {
    iniciar,
    calcular,
    normalizarNumero,
    seleccionar,
    estado
  };
})(window);
