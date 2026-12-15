# Perfil profesional de portfolio (home personal)

Sección de **perfil profesional** para la home de un portfolio de desarrollador: quién es, a quién le trabaja, cómo trabaja y con quién se alía.

Se diseñaron 5 opciones para "Perfil Profesional" de [mgunsett/Portfolio](https://github.com/mgunsett/Portfolio). Se eligió **D · Terminal**, que vive en el Portfolio (`src/components/home/perfil/ProfessionalProfileD.jsx`). Acá quedan el original y las otras cuatro.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| Original | Perfil clásico (texto + métricas) | Reemplazado | [desktop](capturas/pf-original-desktop.jpg) · [mobile](capturas/pf-original-mobile.jpg) |
| A | **Manifiesto** | Alternativa | [desktop](capturas/pf-a-desktop.jpg) · [scroll](capturas/pf-a-desktop-scroll-mitad.jpg) · [detalle](capturas/pf-a-desktop-detalle.jpg) · [claro](capturas/pf-a-desktop-light.jpg) · [mobile](capturas/pf-a-mobile.jpg) |
| B | **Ficha** (bento) | Alternativa | [desktop](capturas/pf-b-desktop.jpg) · [hover](capturas/pf-b-desktop-hover.jpg) · [claro](capturas/pf-b-desktop-light.jpg) · [mobile](capturas/pf-b-mobile.jpg) |
| C | **Recorrido** | Alternativa | [desktop](capturas/pf-c-desktop.jpg) · [scroll final](capturas/pf-c-desktop-scroll-final.jpg) · [claro](capturas/pf-c-desktop-light.jpg) · [mobile](capturas/pf-c-mobile.jpg) |
| D | **Terminal** | ✅ Aplicado en el Portfolio | (en `src/components/home/perfil/ProfessionalProfileD.jsx` del Portfolio) |
| E | **Pizarra** | Alternativa | [desktop](capturas/pf-e-desktop.jpg) · [arco](capturas/pf-e-desktop-arco.jpg) · [alianza](capturas/pf-e-desktop-alianza.jpg) · [claro](capturas/pf-e-desktop-light.jpg) · [mobile](capturas/pf-e-mobile.jpg) |

## Los modelos

- **Original** ([`ProfessionalProfile.jsx`](react/ProfessionalProfile.jsx)): bloque de texto con las métricas y la mención al partner.
- **A. Manifiesto** ([`ProfessionalProfileA.jsx`](react/ProfessionalProfileA.jsx)): la sección queda fijada y, con el scroll, la frase central se "enciende" palabra por palabra; las palabras clave toman el color de acento y se subrayan. Al soltarse el pin aparece el detalle: quién es, cómo trabaja y la alianza. Sin pin con `prefers-reduced-motion`.
- **B. Ficha** ([`ProfessionalProfileB.jsx`](react/ProfessionalProfileB.jsx)): ficha técnica en bento, una celda por pregunta (quién, a quién, cómo, con quién, con qué). Entran en cascada y, con el mouse, un reflejo sigue al cursor y la celda se eleva.
- **C. Recorrido** ([`ProfessionalProfileC.jsx`](react/ProfessionalProfileC.jsx)): tarjeta verde fija a la izquierda (avatar en su laptop) y a la derecha los cinco puntos de cómo trabaja. El que pasa por el centro se enciende, el riel se llena y la tarjeta muestra en qué punto va.
- **E. Pizarra** ([`ProfessionalProfileE.jsx`](react/ProfessionalProfileE.jsx)): el perfil como una jugada en la pizarra táctica: cada forma de trabajar es una posición en la cancha y la pelota viaja hasta el arco (jugadores, representantes y clubes). Se reproduce sola al entrar (se puede pausar) y al tocar una posición la pelota recorre el trazo y el panel muestra el detalle. Cancha horizontal en desktop, vertical en celular.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/` (las imágenes se importan desde `../assets/`).
2. Completá [`react/brand.js`](react/brand.js) y los textos de [`react/perfilContent.js`](react/perfilContent.js) (título, intro, manifiesto, pilares, audiencia, alianza). Hoy son los del Portfolio.
3. Reemplazá `mati_avatar2.webp`, `mati_avatar_senala.webp` y `led_horizontal.png` por tus imágenes y el logo del partner.
4. `ui/Motion.jsx` trae `MotionBox`. Requiere Chakra UI 2 y framer-motion 11 o 12; el tema necesita `green`, `yellow`, `beige`, `surface`, `background` y la fuente `space`.
