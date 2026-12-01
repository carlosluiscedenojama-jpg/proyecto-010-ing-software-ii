// Pruebas unitarias de la calculadora (v2.2)
// Uso: node tests/check-calc.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { runInNewContext } from "node:vm";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const codigo = readFileSync(join(root, "js", "calculator.js"), "utf8");

const sandbox = { window: {} };
runInNewContext(codigo, sandbox, { filename: "calculator.js" });

const calc = sandbox.window.P010?.calc;

let fallos = 0;
function comprobar(nombre, condicion, detalle = "") {
  const estado = condicion ? "PASS" : "FAIL";
  if (!condicion) fallos++;
  console.log(`[${estado}] ${nombre}${detalle ? " — " + detalle : ""}`);
}

comprobar("El módulo expone la API de la calculadora", Boolean(calc));

if (calc) {
  const casos = [
    ["Convierte coma decimal simple", "2,5", 2.5],
    ["Convierte miles con punto y coma decimal", "1.234,56", 1234.56],
    ["Ignora espacios alrededor", "  25  ", 25],
    ["Acepta punto como decimal", "12.5", 12.5],
    ["Acepta notación científica", "1e3", 1000],
    ["Acepta negativos con coma", "-7,25", -7.25],
    ["Acepta el cero", "0", 0],
    ["Rechaza texto", "abc", NaN],
    ["Rechaza cadena vacía", "", NaN],
    ["Rechaza signos sueltos", "--3", NaN]
  ];

  casos.forEach(([nombre, entrada, esperado]) => {
    const obtenido = calc.normalizarNumero(entrada);
    const correcto = Number.isNaN(esperado)
      ? Number.isNaN(obtenido)
      : Object.is(obtenido, esperado);
    comprobar(nombre, correcto, `"${entrada}" → ${obtenido}`);
  });

  comprobar(
    "El estado inicia en suma y sin historial cargado",
    calc.estado.operacion === "sumar" && Array.isArray(calc.estado.historial)
  );

  comprobar("Expone limpiar y vaciarHistorial", typeof calc.limpiar === "function" && typeof calc.vaciarHistorial === "function");
}

console.log(`\nResultado: ${fallos === 0 ? "TODO OK" : fallos + " fallo(s)"}`);
process.exit(fallos === 0 ? 0 : 1);
