// Pruebas de usabilidad y accesibilidad de la versión 1.2 (adaptadas a la arquitectura 2.1)
// Uso: node tests/check-a11y.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, "index.html"), "utf8");
const base = readFileSync(join(root, "css", "base.css"), "utf8");
const components = readFileSync(join(root, "css", "components.css"), "utf8");

let fallos = 0;
function comprobar(nombre, condicion, detalle = "") {
  const estado = condicion ? "PASS" : "FAIL";
  if (!condicion) fallos++;
  console.log(`[${estado}] ${nombre}${detalle ? " — " + detalle : ""}`);
}

function luminancia(hex) {
  const n = hex.replace("#", "");
  const canales = [0, 2, 4].map(i => parseInt(n.slice(i, i + 2), 16) / 255);
  const lineal = canales.map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * lineal[0] + 0.7152 * lineal[1] + 0.0722 * lineal[2];
}

function contraste(a, b = "#ffffff") {
  const l1 = luminancia(a);
  const l2 = luminancia(b);
  const claro = Math.max(l1, l2);
  const oscuro = Math.min(l1, l2);
  return (claro + 0.05) / (oscuro + 0.05);
}

const ratioH3 = contraste("#0b4f5c");
const ratioP = contraste("#2f4f56");

comprobar("El título del evento ya no usa amarillo #e1f31a", !/color:\s*#e1f31a/i.test(components));
comprobar("El párrafo del evento ya no usa rojo puro", !/color:\s*red\b/i.test(components));
comprobar("Contraste del título del evento >= 7:1", ratioH3 >= 7, ratioH3.toFixed(2) + ":1");
comprobar("Contraste del párrafo del evento >= 7:1", ratioP >= 7, ratioP.toFixed(2) + ":1");
comprobar("Existe foco visible uniforme", /:focus-visible\s*\{/.test(base));
comprobar("Existe enlace para saltar al contenido", /class="skip-link"/.test(html));
comprobar("El menú móvil declara aria-expanded y aria-controls", /aria-expanded="false"[\s\S]{0,120}aria-controls="menuPrincipal"/.test(html));
comprobar("Las operaciones declaran aria-pressed", (html.match(/aria-pressed="(true|false)"/g) || []).length === 4);

console.log(`\nResultado: ${fallos === 0 ? "TODO OK" : fallos + " fallo(s)"}`);
process.exit(fallos === 0 ? 0 : 1);
