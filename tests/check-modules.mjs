// Pruebas de arquitectura modular de la versión 2.1
// Uso: node tests/check-modules.mjs
import { readFileSync, existsSync } from "node:fs";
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

const css = ["base.css", "layout.css", "components.css", "animations.css", "responsive.css"];
const js = ["data.js", "media.js", "calculator.js", "nav.js", "main.js"];

comprobar("index.html ya no contiene bloques <style> inline", !/<style>/.test(html));
comprobar("index.html ya no contiene <script> inline", !/<script>[\s\S]*?<\/script>/.test(html.replace(/<script defer[^>]*><\/script>/g, "")));
comprobar("Se enlazan las cinco hojas CSS", css.every(f => html.includes(`href="css/${f}"`)));
comprobar("Se enlazan los cinco módulos JS con defer", js.every(f => html.includes(`defer src="js/${f}"`)));
comprobar("Los archivos CSS existen", css.every(f => existsSync(join(root, "css", f))));
comprobar("Los archivos JS existen", js.every(f => existsSync(join(root, "js", f))));
comprobar("Existe un punto de entrada main.js", /media\?\.iniciar\(\)/.test(readFileSync(join(root, "js", "main.js"), "utf8")));
comprobar("La multimedia está aislada en media.js", /global\.P010\.media/.test(readFileSync(join(root, "js", "media.js"), "utf8")));
comprobar("La calculadora está aislada en calculator.js", /global\.P010\.calc/.test(readFileSync(join(root, "js", "calculator.js"), "utf8")));
comprobar("La navegación está aislada en nav.js", /global\.P010\.nav/.test(readFileSync(join(root, "js", "nav.js"), "utf8")));
comprobar("Se aplica content-visibility a las secciones", /content-visibility:\s*auto/.test(readFileSync(join(root, "css", "layout.css"), "utf8")));

console.log(`\nResultado: ${fallos === 0 ? "TODO OK" : fallos + " fallo(s)"}`);
process.exit(fallos === 0 ? 0 : 1);
