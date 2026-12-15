# Habilidades y tecnologías de portfolio (home personal)

Sección de **stack** para la home de un portfolio de desarrollador: 19 herramientas en 4 grupos (Front-End, Back-End, Herramientas, UX/UI), cada una con su ícono y para qué se usa.

Se diseñaron 5 opciones para "Habilidades & Tecnologías" de [mgunsett/Portfolio](https://github.com/mgunsett/Portfolio). Se eligió **D · Import**, que vive en el Portfolio (`src/components/home/habilidades/HabilidadesD.jsx`). Acá quedan el original y las otras cuatro.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| Original | Grilla de íconos | Reemplazado | [desktop](capturas/hb-original-desktop.jpg) · [mobile](capturas/hb-original-mobile.jpg) |
| A | **Bento** | Alternativa | [desktop](capturas/hb-a-desktop.jpg) · [hover](capturas/hb-a-desktop-hover.jpg) · [claro](capturas/hb-a-desktop-light.jpg) · [mobile](capturas/hb-a-mobile.jpg) |
| B | **Carril** (scroll horizontal) | Alternativa | [desktop](capturas/hb-b-desktop.jpg) · [scroll](capturas/hb-b-desktop-scroll-mitad.jpg) · [claro](capturas/hb-b-desktop-light.jpg) · [mobile](capturas/hb-b-mobile.jpg) |
| C | **Índice** (tipográfico) | Alternativa | [desktop](capturas/hb-c-desktop.jpg) · [hover](capturas/hb-c-desktop-hover.jpg) · [filtro](capturas/hb-c-desktop-filtro-backend.jpg) · [claro](capturas/hb-c-desktop-light.jpg) · [mobile](capturas/hb-c-mobile.jpg) |
| D | **Import** | ✅ Aplicado en el Portfolio | (en `src/components/home/habilidades/HabilidadesD.jsx` del Portfolio) |
| E | **Órbita** | Alternativa | [desktop](capturas/hb-e-desktop.jpg) · [hover](capturas/hb-e-desktop-hover.jpg) · [filtro](capturas/hb-e-desktop-filtro-backend.jpg) · [claro](capturas/hb-e-desktop-light.jpg) · [mobile](capturas/hb-e-mobile.jpg) |

## Los modelos

- **Original** ([`Habilidades.jsx`](react/Habilidades.jsx)): grilla de íconos por grupo, autocontenida (importa los 19 íconos directo).
- **A. Bento** ([`HabilidadesA.jsx`](react/HabilidadesA.jsx)): una tarjeta por grupo con tamaños según su peso; Front-End es la protagonista (verde de marca). Cada herramienta es una baldosa: al pasar el mouse o enfocarla con teclado se levanta el ícono y aparece para qué se usa (en táctil se ve siempre). Entrada en cascada y brillo que sigue al cursor.
- **B. Carril** ([`HabilidadesB.jsx`](react/HabilidadesB.jsx)): en desktop la sección se fija y el scroll vertical desplaza un carril horizontal (título y un panel por grupo, con el número en grande y las herramientas como filas). Índice y barra de progreso abajo, con parallax en el número de fondo. En mobile, tablet o con `prefers-reduced-motion` los paneles se apilan.
- **C. Índice** ([`HabilidadesC.jsx`](react/HabilidadesC.jsx)): las 19 herramientas como índice tipográfico, escritas en grande con su número en superíndice. Los filtros resaltan un área (el resto se atenúa) y al pasar el mouse, enfocar o tocar una palabra, la ficha lateral muestra ícono, área y uso; en desktop el ícono sigue al cursor.
- **E. Órbita** ([`HabilidadesE.jsx`](react/HabilidadesE.jsx)): un núcleo verde y cuatro órbitas, una por área. Al pasar, enfocar o tocar un planeta, el núcleo muestra la herramienta y la ficha cuenta para qué se usa. Se puede arrastrar para girar (con inercia), la leyenda filtra por área, se pausa sola con hover/foco y tiene botón de pausa. Las herramientas son botones reales.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/` (los 19 íconos `icono-*.webp`, importados desde `../assets/`).
2. Editá [`react/habilidadesContent.js`](react/habilidadesContent.js): título, bajada, grupos y herramientas (ícono + para qué se usa). [`HabilidadesHeader.jsx`](react/HabilidadesHeader.jsx) es el encabezado compartido por A, B, C y E. El original tiene su propia lista adentro.
3. `ui/Motion.jsx` trae `MotionBox`. Requiere Chakra UI 2 y framer-motion 11 o 12; el tema necesita `green`, `yellow`, `beige`, `surface`, `background` y la fuente `space`.
