// Ejecutor consolidado de pruebas (v2.2)
// Uso: node tests/run-tests.mjs
// Ejecuta todas las suites check-*.mjs, resume los resultados y genera tests/reporte.html
import { readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { spawnSync } from "node:child_process";

const testsDir = dirname(fileURLToPath(import.meta.url));
const root = dirname(testsDir);

const suites = readdirSync(testsDir)
  .filter(nombre => /^check-.*\.mjs$/.test(nombre))
  .sort();

const resultados = [];
const inicio = Date.now();

for (const suite of suites) {
  const ejecucion = spawnSync(process.execPath, [join(testsDir, suite)], {
    cwd: root,
    encoding: "utf8"
  });

  const salida = `${ejecucion.stdout || ""}${ejecucion.stderr || ""}`.trim();
  const pass = (salida.match(/^\[PASS\]/gm) || []).length;
  const fail = (salida.match(/^\[FAIL\]/gm) || []).length;

  resultados.push({
    suite,
    pass,
    fail,
    codigo: ejecucion.status,
    salida
  });

  console.log(`\n=== ${suite} ===`);
  console.log(salida);
}

const totalPass = resultados.reduce((suma, r) => suma + r.pass, 0);
const totalFail = resultados.reduce((suma, r) => suma + r.fail, 0);
const segundos = ((Date.now() - inicio) / 1000).toFixed(2);
const correcto = totalFail === 0 && resultados.every(r => r.codigo === 0);

console.log("\n================ RESUMEN ================");
resultados.forEach(r => {
  console.log(`${r.fail === 0 && r.codigo === 0 ? "OK  " : "FALLA"}  ${r.suite.padEnd(20)} ${r.pass} PASS / ${r.fail} FAIL`);
});
console.log(`TOTAL: ${totalPass} PASS / ${totalFail} FAIL en ${segundos} s`);
console.log(correcto ? "RESULTADO GLOBAL: TODO OK" : "RESULTADO GLOBAL: HAY FALLOS");

function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const fecha = new Date().toLocaleString("es-EC", { dateStyle: "long", timeStyle: "short" });
const filas = resultados
  .map(r => {
    const estado = r.fail === 0 && r.codigo === 0 ? "PASS" : "FAIL";
    return `      <tr>
        <td><code>${escapar(r.suite)}</code></td>
        <td class="num">${r.pass}</td>
        <td class="num">${r.fail}</td>
        <td><span class="badge ${estado.toLowerCase()}">${estado}</span></td>
      </tr>`;
  })
  .join("\n");

const detalles = resultados
  .map(
    r => `    <details>
      <summary><code>${escapar(r.suite)}</code> — ${r.pass} PASS / ${r.fail} FAIL</summary>
      <pre>${escapar(r.salida)}</pre>
    </details>`
  )
  .join("\n");

const reporte = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reporte de pruebas · Proyecto 010</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 40px 20px; font-family: "Segoe UI", system-ui, sans-serif; background: #f2fafb; color: #1d3b41; }
    main { max-width: 860px; margin: auto; background: #fff; border: 1px solid #d5e8eb; border-radius: 18px; padding: 32px; box-shadow: 0 18px 40px rgba(21,157,180,.10); }
    h1 { margin: 0 0 6px; font-size: 26px; }
    p.meta { margin: 0 0 22px; color: #5b7c84; font-size: 14px; }
    .resumen { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 26px; }
    .kpi { flex: 1 1 140px; padding: 16px; border-radius: 12px; background: #effbfc; border: 1px solid #cfe9ec; }
    .kpi b { display: block; font-size: 26px; color: #0b4f5c; }
    .kpi span { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #5b7c84; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e3f0f2; font-size: 14px; }
    th { background: #f6fcfd; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: #5b7c84; }
    td.num { text-align: right; font-variant-numeric: tabular-nums; }
    .badge { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }
    .badge.pass { background: #dff5e8; color: #176b3a; }
    .badge.fail { background: #fde4e4; color: #a12626; }
    details { border: 1px solid #e3f0f2; border-radius: 10px; padding: 12px 16px; margin-bottom: 10px; }
    summary { cursor: pointer; font-weight: 600; }
    pre { overflow-x: auto; background: #0f2b31; color: #d9f3f6; padding: 14px; border-radius: 10px; font-size: 12.5px; line-height: 1.55; }
    footer { margin-top: 22px; font-size: 12px; color: #6b8b92; }
  </style>
</head>
<body>
  <main>
    <h1>Reporte de pruebas · Proyecto 010</h1>
    <p class="meta">Generado el ${escapar(fecha)} · ${suites.length} suites · ${segundos} s</p>

    <div class="resumen">
      <div class="kpi"><b>${totalPass}</b><span>Pruebas correctas</span></div>
      <div class="kpi"><b>${totalFail}</b><span>Pruebas fallidas</span></div>
      <div class="kpi"><b>${correcto ? "TODO OK" : "CON FALLOS"}</b><span>Resultado global</span></div>
    </div>

    <table>
      <thead>
        <tr><th>Suite</th><th class="num">PASS</th><th class="num">FAIL</th><th>Estado</th></tr>
      </thead>
      <tbody>
${filas}
      </tbody>
    </table>

${detalles}

    <footer>Ejecutado con <code>node tests/run-tests.mjs</code> · Proyecto 010 · Ingeniería de Software II</footer>
  </main>
</body>
</html>
`;

writeFileSync(join(testsDir, "reporte.html"), reporte, "utf8");
console.log("Reporte generado: tests/reporte.html");

process.exit(correcto ? 0 : 1);
