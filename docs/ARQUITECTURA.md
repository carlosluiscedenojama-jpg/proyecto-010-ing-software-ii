# Arquitectura modular — versión 2.1

## Objetivo

Reducir el acoplamiento del monolito original sin introducir un framework ni un paso de compilación. El sistema debe seguir abriéndose directamente en el navegador y funcionar también bajo un servidor estático.

## Capas

```text
index.html                 estructura semántica y puntos de montaje
├── css/
│   ├── base.css           variables, reset, tipografía, foco y utilidades
│   ├── layout.css         navegación, portada, secciones, panel y pie
│   ├── components.css     accesos, multimedia, calculadora y evento
│   ├── animations.css     luces, destellos y keyframes
│   └── responsive.css     breakpoints y preferencias del usuario
└── js/
    ├── data.js            arreglos de imágenes y videos + claves de sesión
    ├── media.js           selección aleatoria, respaldo y reintento
    ├── calculator.js      normalización, operaciones y formato es-EC
    ├── nav.js             menú móvil accesible
    └── main.js            orquestador de arranque
```

## Contratos entre módulos

| Módulo | Expone | Consume |
|---|---|---|
| `data.js` | `P010.data` | — |
| `media.js` | `P010.media.iniciar()` | `P010.data`, DOM de multimedia |
| `calculator.js` | `P010.calc.iniciar()`, `calcular()`, `normalizarNumero()` | DOM de calculadora |
| `nav.js` | `P010.nav.iniciar()`, `cerrarMenu()` | DOM de navegación |
| `main.js` | — | Los tres módulos anteriores |

## Decisiones de rendimiento

1. **`defer`** en todos los scripts: el HTML se pinta antes de ejecutar la lógica y el orden de dependencias se conserva.
2. **`content-visibility: auto`** en las secciones inferiores: el navegador evita renderizar lo que está fuera de pantalla.
3. **`loading="lazy"` y `decoding="async"`** en imágenes: se difiere la descarga y la decodificación.
4. **`preconnect`** a Google Fonts, Picsum, Unsplash y Simple Icons: se adelanta el handshake TLS.
5. **Destellos desactivados en móvil**: se elimina pintura decorativa por debajo de 550 px.
6. **Animaciones reducidas** con `prefers-reduced-motion` y contraste reforzado con `prefers-contrast`.

## Compatibilidad

Se usan scripts clásicos con un espacio de nombres global (`window.P010`), no módulos ES, para que `index.html` funcione con `file://` sin servidor. Los módulos podrían migrarse a `type="module"` si en el futuro se publica con un servidor.
