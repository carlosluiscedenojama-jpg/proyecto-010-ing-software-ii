# Cambios de la versión 2.2 — Pruebas, trazabilidad y pulido final

| Elemento | Registro |
| --- | --- |
| Rama | `version/2.2` |
| Enfoque | Pruebas automatizadas, casos borde y cierre de calidad |
| Atributos FURPS | Fiabilidad, Funcionalidad, Mantenibilidad, Soporte |

## Mejoras aplicadas

1. **Historial de operaciones.** La calculadora conserva las últimas cinco operaciones con su resultado, las muestra en una lista accesible y las guarda en `localStorage` con manejo de errores cuando el almacenamiento está bloqueado.
2. **Limpieza rápida.** Se añadió el botón `LIMPIAR` y el atajo `Escape` para vaciar los campos y el resultado sin recargar la página. `Enter` sigue calculando.
3. **Historial vaciable.** El botón `Vaciar` elimina el historial visible y el almacenado.
4. **Límite de entrada.** Los campos se limitan a 24 caracteres para evitar cadenas desproporcionadas.
5. **Pruebas unitarias de la calculadora.** `tests/check-calc.mjs` valida la normalización numérica con coma decimal, punto, notación científica, negativos, texto y cadenas vacías.
6. **Pruebas de estructura y enlaces.** `tests/check-html.mjs` comprueba idioma, codificación, viewport, título, un solo `h1`, ids únicos, `alt` en imágenes, existencia de recursos locales, anclas internas y los cinco módulos con `defer`.
7. **Ejecutor consolidado.** `tests/run-tests.mjs` ejecuta todas las suites, resume PASS/FAIL y genera `tests/reporte.html` con el detalle de cada prueba.
8. **Scripts de proyecto.** `package.json` expone `npm test` y `npm run serve`.

## Casos borde cubiertos

| Caso | Comportamiento |
| --- | --- |
| `2,5` | Se interpreta como 2.5 |
| `1.234,56` | Se interpreta como 1234.56 |
| `1e3` | Se interpreta como 1000 |
| Texto o cadena vacía | Se rechaza con mensaje claro |
| División entre cero | Se rechaza sin romper la interfaz |
| Resultado no finito | Se rechaza con mensaje |
| Almacenamiento bloqueado | El historial sigue funcionando en memoria |
| Pantalla menor a 550 px | Los botones se apilan y el menú móvil se mantiene |

## Resultado de la suite

```text
check-a11y.mjs      8 PASS / 0 FAIL
check-calc.mjs     13 PASS / 0 FAIL
check-css.mjs       7 PASS / 0 FAIL
check-html.mjs     11 PASS / 0 FAIL
check-modules.mjs  11 PASS / 0 FAIL
TOTAL: 50 PASS / 0 FAIL
```

## Ejecución

```bash
npm test          # suite completa + tests/reporte.html
npm run serve     # servidor local en http://127.0.0.1:8123/
```
