# Auditoría técnica de la línea base — versión 1.0

**Fecha:** 2026-12-01
**Archivo auditado:** `index.html` (1.117 líneas, 29.620 bytes)
**Origen:** `Documentos/proyecto010/public/index.html`

## 1. Estado recibido

El sistema es una página estática autocontenida. La estructura HTML, los estilos y el JavaScript conviven en un solo archivo. Funcionan la portada con efectos de luz, los cinco accesos directos, la selección aleatoria de imagen y video con `sessionStorage`, la calculadora de cuatro operaciones con formato `es-EC` y la sección del evento Campus Party.

## 2. Deuda técnica y defectos detectados

| ID | Hallazgo | Atributo FURPS | Severidad | Acción prevista |
|---|---|---|---|---|
| DT-01 | El selector universal figura como `* {`. La guía reporta el antecedente del selector mal escrito `- {`, que invalida la regla y elimina la normalización de márgenes. | Fiabilidad / Mantenibilidad | Alta | Normalizar a `*, *::before, *::after` y añadir prueba de regresión que prohíba `- {`. |
| DT-02 | El título del evento usa `#e1f31a` (amarillo) y el párrafo `red` sobre fondo blanco. Contraste insuficiente para lectura. | Usabilidad / Accesibilidad | Alta | Reescribir la paleta del bloque evento con contraste AA. |
| DT-03 | Las imágenes y el video no tienen respaldo si la red o el recurso fallan. | Fiabilidad | Alta | Añadir `onerror`, `error` del video y mensajes visibles. |
| DT-04 | La calculadora solo acepta punto decimal; una coma (`2,5`) se interpreta como inválida. Tampoco tiene limpieza rápida ni historial. | Funcionalidad / Usabilidad | Media | Normalizar coma a punto, añadir limpiar e historial. |
| DT-05 | No hay menú móvil: `.nav-links` desaparece por completo por debajo de 550 px. | Usabilidad | Media | Añadir botón de menú con `aria-expanded`. |
| DT-06 | No existe foco visible uniforme para enlaces, botones e inputs. | Usabilidad / Accesibilidad | Media | Añadir `:focus-visible` y enlace de salto. |
| DT-07 | Todo el CSS y el JS están en un archivo; no hay separación por responsabilidades. | Soportabilidad / Rendimiento | Media | Modularizar en `css/` y `js/` en la versión 2.1. |
| DT-08 | Las imágenes no declaran `width`, `height`, `loading` ni `decoding`. | Rendimiento | Media | Añadir dimensiones, carga diferida y decodificación asíncrona. |
| DT-09 | No hay pruebas automatizadas ni verificación de enlaces. | Fiabilidad / Soportabilidad | Alta | Crear suite de pruebas en la versión 2.2. |
| DT-10 | No hay documentación de cambios ni comparación antes/después. | Soportabilidad | Media | Crear fichas por versión y comparativa final. |

## 3. Conclusión de la auditoría

La línea base es funcional, pero presenta riesgos de fiabilidad (medios sin respaldo), usabilidad (contraste y navegación móvil) y soportabilidad (monolito sin pruebas). Las cinco versiones atacan esos riesgos en orden de criticidad, dejando evidencia verificable en cada rama.
