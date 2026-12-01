# Versión 1.1 — Corrección de errores críticos y robustez

**Rama:** `version/1.1` · **Base:** `v1.0`
**Atributos FURPS:** Fiabilidad, Funcionalidad, Mantenibilidad

## Descripción

Se normalizó el selector universal a `*, *::before, *::after` y se añadió una prueba de regresión que falla si vuelve a aparecer el selector inválido `- {`. Se incorporó un sistema de respaldo para imágenes y video: si un recurso remoto no carga, se muestra un SVG local con la etiqueta del contenido y, en el caso del video, un aviso con botón **Reintentar**. La calculadora ahora acepta coma decimal (`2,5`) y formato ecuatoriano (`1.234,56`), limita entradas desproporcionadas, normaliza `-0` y valida texto no numérico sin romper la interfaz.

## Propósito

Eliminar los fallos que afectaban la operación básica del sistema cuando la red falla o el usuario escribe números con la convención local. La prueba de regresión convierte una corrección puntual en una garantía permanente.

## Impacto esperado

- La página deja de mostrar imágenes rotas o un reproductor vacío.
- La calculadora responde igual con `2.5`, `2,5` o `1.234,56`.
- Una entrada inválida produce un mensaje claro en lugar de un resultado `NaN`.
- El selector universal queda blindado contra la regresión `- {`.

## Evidencia de verificación

`node tests/check-css.mjs` debe reportar 7 pruebas PASS. La ejecución se documenta en el informe y en `tests/results/`.
