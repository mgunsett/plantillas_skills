# Clubes (trayectoria)

En Keki los clubes van dentro de Estadísticas (renglones que se abren, ver [`03-estadisticas`](../03-estadisticas/)) y en Ivan Colman como tarjetas horizontales (Estadísticas opción 4). Esta carpeta junta los modelos de trayectoria como **sección propia**, todos del kit neón (diseñados para Héctor Fertoli).

| # | Modelo | Estado | Preview |
|---|---|---|---|
| N1 | Línea de tiempo | Alternativa | [html](previews/neon-1-linea.html) · ![](previews/neon-1-linea.jpg) |
| N2 | **Grilla de escudos** | ✅ Aplicado en Héctor Fertoli | [html](previews/neon-2-grilla.html) · ![](previews/neon-2-grilla.jpg) |
| N3 | Planilla | Alternativa | [html](previews/neon-3-planilla.html) · ![](previews/neon-3-planilla.jpg) |
| N4 | Árbol de pases | Alternativa | [html](previews/neon-4-arbol.html) · ![](previews/neon-4-arbol.jpg) |

Los datos salen de `clubs` en `kits/neon/player.js` (del más reciente al más antiguo): `n` nombre, `c` país, `y` años, `y0` año de llegada, `l` escudo, `t` títulos, `i` vínculo (`'Préstamo'`, `'Pase'` o vacío), `cur` club actual y `own` dueño del pase.

## N2. Grilla de escudos (aplicado en Fertoli)

**React:** [`react/ClubsGrid.jsx`](react/ClubsGrid.jsx). En el proyecto se monta dentro de `StatsSection.jsx` con `CLUBS_DESIGN = 'grilla'` y lee `playerData.clubs` (`name`, `country`, `years`, `logo`, `titles`, `info`).

- Una baldosa por club, del actual al más antiguo, con el escudo, los años, el país y el vínculo arriba a la derecha.
- De fondo, el **escudo completo en escala de grises y tenue** (no una silueta ni el año: así lo pidió el usuario). En la baldosa del club actual, que va en el acento, el escudo de fondo va oscuro.
- La última baldosa resume clubes, países y títulos ("Título" en singular si hay uno).
- Hover solo con mouse: la baldosa se ilumina y el escudo crece. 4 columnas en desktop, 2 en tablet y mobile.

## Alternativas

- **N1. Línea de tiempo:** los clubes del más antiguo al actual sobre una línea que se ilumina hacia el presente. Cada parada con escudo, años, país y una etiqueta (Actual, Dueño del pase, Préstamo o Pase); los títulos con estrella. En mobile la línea pasa a vertical.
- **N3. Planilla:** una tabla tipo ficha de transferencias: temporada, club, país, vínculo y títulos. El club actual marcado con una barra del acento. En mobile, renglones compactos con escudo, club y vínculo.
- **N4. Árbol de pases:** explica por qué un jugador figura en un club y juega en otro: los inicios a la izquierda, el club **dueño del pase** en el centro (con borde magenta) y, desde ahí, los préstamos hasta el club actual. Líneas continuas para pases y punteadas para préstamos. Necesita un club con `own: true`.

## Kit claro (diseñado para Luis Ramos)

Opciones en paleta clara (blanco azulado, azul del club y rojo) con tipografía Nippo, desde [`kits/claro`](../../kits/claro/). Los datos salen de `kits/claro/player.js`.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| C1 | Línea de tiempo | Alternativa | [html](previews/claro-1-linea.html) · ![](previews/claro-1-linea.jpg) |
| C2 | **Grilla de escudos** | ✅ Aplicado en Luis Ramos | [html](previews/claro-2-grilla.html) · ![](previews/claro-2-grilla.jpg) |
| C3 | Planilla | Alternativa | [html](previews/claro-3-planilla.html) · ![](previews/claro-3-planilla.jpg) |
| C4 | Escalera | Alternativa | [html](previews/claro-4-escalera.html) · ![](previews/claro-4-escalera.jpg) |
| C5 | Pasaporte | Alternativa | [html](previews/claro-5-pasaporte.html) · ![](previews/claro-5-pasaporte.jpg) |
| C6 | Carrera en el tiempo | Alternativa | [html](previews/claro-6-carrera.html) · ![](previews/claro-6-carrera.jpg) |
| C7 | Fichas en riel | Alternativa (referencia Ivan Colman; aplicado en JP Ruiz Gomez) | [html](previews/claro-7-fichas.html) · ![](previews/claro-7-fichas.jpg) |

- **C1. Línea de tiempo:** Los 8 clubes del debut en Mannucci a Alianza Lima sobre una línea. Cada parada con escudo, años, país y vínculo; el actual destacado con su título.
- **C2. Grilla de escudos (aplicado en Luis Ramos):** Una baldosa por club con el escudo grande en gris de fondo. Alianza en azul y una baldosa final con clubes, países y títulos.
  - **React:** [`react/ClubsGridClaro.jsx`](react/ClubsGridClaro.jsx).
- **C3. Planilla:** Tabla tipo ficha de transferencias: temporada, club, país, vínculo (préstamo, selección, debut) y títulos. El club actual marcado con una barra.
- **C4. Escalera:** Nuevo: cada club es un escalón que sube del debut al club actual, con el año en contorno. Alianza arriba de todo, en azul, con el título. En mobile, una escalera de tarjetas.
- **C5. Pasaporte:** La carrera como un pasaporte abierto: a la izquierda la hoja de datos (foto, nacionalidad, nacimiento, posición, clubes, países y títulos, con el renglón de máquina al pie) y a la derecha un sello por club, del debut a Alianza Lima.

- **C6. Carrera en el tiempo:** la versión clara del A5 del kit azul: barras por club sobre el eje de años, color por país, préstamos rayados y ficha al tocar.
En React va dentro de `StatsSection.jsx` con `CLUBS_DESIGN = 'grilla'`. La etiqueta de cada baldosa sale de `club.info` (Préstamo, Debut) o del nombre (Selección).

## Kit azul (diseñado para Ronaldo Martínez)

Opciones en paleta oscura azul (fondo `#050B14`, azul Vélez `#4D93D6` y dorado `#D4A84B`) con tipografía Nippo, desde [`kits/azul`](../../kits/azul/). Los datos salen de `kits/azul/player.js`. En React se portaron con Bebas Neue, Barlow Condensed y Barlow, como el resto del starter.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| A2 | **Grilla de escudos** | ✅ Aplicado en Ronaldo Martínez | [html](previews/azul-2-grilla.html) · ![](previews/azul-2-grilla.jpg) |
| A5 | Carrera en el tiempo | Alternativa | [html](previews/azul-5-carrera.html) · ![](previews/azul-5-carrera.jpg) |
| A6 | Vitrina | Alternativa | [html](previews/azul-6-vitrina.html) · ![](previews/azul-6-vitrina.jpg) |
| A7 | Fichas en riel | Alternativa (referencia Ivan Colman) | [html](previews/azul-7-fichas.html) · ![](previews/azul-7-fichas.jpg) |

- **A2. Grilla de escudos (aplicado en Ronaldo Martínez):** la N2 en azul: el club actual en el acento, escudo de fondo en gris, etiquetas Actual, Selección, Préstamo y Debut, y notas como "Goleador del Torneo" en dorado.
  - **React:** [`react/ClubsGridAzul.jsx`](react/ClubsGridAzul.jsx). Lee `clubs` (`name`, `country`, `years`, `logo`, `titles`, `info`, `note`). Va como sección propia con `id="clubes"`.
- **A5. Carrera en el tiempo:** cada club es una barra sobre un eje de años, con color por país, préstamos rayados y ★ en cada título. Al tocar una barra se abre la ficha del club al costado (desktop) o debajo de la fila (mobile). Muestra bien préstamos que se superponen.
- **A6. Vitrina:** lista de clubes y una ficha que cambia al elegir: escudo grande, vínculo, años sobre un eje y títulos. Indicador que se desliza, cambio de ficha con un blur corto, teclado sin animación y swipe en mobile.


- **A7 / C7. Fichas en riel (aplicado en JP Ruiz Gomez):** una ficha por club en un riel horizontal con scroll-snap, del club actual hacia atrás. Banda con años y número de etapa, escudo en un aro (el actual iluminado), nombre, país y vínculo o títulos. Flechas con `scrollTo` (nunca `scrollIntoView`) que se apagan en los extremos, barra de avance y teclado. Archivos: `kits/<azul|claro>/clubes-7-fichas.html`.
  - **React:** [`react/ClubsFichas.jsx`](react/ClubsFichas.jsx). Usa `playerData.clubs` (`name`, `country`, `years`, `logo`, `titles`, `info`; el primero es el actual) y los colores del tema.

## Kit granate (Matías Di Benedetto)

Carbón, arena y vino, con Bebas Neue y Barlow. Sale de [`kits/granate`](../../kits/granate/), que tiene también los demás modelos en esta paleta.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| G2 | **Grilla de escudos** | ✅ Aplicado en Matías Di Benedetto | [html](previews/granate-2-grilla.html) · ![](previews/granate-2-grilla.jpg) |

- **React:** [`react/ClubsGridGranate.jsx`](react/ClubsGridGranate.jsx): `clubs`: el primero es el actual; `info` se muestra como etiqueta (por ejemplo, Préstamo). La baldosa de totales ocupa el hueco que quede. Necesita los archivos de [`_comun/granate`](../_comun/granate/).
