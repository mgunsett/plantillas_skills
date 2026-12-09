# Planes (alcances de un servicio en un portfolio)

Sección para **comparar planes** de un servicio (Básica, Pro y Premium) con su CTA a WhatsApp, en un portfolio o la página de un servicio. Compara alcance y prestaciones; no muestra precios, porque en el Portfolio se definen en la charla.

Se diseñaron 3 opciones para "05 · Planes" del Portfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)). Se eligió **C · Mostrador**, con el avatar de Matías asomado sobre el panel y señalando el detalle, que vive en el Portfolio. Acá quedan las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| A | Tabla | Alternativa | [desktop](capturas/pl-a-desktop.jpg) · [hover](capturas/pl-a-desktop-hover.jpg) · [claro](capturas/pl-a-desktop-light.jpg) · [mobile](capturas/pl-a-mobile.jpg) |
| B | Escalera (scroll) | Alternativa | [desktop](capturas/pl-b-desktop.jpg) · [recorrido 1](capturas/pl-b-desktop-recorrido-1.jpg) · [recorrido 2](capturas/pl-b-desktop-recorrido-2.jpg) · [mobile](capturas/pl-b-mobile.jpg) |
| C | **Mostrador (avatar)** | ✅ Aplicado en el Portfolio | (en `src/components/sportfolio/planes/OptionC.jsx` del Portfolio) |

## Los modelos

- **A. Tabla** ([`PlanesTabla.jsx`](react/PlanesTabla.jsx)): una tabla de comparación real (`<table>` con caption, `th scope` y "Incluido/No incluido" para lectores de pantalla). Lleva una fila por prestación, agrupadas en "La base / Suma la Pro / Suma la Premium". La columna del plan recomendado va resaltada de arriba abajo con la cinta "Más elegida", y hay CTA arriba y abajo. En mobile, cada fila muestra el texto arriba y las 3 marcas debajo, con la cabecera fija y sin scroll horizontal. Los checks aparecen al entrar en pantalla.
- **B. Escalera** ([`PlanesEscalera.jsx`](react/PlanesEscalera.jsx)): las cards forman escalones, y debajo de cada una una barra apilada muestra cuántas prestaciones suma cada plan. Al bajar (`useScroll`/`useTransform`, sin fijar la sección) las barras crecen desde el piso y las cards suben hasta formar la escalera. El texto se ve siempre. En mobile van apiladas, con una barra horizontal que se llena con el scroll y la lista plegable.

Ambas respetan `prefers-reduced-motion` y tienen foco visible.

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/`.
2. Los planes están en [`react/plans.js`](react/plans.js) (`PLANS`: nombre, `short`, para quién es, prestaciones, mensaje de WhatsApp y si va con el partner). `FEATURED_INDEX` marca el recomendado.
3. [`react/brand.js`](react/brand.js) tiene el número de WhatsApp (poné el tuyo en `whatsapp.number`, hoy es un placeholder) y los datos del partner. El sello usa `assets/led_horizontal.png`.
4. En el Portfolio, los clicks y la llegada a la sección se miden con Google Analytics. Acá [`analytics.js`](react/analytics.js) y [`useVisibilidad.js`](react/useVisibilidad.js) son no-ops para conectar con tu herramienta.
5. `ui/` trae `MotionBox`, `SectionDivider`, `SectionHeader` y `WhatsAppButton` del Portfolio, y `useLpTokens.js` los colores según el modo. El tema necesita `green`, `yellow`, `beige`, `surface`, `background` y la fuente `space` (Space Grotesk). Requiere Chakra UI 2, framer-motion 11 o 12 y react-icons.
