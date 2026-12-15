# Contacto de portfolio (home personal)

Sección de **contacto** que cierra la home de un portfolio de desarrollador: mail, WhatsApp y redes.

Se diseñaron 3 opciones para "Contacto" de [mgunsett/Portfolio](https://github.com/mgunsett/Portfolio). Se eligió **B · Cierre**, que vive en el Portfolio (`src/components/home/contacto-variantes/ContactoB.jsx`). Acá quedan el original y las otras dos.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| Original | Contacto común | Reemplazado | [desktop](capturas/ct-original-desktop.jpg) · [mobile](capturas/ct-original-mobile.jpg) |
| A | **Request** (formulario como código) | Alternativa | [desktop](capturas/ct-a-desktop.jpg) · [completo](capturas/ct-a-desktop-formulario-completo.jpg) · [enviado](capturas/ct-a-desktop-enviado.jpg) · [claro](capturas/ct-a-desktop-light.jpg) · [mobile](capturas/ct-a-mobile.jpg) |
| B | **Cierre** | ✅ Aplicado en el Portfolio | (en `ContactoB.jsx` del Portfolio) |
| C | **Brief** (chat guiado) | Alternativa | [desktop](capturas/ct-c-desktop.jpg) · [paso 2](capturas/ct-c-desktop-chat-paso2.jpg) · [completo](capturas/ct-c-desktop-chat-completo.jpg) · [claro](capturas/ct-c-desktop-light.jpg) · [mobile](capturas/ct-c-mobile.jpg) |

## Los modelos

- **Original** ([`Contacto.jsx`](react/Contacto.jsx)): el contacto común del sitio (variante "portfolio").
- **A. Request** ([`ContactoA.jsx`](react/ContactoA.jsx)): el formulario es una request: mientras se completa, a la derecha se arma en vivo un `fetch("/contacto", { method: "POST" })`. La tarjeta verde muestra el mensaje y lo manda por WhatsApp o mail (sin backend). El editor es decorativo (`aria-hidden`).
- **C. Brief** ([`ContactoC.jsx`](react/ContactoC.jsx)): chat con avatar en la tarjeta verde: 3 preguntas con chips (qué necesitás, para cuándo, cómo te llamás) y el mensaje queda armado para WhatsApp o mail. A la izquierda, mail copiable, WhatsApp y redes. El chat es un `role="log"`.

## Usarlos en otro proyecto

1. Copiá `react/`. Los imports apuntan a la estructura del Portfolio (`../../ui/Motion`, `../../ui/WhatsAppButton`, `../../../config/brand`, `../../../lib/analytics`, el avatar en `assets/`): ajustalos.
2. Editá [`react/brand.js`](react/brand.js) (mail, WhatsApp, redes) y [`react/contactoContent.js`](react/contactoContent.js) (textos). [`ContactoHeader.jsx`](react/ContactoHeader.jsx) es el encabezado compartido y [`useCopy.js`](react/useCopy.js) copia al portapapeles.
3. Requiere Chakra UI 2 y framer-motion 11 o 12; el tema necesita `green`, `yellow`, `beige` y la fuente `space`.
