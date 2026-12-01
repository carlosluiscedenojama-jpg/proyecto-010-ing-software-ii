# Versión 1.2 — Usabilidad, accesibilidad y legibilidad visual

**Rama:** `version/1.2` · **Base:** `v1.1`
**Atributos FURPS:** Usabilidad, Accesibilidad, Fiabilidad de lectura

## Descripción

Se reemplazó la paleta del bloque **Campus Party**: el título pasó de amarillo `#e1f31a` a `#0b4f5c` y el párrafo de rojo puro a `#2f4f56`, con tamaño de 16 px e interlineado 1,75. Se añadió un anillo de foco visible para teclado, un enlace **Saltar al contenido principal**, un botón de menú móvil con `aria-expanded`, `aria-controls` y cierre con `Escape`, y `aria-pressed` sincronizado en los cuatro botones de operación. Se incorporó una variante `prefers-contrast: more`.

## Propósito

Garantizar lectura cómoda y navegación completa sin ratón, tanto en escritorio como en móvil, cumpliendo el criterio WCAG AA de contraste (mínimo 4,5:1; se supera 7:1).

## Impacto esperado

- El texto del evento se lee con contraste 9,19:1 (título) y 8,86:1 (párrafo).
- El teclado recorre enlaces, botones e inputs con foco visible.
- En pantallas menores de 550 px el menú deja de desaparecer y se abre con un botón accesible.
- Los lectores de pantalla anuncian el estado de la operación seleccionada.

## Verificación

`node tests/check-a11y.mjs` valida la ausencia de la paleta anterior, los ratios de contraste y los atributos ARIA. La captura comparativa se guarda en `evidencias/capturas/07_evento_v1_2.png`.
