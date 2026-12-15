# Navbar de portfolio (compartida por dos páginas)

**Barra de navegación** para un sitio con dos páginas (un portfolio personal y una página de servicio), con índice de secciones, cambio de página, menú mobile y contacto.

Se diseñaron 3 opciones para el Navbar de [mgunsett/Portfolio](https://github.com/mgunsett/Portfolio) (la misma en Portfolio y Sportfolio). Se eligió **C · Isla**, que vive en el Portfolio (`src/components/layout/navbar-variantes/NavbarC.jsx`). Acá quedan el original y las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| Original | Barra con menú lateral | Reemplazado | [desktop](capturas/nv-original-portfolio-desktop.jpg) · [mobile](capturas/nv-original-portfolio-mobile.jpg) |
| A | **Editor** | Alternativa | [desktop](capturas/nv-a-portfolio-desktop.jpg) · [scroll](capturas/nv-a-portfolio-desktop-scroll.jpg) · [Sportfolio](capturas/nv-a-sportfolio-desktop.jpg) · [claro](capturas/nv-a-portfolio-desktop-light.jpg) · [mobile](capturas/nv-a-portfolio-mobile.jpg) · [menú](capturas/nv-a-mobile-menu-abierto.jpg) |
| B | **Índice** | Alternativa | [desktop](capturas/nv-b-portfolio-desktop.jpg) · [scroll](capturas/nv-b-portfolio-desktop-scroll.jpg) · [Sportfolio](capturas/nv-b-sportfolio-desktop.jpg) · [claro](capturas/nv-b-portfolio-desktop-light.jpg) · [mobile](capturas/nv-b-portfolio-mobile.jpg) · [menú](capturas/nv-b-mobile-menu-abierto.jpg) |
| C | **Isla** | ✅ Aplicado en el Portfolio | (en `NavbarC.jsx` del Portfolio) |

## Los modelos

- **Original** ([`Navbar.jsx`](react/Navbar.jsx) + [`NavMenuPanel.jsx`](react/NavMenuPanel.jsx)): barra fija con logo, secciones y panel de menú.
- **A. Editor** ([`NavbarA.jsx`](react/NavbarA.jsx)): el chrome de un editor de código: a la izquierda la ruta de la sección visible (`~/portfolio/proyectos`), al centro las secciones como pestañas y a la derecha el cambio de "rama" Portfolio ⇄ Sportfolio. Una línea de 2px marca el progreso de scroll.
- **B. Índice** ([`NavbarB.jsx`](react/NavbarB.jsx)): barra editorial: firma a la izquierda (nombre o logo), índice numerado con un subrayado que viaja a la sección visible y botón a la otra página. Transparente sobre el hero, se esconde al bajar y vuelve al subir.

## Usarlos en otro proyecto

1. Copiá `react/`. [`navHooks.js`](react/navHooks.js) (sección activa, ocultar al bajar, menú con foco atrapado, tokens de color) y [`NavShared.jsx`](react/NavShared.jsx) (fila de contacto, ícono de menú) son compartidos por A y B. [`useSiteNav.js`](react/useSiteNav.js) define secciones y destino por ruta.
2. Los imports apuntan a la estructura del Portfolio (`../../ui/Motion`, `../../../hooks/…`, `../../../config/brand`, `../../../utils/scrollToSection`): ajustalos. `navHooks.js` conserva `?nav=` al cambiar de página (era para el comparador): podés quitarlo.
3. Requiere Chakra UI 2, framer-motion 11 o 12 y react-router 6 o 7; el tema necesita `green`, `yellow`, `beige` y la fuente `space`.
