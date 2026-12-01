# Versión 2.1 — Modularización, rendimiento y arquitectura limpia

**Rama:** `version/2.1` · **Base:** `v1.2`
**Atributos FURPS+:** Soportabilidad, Rendimiento, Restricciones de implementación

## Descripción

El archivo único de 1.420 líneas se dividió en `index.html` (335 líneas de estructura), cinco hojas CSS por responsabilidad y cinco módulos JavaScript con un espacio de nombres común `window.P010`. Se añadieron `defer`, `preconnect`, `content-visibility`, `loading="lazy"`, `decoding="async"` y la desactivación de destellos en móvil. La lógica conserva el comportamiento validado en 1.1 y 1.2.

## Propósito

Separar estructura, presentación y comportamiento para que un cambio futuro no obligue a recorrer un monolito, y reducir el trabajo de render y de red sin cambiar la experiencia de usuario.

## Impacto esperado

- `index.html` pasa de 1.420 a 335 líneas (−76 %).
- Cada módulo tiene una única responsabilidad y un contrato explícito.
- El navegador puede omitir el render de secciones fuera de pantalla.
- La página sigue funcionando con doble clic (`file://`) y con servidor estático.
- Se elimina el riesgo de romper la calculadora al tocar estilos, y viceversa.

## Verificación

`node tests/check-modules.mjs` valida la ausencia de bloques inline, la existencia de los diez archivos y la exposición de los tres módulos. La página se probó en el navegador: sin errores de consola, suma `2,5 + 1,5 = 4`, división `7 ÷ 2 = 3,5` y menú móvil con `aria-expanded` correcto.
