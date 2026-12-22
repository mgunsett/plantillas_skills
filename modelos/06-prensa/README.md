# Prensa

| # | Modelo | Estado | Preview |
|---|---|---|---|
| 1 | **Titulares** | ✅ Aplicado en Keki | [html](previews/opcion-1-titulares.html) · ![](previews/opcion-1-titulares.jpg) |
| 2 | Recortes | Alternativa | [html](previews/opcion-2-recortes.html) · ![](previews/opcion-2-recortes.jpg) |
| 3 | Destacada | Alternativa | [html](previews/opcion-3-destacada.html) · ![](previews/opcion-3-destacada.jpg) |
| 4 | Zócalo | Alternativa (aplicado en Ivan Colman) | [html](previews/opcion-4-zocalo.html) · ![](previews/opcion-4-zocalo.jpg) |
| 5 | Pase a pase | Alternativa (hecho para Ivan Colman) | [html](previews/opcion-5-pase.html) · ![](previews/opcion-5-pase.jpg) |

Los datos están en `playerData.press`: `{ media, logo, type, title, date, url }`.

## 1. Titulares (aplicado)

**Archivo:** `src/components/Press/PressSection.jsx`. Un renglón por nota, que es un link entero, con el logo del medio, el tipo (Nota o Publicación), la fecha, el titular grande y una flecha. Al pasar el mouse el renglón se resalta. Es sobrio y se adapta a cualquier cantidad de notas.

## Alternativas

- **2. Recortes:** cada nota es un recorte de diario sobre papel crema, con cinta y borde dentado, levemente girado. Tiene mucha personalidad y funciona hasta con 3 o 4 notas.
- **3. Destacada:** la nota más fuerte va grande, con una foto en blanco y negro y la cita entre comillas. Las demás van en una columna al costado. Es el modelo para cuando hay una nota claramente mejor que el resto.

- **4. Zócalo:** cada nota como el gráfico de una transmisión de TV. Una pantalla 16:9 con una foto del jugador en blanco y negro y, encima, un zócalo compacto y translúcido (fondo con desenfoque): logo del medio, titular y un recuadro dorado con el dato de la nota (por ejemplo, 328 pases o 31 asistencias). La cita no se muestra, para no tapar la foto. Debajo, un "canal" por medio para cambiar la nota (`role="tab"`). Al cambiar, el zócalo vuelve a entrar con un barrido (`clip-path`) y la foto se funde con un desenfoque leve; con teclado el cambio es inmediato. Necesita un dato y una foto por nota. En celular la foto pasa arriba y los canales se deslizan.
- **5. Pase a pase:** las notas en orden cronológico, unidas por arcos punteados como en una pizarra táctica. Al elegir una, la pelota viaja por los arcos hasta esa nota (`getPointAtLength`, ease-in-out) y la cita aparece grande debajo. Con teclado no se anima. Es el modelo para un jugador asistidor o armador, y funciona con 2 a 5 notas.

## Kit neón (diseñado para Héctor Fertoli)

Cuatro opciones más, en paleta oscura con acento lima y magenta y tipografía Nippo. Salen de [`kits/neon`](../../kits/neon/): los datos del jugador están en `player.js`, así que se pueden regenerar con otro jugador (ver el [README del kit](../../kits/neon/README.md)).

| # | Modelo | Estado | Preview |
|---|---|---|---|
| N1 | Titulares | Alternativa | [html](previews/neon-1-titulares.html) · ![](previews/neon-1-titulares.jpg) |
| N2 | Recortes | Alternativa | [html](previews/neon-2-recortes.html) · ![](previews/neon-2-recortes.jpg) |
| N3 | **Nota destacada** | Elegida en Héctor Fertoli (después se sacó la sección) | [html](previews/neon-3-destacada.html) · ![](previews/neon-3-destacada.jpg) |
| N4 | Lo publicaron | Alternativa | [html](previews/neon-4-publicaron.html) · ![](previews/neon-4-publicaron.jpg) |

- **N1. Titulares:** lista con logo del medio, fecha, titular grande y flecha; el renglón entero se pinta del acento al pasar el mouse.
- **N2. Recortes:** cada nota como un recorte de diario pegado con cinta del acento, levemente torcido; con el mouse se endereza y sube.
- **N3. Nota destacada:** la nota más importante grande, con una foto del jugador de fondo, y las otras al costado.
  - **React:** [`react/PressDestacada.jsx`](react/PressDestacada.jsx). Lee `playerData.press` con `{ outlet, logo, title, date, summary, url }`; la primera es la destacada y usa `photo` de fondo.
- **N4. Lo publicaron:** una franja con los logos de los medios y, debajo, los titulares como citas con comillas del acento.

En el kit los titulares son de ejemplo: hay que cargar medio, titular, fecha, bajada y link reales en `press` de `player.js`.

## Kit claro (diseñado para Luis Ramos)

Las cuatro opciones del kit neón pasadas a la paleta clara (blanco azulado, azul del club y rojo), desde [`kits/claro`](../../kits/claro/). Las notas son las reales de Luis (Win Sports, CONMEBOL Sudamericana y Cusco FC).

| # | Modelo | Estado | Preview |
|---|---|---|---|
| C1 | Titulares | Alternativa | [html](previews/claro-1-titulares.html) · ![](previews/claro-1-titulares.jpg) |
| C2 | Recortes | Alternativa | [html](previews/claro-2-recortes.html) · ![](previews/claro-2-recortes.jpg) |
| C3 | **Nota destacada** | ✅ Aplicado en Luis Ramos (React en [`react/PressDestacadaClaro.jsx`](react/PressDestacadaClaro.jsx)) | [html](previews/claro-3-destacada.html) · ![](previews/claro-3-destacada.jpg) |
| C4 | Lo publicaron | Alternativa | [html](previews/claro-4-publicaron.html) · ![](previews/claro-4-publicaron.jpg) |

## Kit azul (diseñado para Ronaldo Martínez)

Opciones en paleta oscura azul (fondo `#050B14`, azul Vélez `#4D93D6` y dorado `#D4A84B`) con tipografía Nippo, desde [`kits/azul`](../../kits/azul/). Los datos salen de `kits/azul/player.js`. En React se portaron con Bebas Neue, Barlow Condensed y Barlow, como el resto del starter.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| A5 | Cronología | Alternativa | [html](previews/azul-5-cronologia.html) · ![](previews/azul-5-cronologia.jpg) |
| A6 | **En portada** | ✅ Aplicado en Ronaldo Martínez | [html](previews/azul-6-portada.html) · ![](previews/azul-6-portada.jpg) |

- **A5. Cronología:** las notas en orden sobre una línea vertical que se dibuja al bajar. Cada nota con mes y año, el medio, el club en el que estaba el jugador, titular, bajada y "Leer en…". A la izquierda, intro fija con notas, medios y período.
  - **React (portado, no quedó aplicado):** [`react/PressCronologiaAzul.jsx`](react/PressCronologiaAzul.jsx). Lee `press` (`date` tipo "Diciembre 2025", `media`, `logo`, `title`, `excerpt`, `url`, `club`) y `clubs` (para el escudo del club de cada nota). Ordena por fecha solo.
- **A6. En portada (aplicado en Ronaldo Martínez):** una nota por vez en grande, con la foto de esa etapa y el escudo del club, y abajo pestañas por medio con una barra que avanza. Pasa sola y se frena con el mouse encima, con el teclado, si la sección no se ve o si el lector eligió una nota.
  - **React:** [`react/PressPortadaAzul.jsx`](react/PressPortadaAzul.jsx). Lee `press` (`date` tipo "Marzo 2026", `media`, `logo`, `title`, `excerpt`, `url`, `club`, `photo`, `photoAlt`) y `clubs` (escudo del club de cada nota). La más nueva va primero. La barra usa Web Animations para pausar de verdad; el cambio de nota sale en 120 ms con blur y entra en 260 ms. Con flechas del teclado el cambio es instantáneo. En mobile, la foto arriba y las pestañas con el mes abreviado.

## Kit oscuro (diseñado para Guido Mainero)

Versiones del kit neón pasadas a la paleta oscura (marrón y dorado). Fuentes en `kits/oscuro/prensa-*.html`.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| O1 | Titulares | Alternativa | [html](previews/oscuro-1-titulares.html) · ![](previews/oscuro-1-titulares.jpg) |
| O2 | Recortes | Alternativa | [html](previews/oscuro-2-recortes.html) · ![](previews/oscuro-2-recortes.jpg) |
| O3 | Nota destacada | Alternativa | [html](previews/oscuro-3-destacada.html) · ![](previews/oscuro-3-destacada.jpg) |
| O4 | Lo publicaron | Alternativa | [html](previews/oscuro-4-publicaron.html) · ![](previews/oscuro-4-publicaron.jpg) |
| O5 | **Zócalo** | ✅ Aplicado en Guido Mainero (React en [`react/PressZocaloOscuro.jsx`](react/PressZocaloOscuro.jsx)) | [html](previews/oscuro-5-zocalo.html) · ![](previews/oscuro-5-zocalo.jpg) |

- **O5 Zócalo:** el modelo 4 (Ivan Colman) pasado al kit oscuro. Cada nota necesita además `headline` (titular corto), `photo` y `photoPos`, y `stat` + `statLabel` para el recuadro dorado (opcional); `featured` marca la que arranca. Sin logo, el medio va con sus iniciales.

## Kit granate (Matías Di Benedetto)

Carbón, arena y vino, con Bebas Neue y Barlow. Sale de [`kits/granate`](../../kits/granate/), que tiene también los demás modelos en esta paleta.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| G3 | **Nota destacada** | ✅ Aplicado en Matías Di Benedetto | [html](previews/granate-3-destacada.html) · ![](previews/granate-3-destacada.jpg) |

- **React:** [`react/PressDestacadaGranate.jsx`](react/PressDestacadaGranate.jsx): `press`: `outlet`, `date`, `title`, `url` y, en la primera, `photo` y `summary`. Sin `logo` muestra las iniciales del medio. Necesita los archivos de [`_comun/granate`](../_comun/granate/).
