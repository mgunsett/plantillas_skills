# Navbar

Siete opciones del **kit claro** (diseñadas para Luis Ramos), en paleta clara con el azul del club como acento, el rojo como segundo acento y tipografía Nippo. Salen de [`kits/claro`](../../kits/claro/): los datos del jugador están en `player.js` y se regeneran para otro jugador con `herramientas/previews/empaquetar.mjs`.

Cada preview trae debajo un hero y secciones de relleno para probar el estado al bajar y la sección activa. Con `#open` al final de la URL, el menú arranca abierto; el comparador lo usa para mostrar el menú en mobile.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| C1 | Cápsula con dorsal | Alternativa | [html](previews/claro-1-capsula.html) · ![](previews/claro-1-capsula.jpg) |
| C2 | Escudo al centro | Alternativa | [html](previews/claro-2-escudo.html) · ![](previews/claro-2-escudo.jpg) |
| C3 | Riel lateral | Alternativa | [html](previews/claro-3-riel.html) · ![](previews/claro-3-riel.jpg) |
| C4 | Zócalo de partido | Alternativa | [html](previews/claro-4-zocalo.html) · ![](previews/claro-4-zocalo.jpg) |
| C5 | **Índice a pantalla completa** | ✅ Aplicado en Luis Ramos | [html](previews/claro-5-indice.html) · ![](previews/claro-5-indice.jpg) |
| C6 | **Cajón con partido** | ✅ Aplicado en JP Ruiz Gomez | [html](previews/claro-6-cajon.html) · ![](previews/claro-6-cajon.jpg) |
| C7 | Botón flotante | Alternativa | [html](previews/claro-7-burbuja.html) · ![](previews/claro-7-burbuja.jpg) |

- **C1. Cápsula con dorsal:** cápsula flotante translúcida. A la izquierda va el dorsal en un círculo con el apellido y la posición; al centro, los links, con una píldora que se desliza hasta la sección activa; a la derecha, Contacto en el segundo acento. Se esconde al bajar y vuelve al subir. En mobile, el menú es una hoja que sube desde abajo.
- **C2. Escudo al centro:** barra a todo el ancho con el escudo y el nombre al centro y los links repartidos a los lados. Es transparente sobre el hero y, al pasarlo, se vuelve blanca y aparece una línea de los dos colores abajo. En mobile, un cajón lateral del acento con el dorsal gigante de fondo.
- **C3. Riel lateral:** riel vertical fijo a la izquierda (84 px) con un índice numerado; al pasar el mouse aparece el nombre de la sección. Obliga a correr el contenido con `padding-left`. En mobile, cabecera mínima arriba y barra de secciones abajo, tipo app.
- **C4. Zócalo de partido:** franja del acento arriba con el último resultado, el próximo partido y la temporada en loop, y debajo la barra blanca. Al bajar, la franja se esconde. En mobile, el menú se despliega en grilla con una tarjeta de partidos. En React, los partidos salen de `useMatches`.
- **C5. Índice a pantalla completa (aplicado en Luis Ramos):** barra mínima (iniciales + dorsal, Contacto y MENÚ) con `mix-blend-mode: difference`, así se lee sobre fondos claros y oscuros. El menú abre a pantalla completa con una cortina del acento, los links gigantes numerados (la sección activa va en contorno), los contactos y el retrato.
  - **React:** [`react/NavbarIndex.jsx`](react/NavbarIndex.jsx). Usa Chakra y framer-motion, frena Lenis (`window.__lenis`) mientras está abierto, se cierra con Escape y marca la sección activa con IntersectionObserver.
  - **Datos de `playerData`:** `initials`, `number`, `displayName`, `name`, `fullName`, `position`, `logoCurrentClub`, `currentClub`, `contact` (title, label, url), `socialMedia` (Instagram) y los nuevos `menuPortrait` y `menuPortraitAlt`. El retrato conviene en vertical, de unos 1200 px.
  - **Tema:** `brand.amber` (acento: cortina y links), `brand.dorado` (números y hover) y `brand.gray`.
  - Revisá que los `href` de `navLinks` coincidan con los `id` de las secciones.
- **C6. Cajón con partido (aplicado en JP Ruiz Gomez):** barra con el dorsal en un círculo, el apellido con posición y club, Contacto y un botón hamburguesa cuadrado. Es transparente sobre el hero y toma fondo al pasarlo. El botón abre un cajón desde la derecha (el fondo se oscurece; tocarlo o Escape cierra) con las secciones numeradas y la activa marcada con un punto, el dorsal gigante de fondo, el próximo partido con escudos y botones a Instagram y Transfermarkt. En mobile el cajón ocupa toda la pantalla.
  - **React:** [`react/NavbarCajon.jsx`](react/NavbarCajon.jsx). Va con [`react/matches.js`](react/matches.js) en `src/utils/` (siglas y escudo de cada equipo; el hero Portada usa el mismo). Frena Lenis mientras está abierto y marca la sección activa con IntersectionObserver.
  - **Datos de `playerData`:** `number`, `fullName`, `fullName2`, `shortName`, `position`, `currentClub`, `logoCurrentClub`, `clubs` (escudos de los rivales que coinciden) y `socialMedia` (Instagram y Transfermarkt). El partido sale de `useMatches().matches.next`.
  - **Tema:** `brand.dorado` (círculo, botón y hover), `brand.orangeDark` (fondo del cajón), `brand.dark3` y `brand.amberLight` (barra al bajar) y `brand.bone`. Sigue a `PALETTE` de `theme.js`.
  - Revisá que `LINKS` coincida con los `id` de las secciones.
- **C7. Botón flotante:** sin barra. Las iniciales con el dorsal arriba a la izquierda (`mix-blend-mode: difference`) y una píldora MENÚ flotante; al tocarla, un círculo del color oscuro crece desde el botón hasta cubrir la pantalla (solo `transform: scale`, calculado para llegar a la esquina más lejana). El menú tiene links gigantes, una foto que cambia según el link (con mouse) o la sección activa, el dorsal calado y los contactos al pie. En mobile el botón va abajo al centro, a mano del pulgar.

## Kit azul (Ronaldo Martínez)

El C5 pasado al oscuro azul de Ronaldo: misma barra mínima y el índice a pantalla completa con la selfie sobre un degradé azul Vélez.

- **React:** [`react/NavbarIndexAzul.jsx`](react/NavbarIndexAzul.jsx). Mismos datos que `NavbarIndex.jsx` (`initials`, `number`, `displayName`, `menuPortrait`, `menuPortraitAlt`, `contact`, `socialMedia`…) y espera el `LoadingContext` del starter para entrar después del preloader.

## Kit granate (Matías Di Benedetto)

Carbón, arena y vino, con Bebas Neue y Barlow. Sale de [`kits/granate`](../../kits/granate/), que tiene también los demás modelos en esta paleta.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| G10 | **Cajón con partido** | ✅ Aplicado en Matías Di Benedetto | [html](previews/granate-10-cajon.html) · ![](previews/granate-10-cajon.jpg) |
| G11 | Burbuja | Alternativa | [html](previews/granate-11-burbuja.html) · ![](previews/granate-11-burbuja.jpg) |
| G12 | Clásica | Alternativa | [html](previews/granate-12-clasica.html) · ![](previews/granate-12-clasica.jpg) |
| G13 | Desplegable | Alternativa | [html](previews/granate-13-desplegable.html) · ![](previews/granate-13-desplegable.jpg) |
| G14 | Editor | Alternativa | [html](previews/granate-14-editor.html) · ![](previews/granate-14-editor.jpg) |
| G15 | Editorial | Alternativa | [html](previews/granate-15-editorial.html) · ![](previews/granate-15-editorial.jpg) |

- **React:** [`react/NavbarCajonGranate.jsx`](react/NavbarCajonGranate.jsx): usa `number`, `lastName`, `shortName`, `position`, `currentClub` y `socialMedia` de `playerData`, y `useMatches` para el próximo partido. `LINKS` tiene que coincidir con los `id` de las secciones. Necesita los archivos de [`_comun/granate`](../_comun/granate/).
