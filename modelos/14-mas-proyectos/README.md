# Más proyectos (catálogo de casos en un portfolio)

Sección para **mostrar muchos casos de una vez** (acá, 14 landings de jugadores), después de los destacados. Es lectura de catálogo, en un portfolio o la página de un servicio. No va en la landing de un jugador.

Se diseñaron 3 opciones para "04 · Más proyectos" del Portfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)). Se eligió **B · Mural**, que vive en el Portfolio. Acá quedan las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| A | Planilla (avatar chico) | Alternativa | [desktop](capturas/mp-a-desktop.jpg) · [hover](capturas/mp-a-desktop-hover.jpg) · [mobile](capturas/mp-a-mobile.jpg) · [mobile claro](capturas/mp-a-mobile-light.jpg) |
| B | **Mural (scroll)** | ✅ Aplicado en el Portfolio | (en `src/components/sportfolio/mas-proyectos/OptionB.jsx` del Portfolio) |
| C | Álbum (avatar protagonista) | Alternativa | [desktop](capturas/mp-c-desktop.jpg) · [hover](capturas/mp-c-desktop-hover.jpg) · [claro](capturas/mp-c-desktop-light.jpg) · [mobile](capturas/mp-c-mobile.jpg) |

## Los modelos

- **A. Planilla** ([`MasProyectosPlanilla.jsx`](react/MasProyectosPlanilla.jsx)): los casos como planilla de partido, una fila por caso con dorsal ("DT" para entrenadores), nombre, posición, club y "Ver caso". En desktop, al pasar el cursor por una fila flota la captura de esa web arriba y a la derecha del cursor, con su dominio. Con teclado aparece arriba de la fila enfocada. En mobile cada fila trae su miniatura. Al pie, "Director técnico" con el avatar (`assets/mati_avatar3.webp`).
- **C. Álbum** ([`MasProyectosAlbum.jsx`](react/MasProyectosAlbum.jsx)): un álbum de figuritas. Cada caso es una figurita con dorsal, nombre chico y apellido grande (los apellidos de 11 letras o más bajan de cuerpo), club y N° de álbum. La primera es la "Brillante" con el avatar, fondo tornasolado y un reflejo al pasar el cursor. Las figuritas se pegan en cascada al entrar en pantalla. En mobile se ven las primeras 5 y un botón despliega el resto.

Ambas traen el contador de casos y el filtro por posición (aparece desde 5 casos y con más de una posición), y respetan `prefers-reduced-motion`.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/`.
2. Los casos están en [`react/players.js`](react/players.js) (`morePlayers`: slug, url, `player` con nombre, posición, club y dorsal, y `cover`, una captura desktop apaisada en `assets/covers/`).
3. Al elegir un caso, `useMoreProjects.js` abre la landing en otra pestaña. En el Portfolio, en cambio, registra el click y abre un modal con el caso completo (`PlayerCaseModal`). Para usar un modal propio, guardá el caso elegido en un estado, devolvé `modal` y renderizalo en `MasProyectosShell` (`shared.jsx`).
4. `ui/` trae `MotionBox`, `SectionDivider` y `SectionHeader` del Portfolio, y `useLpTokens.js` los colores según el modo. El tema necesita `green`, `yellow`, `beige`, `surface`, `background` y la fuente `space` (Space Grotesk). Requiere Chakra UI 2 y framer-motion 11 o 12.
