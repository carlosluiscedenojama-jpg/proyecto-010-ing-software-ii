// Prueba de regresión estática de la versión 1.1
// Uso: node tests/check-css.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, "index.html"), "utf8");

let fallos = 0;

function comprobar(nombre, condicion, detalle = "") {
  const estado = condicion ? "PASS" : "FAIL";
  if (!condicion) fallos++;
  console.log(`[${estado}] ${nombre}${detalle ? " — " + detalle : ""}`);
}

comprobar(
  "El selector universal no está mal escrito como '- {'",
  !/(^|\n)\s*-\s*\{/.test(html)
);

comprobar(
  "El selector universal cubre pseudo-elementos",
  /\*\s*,\s*\n?\s*\*::before\s*,\s*\n?\s*\*::after\s*\{/.test(html)
);

comprobar(
  "Existe respaldo para imágenes con data-fallback",
  /data-fallback=/.test(html) && /function protegerImagen/.test(html)
);

comprobar(
  "Existe manejo del error de video y reintento",
  /function protegerVideo/.test(html) && /media-retry/.test(html)
);

comprobar(
  "La calculadora normaliza coma decimal",
  /function normalizarNumero/.test(html) && /replace\(\/\\\.\/g, ""\)\.replace\(",", "\."\)/.test(html)
);

comprobar(
  "Los campos de la calculadora permiten texto validado",
  (html.match(/type="text" id="num[12]"/g) || []).length === 2
);

comprobar(
  "El resultado conserva aria-live",
  /id="resultado" aria-live="polite"/.test(html)
);

console.log(`\nResultado: ${fallos === 0 ? "TODO OK" : fallos + " fallo(s)"}`);
process.exit(fallos === 0 ? 0 : 1);
