# Proyecto 010 — Mantenimiento y evolución del software

**Ingeniería de Software II · Guía Práctica 4 · Periodo 2026-2**

Aplicación web estática del Proyecto 010 evolucionada en cinco versiones mediante ramas, commits y etiquetas. El análisis de calidad se apoya en el modelo **FURPS / FURPS+**.

## Línea de versiones

| Versión | Rama | Enfoque | Estado |
|---|---|---|---|
| 1.0 | `version/1.0` | Línea base recibida y auditoría inicial | Completada |
| 1.1 | `version/1.1` | Corrección de errores críticos y robustez | Completada |
| 1.2 | `version/1.2` | Usabilidad, accesibilidad y contraste | Completada |
| 2.1 | `version/2.1` | Modularización, rendimiento y arquitectura | Completada |
| 2.2 | `version/2.2` | Pruebas, trazabilidad y pulido final | Completada |

## Ejecución

Abrir `index.html` directamente en el navegador. No requiere servidor ni dependencias para funcionar.

Para ejecutar la suite de pruebas:

```bash
npm test
```

Genera `tests/reporte.html` con el resumen de las cinco suites (50 pruebas).

## Estructura

```text
.
├── index.html
├── package.json
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── media.js
│   ├── calculator.js
│   ├── nav.js
│   └── main.js
├── docs/
│   ├── Informe_Practica4_Proyecto010.docx
│   ├── AUDITORIA_v1.0.md
│   ├── ARQUITECTURA.md
│   └── CAMBIOS_v1.1.md ... CAMBIOS_v2.2.md
├── evidencias/
│   └── capturas/
└── tests/
    ├── check-a11y.mjs
    ├── check-calc.mjs
    ├── check-css.mjs
    ├── check-html.mjs
    ├── check-modules.mjs
    ├── run-tests.mjs
    ├── reporte.html
    ├── server.mjs
    └── responsive.html
```

## Autor

Carlos Luis Cedeño Jama — Universidad Laica Eloy Alfaro de Manabí.
