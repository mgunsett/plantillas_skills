# Hero de portfolio (home personal)

Hero para la **home de un portfolio personal de desarrollador**, con foto/avatar, nombre grande, rol, métricas y botones. Los hero para la landing de un jugador están en [`01-hero`](../01-hero/).

Se diseñaron 4 opciones para el hero de la home de [mgunsett/Portfolio](https://github.com/mgunsett/Portfolio). Se eligió **C · Scroll**, que vive en el Portfolio (`src/components/home/hero/HeroPortfolioC.jsx`). Acá quedan el original y las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| Original | Hero clásico (avatar con halo y parallax) | Reemplazado | [desktop](capturas/hero-original-desktop.jpg) · [mobile](capturas/hero-original-mobile.jpg) |
| A | **Portada** (editorial) | Alternativa | [desktop](capturas/hero-a-desktop.jpg) · [hover nombre](capturas/hero-a-desktop-hover-nombre.jpg) · [claro](capturas/hero-a-desktop-light.jpg) · [mobile](capturas/hero-a-mobile.jpg) |
| B | **Live code** | Alternativa | [desktop](capturas/hero-b-desktop.jpg) · [hover código](capturas/hero-b-desktop-hover-codigo.jpg) · [claro](capturas/hero-b-desktop-light.jpg) · [mobile](capturas/hero-b-mobile.jpg) |
| C | **Scroll** | ✅ Aplicado en el Portfolio | (en `src/components/home/hero/HeroPortfolioC.jsx` del Portfolio) |

## Los modelos

- **Original** ([`HeroPortfolio.jsx`](react/HeroPortfolio.jsx)): avatar 3D sobre un halo y fondo de marca, con parallax según el mouse, el nombre, rol, métricas y botones. Trae un CSS mínimo para pantallas de 390 px (`hero-portfolio.css`).
- **A. Portada** ([`HeroPortfolioA.jsx`](react/HeroPortfolioA.jsx)): hero editorial, como la tapa de una revista. Barra de metadatos, el nombre a escala de cabecera y el avatar dentro de un arco verde del que se le escapa la cabeza. Abajo, "líneas de tapa" numeradas (rol, especialidad, métricas) y una cinta con el stack. Las líneas del nombre suben desde una máscara al entrar, cada letra reacciona al hover y el sello circular gira despacio.
- **B. Live code** ([`HeroPortfolioB.jsx`](react/HeroPortfolioB.jsx)): el hero se escribe solo. A la derecha un editor tipea el JSX de `<Hero />` (con el avatar sentado arriba de la ventana con su notebook) y a la izquierda el render aparece prop por prop. Al pasar el mouse por una línea se marca el elemento que renderiza, como el inspector de React DevTools. Con `prefers-reduced-motion` el código aparece completo.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/` (los componentes importan las imágenes desde `../assets/`).
2. Completá [`react/brand.js`](react/brand.js) (rol, métricas, partner) y los textos de [`react/heroContent.js`](react/heroContent.js): nombre, claim, stack, botones y `alt` del avatar. Hoy tienen los datos de ejemplo del Portfolio.
3. Reemplazá los avatares de `assets/` por tus imágenes (`mati_avatar.webp` en A, `mati_avatar4.webp` en B, `mati_avatar2.webp` y los fondos en el original).
4. `HeroKit.jsx` trae los botones y la franja de métricas (usa `scrollToSection.js` para ir a las secciones por `id`), `HeroArt.jsx` el avatar con halo, `useHeroParallax.js` el parallax y `ui/Motion.jsx` los `MotionBox`/`MotionImage`.
5. Requiere Chakra UI 2 y framer-motion 11 o 12. El tema necesita los tokens `green`, `yellow`, `beige`, `surface` y `background`, y la fuente `space`.
