# Footer de portfolio (cierre de la página de un servicio)

Footers para **cerrar un portfolio** o la página de un servicio: logo, índice de secciones con scroll suave, link a otra página, redes, partner y derechos. Los footers para la landing de un jugador están en [`08-footer`](../08-footer/).

Se diseñaron 3 opciones para el footer de la página Sportfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)). Se decidió mantener el footer original con un retoque, así que quedan las tres como alternativas.

| # | Modelo | Capturas |
|---|---|---|
| A | Túnel (scroll + avatar) | [desktop](capturas/ft-a-desktop.jpg) · [scroll 30%](capturas/ft-a-scroll-1-desktop.jpg) · [scroll 100%](capturas/ft-a-scroll-2-desktop.jpg) · [claro](capturas/ft-a-light-desktop.jpg) · [mobile](capturas/ft-a-mobile.jpg) · [mobile al final](capturas/ft-a-scroll-2-mobile.jpg) |
| B | Colofón | [desktop](capturas/ft-b-desktop.jpg) · [hover](capturas/ft-b-hover-desktop.jpg) · [claro](capturas/ft-b-light-desktop.jpg) · [mobile](capturas/ft-b-mobile.jpg) |
| C | Línea de fondo | [desktop](capturas/ft-c-desktop.jpg) · [hover](capturas/ft-c-hover-desktop.jpg) · [claro](capturas/ft-c-light-desktop.jpg) · [mobile](capturas/ft-c-mobile.jpg) |

## Los modelos

- **A. Túnel** ([`FooterTunel.jsx`](react/FooterTunel.jsx)): al final del partido todos vuelven por el túnel. Al bajar, el contenido sube desde atrás de la sección anterior y gana opacidad. A la derecha, un arco verde con los escalones de la manga, por donde sube el avatar (`assets/mati_avatar3.webp`) hasta quedar entero al terminar la página. Los links van en una grilla numerada y las redes en botones redondos.
- **B. Colofón** ([`FooterColofon.jsx`](react/FooterColofon.jsx)): la última página de un libro. Una columna centrada sin fondo propio, con filetes finos, el índice en una línea con el número volado, las redes como texto con ícono, el partner y un diamante de cierre. Al pasar el mouse o con el foco, el link se subraya desde el centro. Es la más sobria.
- **C. Línea de fondo** ([`FooterLineaDeFondo.jsx`](react/FooterLineaDeFondo.jsx)): el último tramo de la cancha visto desde arriba, con césped en franjas. El logo va en la medialuna, los links en el área grande, el partner en el punto penal y las redes en el área chica, junto al arco con su red. Las líneas se pintan al entrar en pantalla y al pasar el mouse aparece una pelota delante del link.

Las tres usan `<footer>` con los links en `<nav aria-label>` y respetan `prefers-reduced-motion`.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/` (logo claro y oscuro, logo del partner y avatar).
2. Completá [`react/brand.js`](react/brand.js) con tus redes (hoy son placeholders) y el partner. Los links de secciones están en [`react/siteNav.js`](react/siteNav.js).
3. El link a otra página usa `react-router-dom`. Las redes se miden con `trackSocial` ([`analytics.js`](react/analytics.js), un no-op acá).
4. `ui/Motion.jsx` trae `MotionBox` y `scrollToSection.js` el scroll suave con offset del navbar. El tema necesita `green`, `yellow`, `beige`, `surface`, `background` y la fuente `space` (Space Grotesk). Requiere Chakra UI 2, framer-motion 11 o 12 y react-icons.
