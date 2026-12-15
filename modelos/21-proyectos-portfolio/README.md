# Proyectos de portfolio (home personal)

Sección de **proyectos** para la home de un portfolio de desarrollador: 9 webs entregadas, cada una con captura, qué se construyó, stack, vista previa (modal) y enlace.

Se diseñaron 3 opciones para "Proyectos" de [mgunsett/Portfolio](https://github.com/mgunsett/Portfolio). Se eligió **B · Índice**, que vive en el Portfolio (`src/components/home/proyectos-variantes/ProyectosB.jsx`). Acá quedan el original y las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| Original | Grilla de pósters | Reemplazado | [desktop](capturas/py-original-desktop.jpg) · [mobile](capturas/py-original-mobile.jpg) |
| A | **Deploy** (navegador, scroll fijado) | Alternativa | [desktop](capturas/py-a-desktop.jpg) · [scroll](capturas/py-a-desktop-scroll-mitad.jpg) · [pestaña](capturas/py-a-desktop-hover-pestana.jpg) · [claro](capturas/py-a-desktop-light.jpg) · [mobile](capturas/py-a-mobile.jpg) |
| B | **Índice** | ✅ Aplicado en el Portfolio | (en `ProyectosB.jsx` del Portfolio) |
| C | **Mazo** (cartas que se arrastran) | Alternativa | [desktop](capturas/py-c-desktop.jpg) · [arrastre](capturas/py-c-desktop-arrastrando.jpg) · [modal](capturas/py-c-desktop-modal.jpg) · [claro](capturas/py-c-desktop-light.jpg) · [mobile](capturas/py-c-mobile.jpg) |

## Los modelos

- **Original** ([`Portfolio.jsx`](react/Portfolio.jsx)): grilla de tarjetas póster (usa `ProjectPosterCard` y `ModalProyects` del Portfolio).
- **A. Deploy** ([`ProyectosA.jsx`](react/ProyectosA.jsx)): al bajar la escena queda fija y cada proyecto se "publica" en una pestaña de navegador: se tipea su dominio, corre la barra de carga y la captura se renderiza. La tarjeta verde es el panel de deploy (qué se construyó, stack, historial). En mobile y con reduced motion, una ventana por proyecto, sin fijar.
- **C. Mazo** ([`ProyectosC.jsx`](react/ProyectosC.jsx)): los proyectos como mazo de cartas sobre la mesa verde. La carta de arriba se arrastra o desliza y vuelve al fondo; la ficha lateral cambia con la carta. Teclado con flechas, botones y puntos.

## Usarlos en otro proyecto

1. Copiá `react/`. Los imports apuntan a la estructura del Portfolio (`../../ui/Motion`, `../../casos/ModalProyects.jsx`, `../../../data/projects`, `../../../lib/analytics`): ajustalos a tu proyecto. `ui/Motion.jsx` trae `MotionBox`.
2. Editá [`react/projects.js`](react/projects.js) (lista de proyectos) y [`react/proyectosContent.js`](react/proyectosContent.js) (título y bajada). [`ProyectosHeader.jsx`](react/ProyectosHeader.jsx) es el encabezado compartido y [`useProjectModal.js`](react/useProjectModal.js) maneja el modal y el tracking.
3. Requiere Chakra UI 2 y framer-motion 11 o 12; el tema necesita `green`, `yellow`, `beige` y la fuente `space`.
