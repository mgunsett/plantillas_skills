# Desarrollo (el proceso de trabajo en pasos)

Sección para **contar el proceso** de quien hace las landings (Brief → Diseño → Desarrollo → Publicación), en un portfolio o la página de un servicio. No va en la landing de un jugador.

Se diseñaron 3 opciones para "03 · Desarrollo" del Portfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)). Se eligió **A · En obra**, que vive en el Portfolio. Acá quedan las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| A | **En obra (scroll + avatar)** | ✅ Aplicado en el Portfolio | (en `src/components/sportfolio/servicio/OptionA.jsx` del Portfolio) |
| B | Charla (avatar) | Alternativa | [desktop](capturas/des-b-desktop.jpg) · [mobile](capturas/des-b-mobile.jpg) |
| C | Jugada | Alternativa | [desktop](capturas/des-c-desktop.jpg) · [claro](capturas/des-c-desktop-light.jpg) · [mobile](capturas/des-c-mobile.jpg) |

## Los modelos

- **B. Charla** ([`DesarrolloCharla.jsx`](react/DesarrolloCharla.jsx)): el proceso es un chat con Matías (`assets/mati_avatar3.webp` en la cabecera y en cada respuesta). El jugador hace la pregunta típica y Matías responde con el paso. Al entrar en pantalla el chat se escribe solo, con "escribiendo…" antes de cada respuesta. Todo el texto está en el DOM desde el inicio, así que no hay saltos de layout. El cierre es la respuesta rápida "¿Y cuánto sale?" → "Ver planes". En desktop, el índice de pasos de la izquierda se enciende a medida que avanza el chat.
- **C. Jugada** ([`DesarrolloJugada.jsx`](react/DesarrolloJugada.jsx)): el proceso como una jugada preparada en la cancha. La pelota recorre las 4 estaciones, el pase se dibuja, cada estación se enciende al llegar la pelota y el último toque entra al arco con un cartel "En vivo". Se reproduce una vez al entrar en pantalla, en menos de 4 s. En mobile la cancha queda vertical al lado de la lista.

Ambas respetan `prefers-reduced-motion` (B muestra el chat completo, C arranca terminada) y funcionan en modo claro (el chat y la cancha quedan oscuros, como pantallas).

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/`.
2. Los pasos y las preguntas del chat están en [`react/steps.js`](react/steps.js). El nombre de la persona sale de [`react/brand.js`](react/brand.js).
3. El botón "Ver planes" usa `scrollToSection("planes")` (en `react/scrollToSection.js`): cambiá el id por el de tu sección de precios. El marco de la sección (`ServicioShell` en `shared.jsx`) usa el id `servicio`.
4. `ui/` trae `MotionBox`, `SectionDivider` y `SectionHeader` del Portfolio, y `useLpTokens.js` trae los colores según el modo. El tema necesita `green`, `yellow`, `beige`, `surface`, `background` y la fuente `space` (Space Grotesk). Requiere Chakra UI 2 y framer-motion 11 o 12.
