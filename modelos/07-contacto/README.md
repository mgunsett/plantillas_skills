# Contacto

| # | Modelo | Estado | Preview |
|---|---|---|---|
| 1 | Directorio | Alternativa | [html](previews/opcion-1-directorio.html) · ![](previews/opcion-1-directorio.jpg) |
| 2 | Cierre con foto | Alternativa | [html](previews/opcion-2-cierre.html) · ![](previews/opcion-2-cierre.jpg) |
| 3 | ¿Para qué escribís? | Alternativa | [html](previews/opcion-3-motivo.html) · ![](previews/opcion-3-motivo.jpg) |
| 4 | **Tarjetas mejoradas** | ✅ Aplicado en Keki y en Ivan Colman (paleta clara) | [html](previews/opcion-4-tarjetas.html) · ![](previews/opcion-4-tarjetas.jpg) |

Los datos están en `playerData.socialMedia` (redes) y `playerData.contact` (representantes, con `title`, `label`, `image`, `handle`, `forWhom`, `cta` y `url`).

## 4. Tarjetas mejoradas (aplicado)

**Archivo:** `src/components/Contact/ContactSection.jsx`. La sección mantiene `id="contact"`.

- **Redes:** cada red es una tarjeta con su ícono grande y transparente de fondo, el usuario y una flecha. Al pasar el mouse toma el color de la red.
- **Representación:** una tarjeta por representante con logo, rol (deportiva o marketing), usuario, el texto "Escribile por…" (`forWhom`) y un botón de acción (`cta`).

## Alternativas

- **1. Directorio:** un renglón por contacto con logo, nombre, "Escribile por" y botón, más un renglón "Seguilo" con las redes. Es el más claro cuando hay muchos contactos.
- **2. Cierre con foto:** a la izquierda, el recorte del jugador con el dorsal gigante en contorno detrás. A la derecha, "Hablemos" con las tarjetas de contacto. Sirve como cierre emotivo de la página.
- **3. ¿Para qué escribís?:** el visitante elige el motivo (propuesta deportiva, marcas, prensa, saludo) y la sección le muestra a quién escribirle. Es el modelo para cuando cada tema lo lleva una persona distinta.

## Kit neón (diseñado para Héctor Fertoli)

Cuatro opciones más, en paleta oscura con acento lima y magenta y tipografía Nippo. Salen de [`kits/neon`](../../kits/neon/): los datos del jugador están en `player.js`, así que se pueden regenerar con otro jugador (ver el [README del kit](../../kits/neon/README.md)).

| # | Modelo | Estado | Preview |
|---|---|---|---|
| N1 | Directorio | Alternativa | [html](previews/neon-1-directorio.html) · ![](previews/neon-1-directorio.jpg) |
| N2 | Cierre con foto | Alternativa | [html](previews/neon-2-cierre.html) · ![](previews/neon-2-cierre.jpg) |
| N3 | ¿Para qué escribís? | Alternativa | [html](previews/neon-3-motivo.html) · ![](previews/neon-3-motivo.jpg) |
| N4 | **Tarjetas grandes** | ✅ Aplicado en Héctor Fertoli | [html](previews/neon-4-tarjetas.html) · ![](previews/neon-4-tarjetas.jpg) |

- **N1. Directorio:** título a la izquierda y un renglón por contacto (representante, marketing e Instagram personal) con rol y para qué escribirle.
- **N2. Cierre con foto:** media pantalla con una foto y del otro lado "¿Jugamos juntos?" con las agencias y un botón grande a Instagram.
- **N3. ¿Para qué escribís?:** el visitante elige si es de un club, una marca o prensa/fan, y la tarjeta le muestra a quién escribirle (representante, agencia de marketing o Instagram).
- **N4. Tarjetas grandes (aplicado en Fertoli):** cuatro tarjetas 2×2: Instagram y Transfermarkt arriba, el representante en el acento y marketing abajo. Cada una tiene el logo en gris y tenue de fondo, y toda la tarjeta es el link.
  - **React:** [`react/ContactTarjetasNeon.jsx`](react/ContactTarjetasNeon.jsx). Lee `socialMedia` y `contact` como el starter.

## Kit claro (diseñado para Luis Ramos)

Opciones en paleta clara (blanco azulado, azul del club y rojo) con tipografía Nippo, desde [`kits/claro`](../../kits/claro/). Los datos salen de `kits/claro/player.js`.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| C1 | **Directorio** | ✅ Aplicado en JP Ruiz Gomez | [html](previews/claro-1-directorio.html) · ![](previews/claro-1-directorio.jpg) |
| C2 | Cierre con foto | Alternativa | [html](previews/claro-2-cierre.html) · ![](previews/claro-2-cierre.jpg) |
| C3 | ¿Para qué escribís? | Alternativa | [html](previews/claro-3-motivo.html) · ![](previews/claro-3-motivo.jpg) |
| C4 | **Tarjetas grandes** | ✅ Aplicado en Luis Ramos | [html](previews/claro-4-tarjetas.html) · ![](previews/claro-4-tarjetas.jpg) |
| C5 | Credencial | Alternativa | [html](previews/claro-5-credencial.html) · ![](previews/claro-5-credencial.jpg) |
| C6 | Marquesina | Alternativa | [html](previews/claro-6-marquesina.html) · ![](previews/claro-6-marquesina.jpg) |

- **C1. Directorio (aplicado en JP Ruiz Gomez):** Título a la izquierda y un renglón por contacto: Moon Sports, LED Sports e Instagram, con para qué escribirle a cada uno.
  - **React:** [`react/ContactDirectorioClaro.jsx`](react/ContactDirectorioClaro.jsx). Es el A1 con los colores del tema (`brand.dorado`, `brand.amber`, `brand.bone`, `brand.brown`, `brand.amberLight`), así que sirve en paleta clara u oscura, y en Nippo. Lee `contact` (`title`, `label`, `handle`, `url`, `for`, `image`), `socialMedia` y `shortName`.
- **C2. Cierre con foto:** Media pantalla con la foto del título y del otro lado "¿Jugamos juntos?" con las agencias y un botón grande a Instagram.
- **C3. ¿Para qué escribís?:** El visitante elige si es de un club, una marca o prensa/fan, y la tarjeta le muestra a quién escribirle.
- **C4. Tarjetas grandes (aplicado en Luis Ramos):** Cuatro tarjetas 2x2 (Instagram, Transfermarkt, representante en azul y marketing) con el logo en gris de fondo.
  - **React:** [`react/ContactTarjetasClaro.jsx`](react/ContactTarjetasClaro.jsx).
- **C5. Credencial:** una credencial colgante con foto, dorsal, nombre, escudo y datos rápidos (edad, altura, pie, nacionalidad) que entra balanceándose; al lado "Hablemos de fútbol" y un renglón por canal (clubes, marcas, fans y prensa) con su botón. Sirve cuando los que escriben son sobre todo clubes: la ficha básica queda a la vista.
- **C6. Marquesina:** "¿Jugamos juntos?" y una marquesina gigante con HABLEMOS, el apellido calado y dos fotos en píldora; debajo, tres botones grandes (representante resaltado, marketing e Instagram). La marquesina se frena con el mouse y queda quieta con movimiento reducido.

## Kit azul (diseñado para Ronaldo Martínez)

Opciones en paleta oscura azul (fondo `#050B14`, azul Vélez `#4D93D6` y dorado `#D4A84B`) con tipografía Nippo, desde [`kits/azul`](../../kits/azul/). Los datos salen de `kits/azul/player.js`. En React se portaron con Bebas Neue, Barlow Condensed y Barlow, como el resto del starter.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| A1 | **Directorio** | ✅ Aplicado en Ronaldo Martínez | [html](previews/azul-1-directorio.html) · ![](previews/azul-1-directorio.jpg) |

- **A1. Directorio (aplicado en Ronaldo Martínez):** a la izquierda el título, una línea de texto y el botón de Transfermarkt; a la derecha una fila por contacto (representante, marketing e Instagram personal) con logo, rol en dorado, nombre grande, handle y para qué escribir. Con mouse, la fila se corre a la derecha y la flecha se llena.
  - **React:** [`react/ContactDirectorioAzul.jsx`](react/ContactDirectorioAzul.jsx). Lee `contact` (`title`, `label`, `handle`, `url`, `for`, `image`) y `socialMedia` (Instagram y Transfermarkt).

| # | Modelo | Estado | Preview |
|---|---|---|---|
| A5 | Credencial | Alternativa | [html](previews/azul-5-credencial.html) · ![](previews/azul-5-credencial.jpg) |
| A6 | Marquesina | Alternativa | [html](previews/azul-6-marquesina.html) · ![](previews/azul-6-marquesina.jpg) |

- **A5 / A6:** las mismas Credencial y Marquesina del kit claro (C5 / C6) en la paleta azul oscura.

## Kit oscuro (diseñado para Guido Mainero)

Versiones del kit neón pasadas a la paleta oscura (marrón y dorado). Fuentes en `kits/oscuro/contacto-*.html`.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| O1 | Directorio | Alternativa | [html](previews/oscuro-1-directorio.html) · ![](previews/oscuro-1-directorio.jpg) |
| O2 | Cierre con foto | Alternativa | [html](previews/oscuro-2-cierre.html) · ![](previews/oscuro-2-cierre.jpg) |
| O3 | ¿Para qué escribís? | Alternativa | [html](previews/oscuro-3-motivo.html) · ![](previews/oscuro-3-motivo.jpg) |
| O4 | **Tarjetas grandes** | ✅ Aplicado en Guido Mainero (React en [`react/ContactTarjetasOscuro.jsx`](react/ContactTarjetasOscuro.jsx)) | [html](previews/oscuro-4-tarjetas.html) · ![](previews/oscuro-4-tarjetas.jpg) |

## Kit granate (Matías Di Benedetto)

Carbón, arena y vino, con Bebas Neue y Barlow. Sale de [`kits/granate`](../../kits/granate/), que tiene también los demás modelos en esta paleta.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| G1 | **Directorio** | ✅ Aplicado en Matías Di Benedetto | [html](previews/granate-1-directorio.html) · ![](previews/granate-1-directorio.jpg) |

- **React:** [`react/ContactDirectorioGranate.jsx`](react/ContactDirectorioGranate.jsx): `contact` (`title`, `label`, `image`, `handle`, `for`, `url`) y `socialMedia` (el primero es el Instagram del jugador; el resto va como botones). Necesita los archivos de [`_comun/granate`](../_comun/granate/).
