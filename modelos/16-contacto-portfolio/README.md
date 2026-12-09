# Contacto de portfolio (cierre de la página de un servicio)

Sección de **contacto para cerrar un portfolio** o la página de un servicio, con WhatsApp como CTA principal y mail y LinkedIn al costado. Los modelos de contacto para la landing de un jugador están en [`07-contacto`](../07-contacto/).

Se diseñaron 3 opciones para "06 · Contacto" de la página Sportfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)). Se eligió **B · Fichaje**, que vive en el Portfolio. Acá quedan las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| A | Borrador (scroll, avatar chico) | Alternativa | [desktop](capturas/ct-a-desktop.jpg) · [scroll 1](capturas/ct-a-scroll-1-desktop.jpg) · [scroll 2](capturas/ct-a-scroll-2-desktop.jpg) · [claro](capturas/ct-a-light-desktop.jpg) · [mobile](capturas/ct-a-mobile.jpg) |
| B | **Fichaje** | ✅ Aplicado en el Portfolio | (en `src/components/sportfolio/contacto/OptionB.jsx` del Portfolio) |
| C | Mano a mano (avatar) | Alternativa | [desktop](capturas/ct-c-desktop.jpg) · [hover](capturas/ct-c-hover-desktop.jpg) · [claro](capturas/ct-c-light-desktop.jpg) · [mobile](capturas/ct-c-mobile.jpg) |

## Los modelos

- **A. Borrador** ([`ContactoBorrador.jsx`](react/ContactoBorrador.jsx)): el cierre es un chat de WhatsApp que ya empezó. Al bajar llegan los mensajes (la pregunta y la invitación), un sticker con el avatar (`assets/mati_avatar3.webp`) y el mail y LinkedIn como tarjetas adjuntas. Después se escribe solo, en la caja de texto, el mensaje que llega cargado, y el botón de enviar es el CTA. No fija la sección: los mensajes avanzan con el scroll del chat y el tipeo con el de la caja, así nunca se escribe fuera de pantalla.
- **C. Mano a mano** ([`ContactoManoAMano.jsx`](react/ContactoManoAMano.jsx)): el avatar de cuerpo entero (`assets/mati_avatar.webp`) apoyado de costado sobre un bloque verde grande que entero es el botón de WhatsApp, con el número en dos renglones y el mensaje cargado. La pregunta va en un globo que cambia a "¡Dale! Escribime." con hover o foco sobre el bloque. Mail y LinkedIn quedan al costado.

Ambas respetan `prefers-reduced-motion` y se usan con teclado.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/`.
2. Completá [`react/brand.js`](react/brand.js) con tu mail, WhatsApp (número y cómo se muestra), mensaje precargado y LinkedIn: hoy son placeholders. Los textos de la sección están en [`react/constants.js`](react/constants.js).
3. En el Portfolio, los clicks se miden con Google Analytics. Acá [`analytics.js`](react/analytics.js) son no-ops para conectar con tu herramienta.
4. `bits.jsx` trae `FirstTalk` y el globo `Bubble`. `ui/` trae `MotionBox`, `SectionDivider`, `SectionHeader` y `WhatsAppButton`, y `useLpTokens.js` los colores según el modo. El tema necesita `green`, `yellow`, `beige`, `surface`, `background` y la fuente `space` (Space Grotesk). Requiere Chakra UI 2, framer-motion 11 o 12 y react-icons.
