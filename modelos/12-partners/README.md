# Partners (alianza con una agencia en un portfolio)

Sección para **presentar una alianza** entre quien hace las landings y una agencia, en un portfolio o la página de un servicio. No va en la landing de un jugador.

Se diseñaron 3 opciones para la sección Partners del Portfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)), con la alianza Sportfolio × **LED Sports** (agencia de marketing deportivo). Se eligió **C · Credencial**, que vive en el Portfolio. Acá quedan las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| A | Cartel LED | Alternativa | [desktop](capturas/A-cartel-led-desktop.jpg) · [mobile](capturas/A-cartel-led-mobile.jpg) |
| B | Alianza (scroll) | Alternativa | [desktop](capturas/B-alianza-desktop.jpg) · [claro](capturas/B-alianza-desktop-claro.jpg) · [scroll a mitad](capturas/B-alianza-scroll-a-mitad-desktop.jpg) · [mobile](capturas/B-alianza-mobile.jpg) · [mobile a mitad](capturas/B-alianza-scroll-a-mitad-mobile.jpg) |
| C | **Credencial** | ✅ Aplicado en el Portfolio | (en `src/components/sportfolio/partners/OptionC.jsx` del Portfolio) |

## Los modelos

- **A. Cartel LED** ([`PartnersCartelLed.jsx`](react/PartnersCartelLed.jsx)): los carteles de publicidad del borde de la cancha con el nombre del partner. Las pantallas corren solas y aceleran con la velocidad del scroll (si se scrollea hacia arriba, invierten el sentido). Los puntos de las letras son un mask de CSS sobre el texto real, así que siguen siendo texto accesible. Abajo, un ticker con los jugadores que comparten las dos partes.
- **B. Alianza** ([`PartnersAlianza.jsx`](react/PartnersAlianza.jsx)): animación en scroll. El avatar de Matías (`assets/mati_avatar3.webp`) y el logo 3D de la agencia (`assets/led_3d.webp`) entran desde los costados y se encuentran al medio, mientras una línea une lo que aporta cada lado.

Ambas respetan `prefers-reduced-motion` (sin marquesina ni recorrido en scroll).

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/`.
2. Los datos están en [`react/brand.js`](react/brand.js) (persona, servicio, partner y lista de jugadores con slug, url, nombre y club) y en [`react/alliance.js`](react/alliance.js) (`SIDES` con lo que aporta cada parte, `TAGLINE`, `PLAN_NOTE` y los slugs de casos conjuntos y compartidos). Un slug que no esté en `players` se descarta solo.
3. `ui/Motion.jsx` trae `MotionBox`, y `useLpTokens.js` los colores según el modo claro u oscuro. El tema necesita `green`, `yellow`, `beige`, `surface`, `background`, la fuente `space` (Space Grotesk) y además **`ledOrange` (#F5A00F)** y **`ledOrangeDark` (#8A4F00)**. Cambialos por el color de tu partner. Requiere Chakra UI 2 y framer-motion 11 o 12.
