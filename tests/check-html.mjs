// Pruebas de estructura, enlaces internos y recursos locales (v2.2)
// Uso: node tests/check-html.mjs
import { readFileSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, "index.html"), "utf8");

let fallos = 0;
function comprobar(nombre, condicion, detalle = "") {
  const estado = condicion ? "PASS" : "FAIL";
  if (!condicion) fallos++;
  console.log(`[${estado}] ${nombre}${detalle ? " — " + detalle : ""}`);
}

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const idsUnicos = new Set(ids);

comprobar("Declara el idioma español", /<html[^>]*lang="es"/.test(html));
comprobar("Declara la codificación UTF-8", /<meta[^>]*charset="UTF-8"/i.test(html));
comprobar("Declara la vista responsive", /<meta[^>]*name="viewport"/.test(html));
comprobar("Tiene un título descriptivo", /<title>[^<]{10,}<\/title>/.test(html));
comprobar("Tiene un solo encabezado principal h1", (html.match(/<h1[\s>]/g) || []).length === 1);
comprobar("Los identificadores son únicos", ids.length === idsUnicos.size, `${ids.length} ids`);

const imagenes = [...html.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
comprobar(
  "Todas las imágenes declaran alt",
  imagenes.length > 0 && imagenes.every(tag => /\salt="[^"]*"/.test(tag)),
  `${imagenes.length} imágenes`
);

const recursos = [...html.matchAll(/(?:href|src)="([^"]+)"/g)]
  .map(m => m[1])
  .filter(url => !/^(https?:|mailto:|tel:|data:|#)/.test(url));

const faltantes = recursos.filter(url => {
  const limpio = decodeURI(url.split("?")[0].split("#")[0]);
  const destino = resolve(root, limpio);
  return !existsSync(destino) || !statSync(destino).isFile();
});

comprobar(
  "Todos los recursos locales existen",
  faltantes.length === 0,
  faltantes.length ? faltantes.join(", ") : `${recursos.length} recursos`
);

const enlacesInternos = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
const anclasRotas = enlacesInternos.filter(ancla => !idsUnicos.has(ancla));
comprobar(
  "Los enlaces internos apuntan a secciones existentes",
  anclasRotas.length === 0,
  anclasRotas.length ? anclasRotas.join(", ") : `${enlacesInternos.length} enlaces`
);

comprobar(
  "La calculadora incluye limpiar e historial accesible",
  /id="limpiar"/.test(html) &&
    /id="historial"[^>]*aria-labelledby="tituloHistorial"/.test(html) &&
    /id="listaHistorial"/.test(html) &&
    /id="vaciarHistorial"/.test(html)
);

comprobar(
  "Los cinco módulos se cargan con defer",
  (html.match(/<script defer src="js\//g) || []).length === 5
);

console.log(`\nResultado: ${fallos === 0 ? "TODO OK" : fallos + " fallo(s)"}`);
process.exit(fallos === 0 ? 0 : 1);
