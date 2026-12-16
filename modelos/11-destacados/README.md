# Destacados (casos de jugadores en un portfolio)

Sección para **mostrar varias landings de jugadores** como casos: un portfolio, una agencia o la página de Sportfolio. No va en la landing de un jugador.

Se diseñaron 5 opciones para "02 · Destacados" del Portfolio de Matías ([mgunsett/Portfolio](https://github.com/mgunsett/Portfolio)), con los casos de **Guido Mainero** (Platense), **Gonzalo Piovi** (Cruz Azul) y **Ronaldo Martínez** (Vélez). Se eligió **D · Abanico**, que vivió en el Portfolio hasta que se rediseñaron sus celulares (ver "Celulares" abajo). Acá quedan las otras cuatro.

| # | Modelo | Estado | Capturas |
|---|---|---|---|
| A | Cartas | Alternativa | [desktop](capturas/dest-a-desktop.jpg) · [hover](capturas/dest-a-desktop-hover.jpg) · [mobile](capturas/dest-a-mobile.jpg) |
| B | Pizarra | Alternativa | [desktop](capturas/dest-b-desktop.jpg) · [hover](capturas/dest-b-desktop-hover.jpg) · [mobile](capturas/dest-b-mobile.jpg) |
| C | Pasillo (scroll) | Alternativa | [inicio](capturas/dest-c-desktop-0.jpg) · [mitad](capturas/dest-c-desktop-50.jpg) · [mobile](capturas/dest-c-mobile-50.jpg) |
| D | **Abanico (scroll)** | Reemplazado por E · Vitrina | ver "Celulares" abajo |
| E | Taquillas | Alternativa | [desktop](capturas/dest-e-desktop.jpg) · [puerta abierta](capturas/dest-e-desktop-hover.jpg) · [mobile](capturas/dest-e-mobile.jpg) · [tap](capturas/dest-e-mobile-tap.jpg) |

## Los modelos

- **A. Cartas** ([`DestacadosCartas.jsx`](react/DestacadosCartas.jsx)): una carta de jugador por caso, con el color del club, el dorsal gigante en contorno y el recorte real. Con mouse, la carta se inclina siguiendo el puntero, el jugador sale del marco y asoma el celular con la landing. En mobile es un carrusel con snap.
- **B. Pizarra** ([`DestacadosPizarra.jsx`](react/DestacadosPizarra.jsx)): los apellidos en tipografía gigante como una lista de convocados y, al lado, un escenario con el color del club, el jugador y el celular. Pasar el mouse o el foco por un nombre cambia el escenario. Sin interacción, rota sola cada 4 s.
- **C. Pasillo** ([`DestacadosPasillo.jsx`](react/DestacadosPasillo.jsx)): la sección se fija y el scroll vertical la recorre de costado, con un panel a pantalla completa por jugador. El apellido gigante corre en parallax, el recorte queda al centro y el celular a la derecha. Abajo hay una barra de progreso.
- **E. Taquillas** ([`DestacadosTaquillas.jsx`](react/DestacadosTaquillas.jsx)): un vestuario con una taquilla por jugador, con la franja del club, el dorsal y el apellido vertical. Al pasar el mouse la puerta se abre en 3D y aparece el jugador, y al costado la ficha muestra el celular y "Ver caso". El avatar de Matías (`assets/mati_avatar.webp`) se asoma por arriba del mueble con un globo. En táctil, el primer toque abre la puerta y el segundo abre el caso.

Todas respetan `prefers-reduced-motion` (sin pin, sin autoplay ni giros).

## Usarlos en otro proyecto

1. Copiá `react/` y `assets/` y ajustá las rutas de imágenes en `cases.js`.
2. Los datos de cada caso están en [`react/cases.js`](react/cases.js). Cada uno lleva `featuredPlayers` (slug, url, captura mobile `cover` y `player` con nombre, posición, club y dorsal) y `EXTRAS` (recorte PNG sin fondo, `color` y `glow` del club, `tag` con un sello real de la carrera, `first`/`last` y `cutScale`). `cutScale` va en 1 para un recorte de cuerpo entero, en 0.72 para uno de medio cuerpo y en 0.86 para un festejo ancho.
3. Al elegir un caso, `useCaseModal.jsx` abre la landing en otra pestaña. En el Portfolio, en cambio, abre un modal con el caso completo (`PlayerCaseModal`). Para usar un modal propio, devolvé `{ open, modal }`.
4. `ui/` trae `MotionBox`, `SectionDivider`, `SectionHeader` y `PhoneFrame` del Portfolio. El tema necesita los colores `green`, `yellow`, `beige`, `surface` y `background`, y la fuente `space` (Space Grotesk). Requiere Chakra UI 2 y framer-motion 11 o 12.
5. Los recortes salen de los repos de cada landing: `guido_mainero/src/assets/perfil1.webp`, `piovi_landingpage/src/assets/piovi.webp` y `ronald_martinez/assets/hero/ronaldo-festejo.webp`. Se recortaron al contenido y se bajaron a unos 1000 px de alto.

## Celulares (segunda ronda sobre D)

Sobre D se pidió menos animación de entrada, sin abanico y un celular más cuidado. Se hicieron 3 propuestas con el mismo escenario (pin con scroll, avatar, ficha, apellido gigante y recorte del jugador, en [`celulares/stage.jsx`](react/celulares/stage.jsx)) y un teléfono premium ([`celulares/PremiumPhone.jsx`](react/celulares/PremiumPhone.jsx): titanio, reflejo, isla, barra de estado, sombra de contacto). Se eligió **E · Vitrina**, que vive en el Portfolio (`src/components/sportfolio/destacados/OptionE.jsx`).

| Modelo | Estado | Capturas |
|---|---|---|
| D · Abanico (original: el avatar reparte los celulares y se abren en abanico) | Reemplazado | [desktop](capturas/dest-cel-d-desktop.jpg) · [otro caso](capturas/dest-cel-d-desktop-pestana.jpg) · [mobile](capturas/dest-cel-d-mobile.jpg) |
| E · Vitrina | ✅ Aplicado en el Portfolio | (en `OptionE.jsx` del Portfolio) |
| F · Galería (teléfono de frente con barra de Safari y riel de miniaturas 01/02/03) | Alternativa | [desktop](capturas/dest-cel-f-desktop.jpg) · [otro caso](capturas/dest-cel-f-desktop-pestana.jpg) · [mobile](capturas/dest-cel-f-mobile.jpg) |
| G · Encendido (teléfono recostado tipo foto de producto; la pantalla se apaga y se enciende al cambiar de caso) | Alternativa | [desktop](capturas/dest-cel-g-desktop.jpg) · [otro caso](capturas/dest-cel-g-desktop-pestana.jpg) · [mobile](capturas/dest-cel-g-mobile.jpg) |

Archivos: [`DestacadosAbanico.jsx`](react/celulares/DestacadosAbanico.jsx), [`DestacadosGaleria.jsx`](react/celulares/DestacadosGaleria.jsx), [`DestacadosEncendido.jsx`](react/celulares/DestacadosEncendido.jsx). Importan `./stage`, `./PremiumPhone`, `./cases` y `./shared` de la misma carpeta, y del Portfolio `ui/Motion`, `useCaseModal`, `useLpTokens`, `mockups/PhoneFrame` y los assets de `assets/destacados/`: ajustá esas rutas. En mobile el escenario usa el scroll sin resorte, el halo cambia de color por caso y el recorte va sin `drop-shadow`, para que el scroll no se ponga pesado.
