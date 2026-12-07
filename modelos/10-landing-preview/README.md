# Landing preview (mostrar una landing como producto)

No es una sección de la landing de un jugador: es la sección que **vende** una landing. Sirve para un portfolio, una agencia o la página de Sportfolio, cuando hay que mostrar qué trae una landing (portada, estadísticas, trayectoria, videos, galería, prensa, contacto y versión mobile).

Se diseñaron 5 opciones para la sección "01 · Así se ve una landing" del Portfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)), todas mostrando la landing real de **Ronaldo Martínez** ([ronaldomartinez.com](https://ronaldomartinez.com)).

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| A | Recorrido | Alternativa | [desktop](capturas/a-desktop.jpg) · [mobile](capturas/a-mobile.jpg) |
| B | En vivo (scroll) | Alternativa | [desktop](capturas/b-desktop-45.jpg) · [mobile](capturas/b-mobile-25.jpg) |
| C | Anatomía | Alternativa | [desktop](capturas/c-desktop.jpg) · [mobile](capturas/c-mobile.jpg) |
| D | Despiece (scroll) | Alternativa | [plano](capturas/d-desktop-2.jpg) · [separando](capturas/d-desktop-25.jpg) · [recorrido](capturas/d-desktop-70.jpg) · [mobile](capturas/d-mobile-70.jpg) |
| E | **Vitrina** | ✅ Aplicado en el Portfolio (Sportfolio) | [desktop](capturas/e-desktop.jpg) · [hover](capturas/e-desktop-hover.jpg) · [mobile](capturas/e-mobile.jpg) |

## Los modelos

- **A. Recorrido** ([`LandingRecorrido.jsx`](react/LandingRecorrido.jsx)): las capturas de cada módulo se arman como una mesa de trabajo. A la derecha hay pestañas (se navegan con flechas, Home y End) y cada una hace zoom sobre su módulo con un spotlight que apaga el resto. Arranca sola al entrar en pantalla y se frena cuando el usuario toca algo. Las cajas del lienzo (1600 × 1000) están en `STOPS`.
- **B. En vivo** ([`LandingEnVivo.jsx`](react/LandingEnVivo.jsx)): la sección se fija en pantalla y el scroll recorre la página completa adentro de una notebook y un celular a la vez. Una lista a la izquierda enciende cada módulo y permite saltar a uno. En mobile queda solo el celular.
- **C. Anatomía** ([`LandingAnatomia.jsx`](react/LandingAnatomia.jsx)): bento editorial con un módulo por tarjeta: portada con 3 anotaciones, números de la temporada y barras de atributos animadas, trayectoria club por club, celular, y capturas de videos, galería, prensa y contacto. Cierra con un CTA a `#planes`.
- **D. Despiece** ([`LandingDespiece.jsx`](react/LandingDespiece.jsx)): sección fijada con animación de scroll. La landing arranca plana, gira a vista isométrica y se separa en 6 capas; después cada capa se levanta por turno (las de arriba se vuelven transparentes) y a la izquierda se explica qué es. Los tramos del scroll están en `P_TILT`, `P_SPLIT` y `P_WALK`.
- **E. Vitrina** ([`LandingVitrina.jsx`](react/LandingVitrina.jsx)): celular al centro con la página mobile completa scrolleando sola, y dos columnas de módulos en loop (suben y bajan). Al pasar el mouse o el foco por un módulo se frena todo y el celular salta a esa sección. En mobile, el celular y una tira horizontal de módulos tocables.

Todas respetan `prefers-reduced-motion` (sin pin, sin autoplay ni loops) y los dispositivos y tarjetas son siempre oscuros, en modo claro y oscuro.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/` a tu proyecto (por ejemplo, `src/components/landing-preview/` y `src/assets/landing-preview/`) y ajustá las rutas de `modules.js`.
2. `ui/` trae `MotionBox` (framer-motion sobre Chakra), `SectionDivider` y `SectionHeader` del Portfolio. Si tu proyecto ya tiene los suyos, cambiá los imports de `SectionShell.jsx`.
3. El tema necesita los colores `green`, `yellow`, `beige`, `surface` y `background`, y la fuente `space` (Space Grotesk). Los tokens de texto según el modo están en `useLpTokens.js`.
4. Requiere Chakra UI 2 y framer-motion 11 o 12. No usa GSAP.

## Cambiar la landing que se muestra

Todo sale de [`react/modules.js`](react/modules.js):

- `MODULES`: textos de cada módulo y su captura (`img`, `size`, `alt`).
- `FULL`: páginas completas para B y E, con el ancho de diseño, el alto total y dónde arranca cada sección (en px de la captura).
- `ATTRIBUTES`, `SEASON` y `CAREER`: datos reales que C dibuja en código.

Para otro jugador, levantá su landing en local y capturá cada sección con [`herramientas/capturas/capt.mjs`](../../herramientas/capturas/) o con Playwright: secciones a 1440 px, página completa a 1280 px (desktop) y 390 px (mobile). Para `FULL.*.offsets`, medí `getBoundingClientRect().top + scrollY` de cada sección en la misma corrida. Si la landing tiene un tramo fijado con scroll horizontal (como la galería de Ronaldo), recortalo de la captura desktop, porque en una imagen estática queda vacío.
