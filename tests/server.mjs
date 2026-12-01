// Servidor estático mínimo para pruebas locales.
// Uso: node tests/server.mjs [puerto]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const port = Number(process.argv[2] || 8123);

const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".md": "text/markdown; charset=utf-8",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
};

createServer(async (req, res) => {
  try {
    let ruta = decodeURIComponent((req.url || "/").split("?")[0]);
    if (ruta === "/") ruta = "/index.html";

    const archivo = normalize(join(root, ruta));
    if (!archivo.startsWith(root + sep) && archivo !== root) {
      res.writeHead(403).end("Prohibido");
      return;
    }

    const info = await stat(archivo);
    if (!info.isFile()) throw new Error("No es archivo");

    const contenido = await readFile(archivo);
    res.writeHead(200, {
      "Content-Type": tipos[extname(archivo).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    res.end(contenido);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("No encontrado");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Servidor de pruebas en http://127.0.0.1:${port}`);
});
