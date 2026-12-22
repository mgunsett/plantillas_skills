# Galería

| # | Modelo | Estado | Preview |
|---|---|---|---|
| 1 | **Pestañas y mosaico** | ✅ Aplicado en Keki | [html](previews/opcion-1-pestanas.html) · ![](previews/opcion-1-pestanas.jpg) |
| 2 | Álbumes | Alternativa | [html](previews/opcion-2-albumes.html) · ![](previews/opcion-2-albumes.jpg) |
| 3 | Carriles | Alternativa (aplicado en Ivan Colman) | [html](previews/opcion-3-carriles.html) · ![](previews/opcion-3-carriles.jpg) |

Las fotos se dividen por categoría (en Keki: Estudiantes, Entrenamiento y Clubes) en `playerData.galleries`.

## 1. Pestañas y mosaico (aplicado)

**Archivo:** `src/components/Gallery/GallerySection.jsx`.

- **Pestañas:** una por categoría, marcadas con una línea debajo, accesibles con teclado (`role="tab"`).
- **Mosaico de 4 columnas en desktop y 2 en mobile:**
  - Con 5 fotos o más, la primera ocupa 2×2.
  - Cada 5 fotos hay una ancha (posiciones 3, 8, 13…).
- **"Ver más":** se ven las primeras 4 fotos (`VISIBLE = 4`). El resto queda colapsado detrás de "Ver más fotos +N" y se cierra con "Ver menos".
- **Grilla sin huecos:** `shapesFor()` ensancha las últimas celdas para que el total sea múltiplo de 4, así cada grilla cierra pareja en las dos columnas de mobile y en las cuatro de desktop. Con 5 fotos o más hay dos grillas, las primeras 4 y el resto, y se ajusta solo la segunda.
- **Encuadre por foto:** el campo `pos` es el `objectPosition`. Por ejemplo, `'center 20%'` para un retrato vertical que en una celda ancha cortaría la cara.
- **Visor:** un lightbox con flechas, sobre un Modal de Chakra.

**Al cargar fotos:**
- Convertir a WebP con un máximo de 1800 px y calidad 80.
- Poner primero las mejores, porque las 4 iniciales son las que se ven sin tocar nada.
- Revisar en una captura que ninguna cara quede cortada.

## Alternativas

- **2. Álbumes:** arriba, una portada por categoría con fotos apiladas y la cantidad. Debajo, un visor con la foto grande y la grilla de miniaturas al costado. Es el modelo para muchas fotos por categoría.
- **3. Carriles:** una fila horizontal por categoría, con el título en contorno y flechas. Se ven todas las categorías a la vez sin pestañas. Funciona bien con pocas fotos por categoría.
  - Implementado en Ivan Colman (`GallerySection.jsx`). Cada foto lleva `shape` (`tall` | `square` | `wide`) en `playerData.galleries`: el ancho de la celda sale de esa forma y del alto del carril (240/280/340 px), así no hay saltos al cargar. En celular se ocultan las flechas y el carril se desliza.
  - Contorno de los títulos: usar `WebkitTextStrokeWidth` y `WebkitTextStrokeColor` por separado. El atajo `WebkitTextStroke` responsive pisa el color y el texto desaparece.

## Kit neón (diseñado para Héctor Fertoli)

Cuatro opciones más, en paleta oscura con acento lima y magenta y tipografía Nippo. Salen de [`kits/neon`](../../kits/neon/): los datos del jugador están en `player.js`, así que se pueden regenerar con otro jugador (ver el [README del kit](../../kits/neon/README.md)).

| # | Modelo | Estado | Preview |
|---|---|---|---|
| N1 | **Mosaico con pestañas** | ✅ Aplicado en Héctor Fertoli | [html](previews/neon-1-mosaico.html) · ![](previews/neon-1-mosaico.jpg) |
| N2 | Carriles | Alternativa | [html](previews/neon-2-carriles.html) · ![](previews/neon-2-carriles.jpg) |
| N3 | Álbum editorial | Alternativa | [html](previews/neon-3-album.html) · ![](previews/neon-3-album.jpg) |
| N4 | Hoja de contactos | Alternativa | [html](previews/neon-4-hoja.html) · ![](previews/neon-4-hoja.jpg) |

- **N1. Mosaico con pestañas (aplicado en Fertoli):** grilla de 4 columnas con una foto grande (2×2) cada cinco, pestañas Todas / club actual / Clubes anteriores, "Ver más fotos" que cierra sin huecos y visor a pantalla completa. Muestra 10 en desktop y 5 en mobile.
  - **React:** [`react/GalleryMosaicoNeon.jsx`](react/GalleryMosaicoNeon.jsx). Usa `playerData.gallery` (una sola lista) con `{ src, cat: 'u' | 'c', alt }`; la pestaña del club actual toma el nombre de `currentClub`.
- **N2. Carriles:** dos filas de fotos que corren solas en sentidos opuestos. Se frenan con el mouse y cualquier foto se abre grande. Versión neón de la opción 3.
- **N3. Álbum editorial:** una foto destacada con su número y cuatro al costado; "Siguientes" pasa de a cinco y "Ver las N fotos" abre el visor.
- **N4. Hoja de contactos:** visor grande con la foto completa (sin recortes, con la misma foto desenfocada de fondo) y una tira de película numerada en blanco y negro; la elegida se enciende a color. Sirve cuando hay fotos verticales y horizontales mezcladas.

Las descripciones de las fotos van solo como texto alternativo: el usuario pidió que no se vean en pantalla.

## Kit claro (diseñado para Luis Ramos)

Opciones en paleta clara (blanco azulado, azul del club y rojo) con tipografía Nippo, desde [`kits/claro`](../../kits/claro/). Los datos salen de `kits/claro/player.js`.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| C1 | Mosaico con pestañas | Alternativa | [html](previews/claro-1-mosaico.html) · ![](previews/claro-1-mosaico.jpg) |
| C2 | **Carriles** | ✅ Aplicado en Luis Ramos | [html](previews/claro-2-carriles.html) · ![](previews/claro-2-carriles.jpg) |
| C3 | Álbum editorial | Alternativa | [html](previews/claro-3-album.html) · ![](previews/claro-3-album.jpg) |
| C4 | Hoja de contactos | Alternativa | [html](previews/claro-4-hoja.html) · ![](previews/claro-4-hoja.jpg) |
| C5 | Mesa de fotos | Alternativa (diseñado para JP Ruiz Gomez) | [html](previews/claro-5-mesa.html) · ![](previews/claro-5-mesa.jpg) |
| C6 | **Columnas en movimiento** | ✅ Aplicado en JP Ruiz Gomez | [html](previews/claro-6-columnas.html) · ![](previews/claro-6-columnas.jpg) |

- **C1. Mosaico con pestañas:** Grilla con una foto grande cada cinco, filtros por Alianza, Selección y clubes anteriores, "Ver más fotos" sin huecos y visor a pantalla completa.
- **C2. Carriles (aplicado en Luis Ramos):** Dos filas de fotos que corren solas en sentidos opuestos. Se frenan con el mouse y cualquier foto se abre grande.
  - **React:** [`react/GalleryCarriles.jsx`](react/GalleryCarriles.jsx).
- **C3. Álbum editorial:** Una foto destacada y cuatro al costado; "Siguientes" pasa de a cinco y "Ver todas" abre el visor.
- **C4. Hoja de contactos:** Visor grande con la foto completa y una tira numerada en blanco y negro para elegir.

En React, cada foto lleva `group` ('u' club actual, 's' selección, 'c' clubes anteriores) para el contador del pie.

## Kit azul (diseñado para Ronaldo Martínez)

Opciones en paleta oscura azul (fondo `#050B14`, azul Vélez `#4D93D6` y dorado `#D4A84B`) con tipografía Nippo, desde [`kits/azul`](../../kits/azul/). Los datos salen de `kits/azul/player.js`. En React se portaron con Bebas Neue, Barlow Condensed y Barlow, como el resto del starter.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| A5 | Revelado | Alternativa | [html](previews/azul-5-revelado.html) · ![](previews/azul-5-revelado.jpg) |
| A6 | Capítulos | Alternativa | [html](previews/azul-6-capitulos.html) · ![](previews/azul-6-capitulos.jpg) |
| A7 | Mesa de fotos | Alternativa (diseñado para JP Ruiz Gomez) | [html](previews/azul-7-mesa.html) · ![](previews/azul-7-mesa.jpg) |
| A8 | Columnas en movimiento | Alternativa (en claro, C6, aplicado en JP Ruiz Gomez) | [html](previews/azul-8-columnas.html) · ![](previews/azul-8-columnas.jpg) |

- **A5. Revelado:** mosaico en columnas que respeta la forma de cada foto; las fotos se revelan de abajo hacia arriba al entrar en pantalla, los filtros tienen una pestaña que se desliza (recortada con `clip-path`) y cada foto se abre creciendo desde su lugar en la grilla (FLIP, en `kits/azul/flip-lb.js`). En el celular, la foto abierta se cierra arrastrándola hacia abajo.
- **A6. Capítulos:** la galería contada en etapas (club actual, Selección y clubes anteriores): índice fijo que sigue el scroll, una foto de apertura por capítulo y un carril deslizable con el resto. Al pasar el mouse por el carril, las demás fotos bajan un poco. Ojo: el sticky necesita `overflow-x: clip` (no `hidden`) en `html` y `body`.

## Kit oscuro (diseñado para Guido Mainero)

Versiones del kit neón pasadas a la paleta oscura (marrón y dorado). Fuentes en `kits/oscuro/galeria-*.html`.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| O1 | **Mosaico con pestañas** | ✅ Aplicado en Guido Mainero (React en [`react/GalleryMosaicoOscuro.jsx`](react/GalleryMosaicoOscuro.jsx), una pestaña por torneo con `useTournamentGallery`) | [html](previews/oscuro-1-mosaico.html) · ![](previews/oscuro-1-mosaico.jpg) |
| O2 | Carriles | Alternativa | [html](previews/oscuro-2-carriles.html) · ![](previews/oscuro-2-carriles.jpg) |
| O3 | Álbum editorial | Alternativa | [html](previews/oscuro-3-album.html) · ![](previews/oscuro-3-album.jpg) |
| O4 | Hoja de contactos | Alternativa | [html](previews/oscuro-4-hoja.html) · ![](previews/oscuro-4-hoja.jpg) |


## Modelos nuevos (JP Ruiz Gomez)

- **Mesa de fotos (C5 / A7):** las fotos como copias impresas tiradas sobre una mesa, giradas y con número y categoría al pie. Se arrastran (la que tocás pasa adelante), un toque abre el visor (`lb.js`) y "Ordenar" las vuelve a acomodar. Los filtros sacan de la mesa las que no van. En mobile, riel de copias con scroll-snap. Archivos: `kits/claro/galeria-5-mesa.html`, `kits/azul/galeria-7-mesa.html`.
- **Columnas en movimiento (C6 / A8, aplicado en JP Ruiz Gomez):** muro de 4 columnas (2 en mobile) que suben y bajan solas con CSS `animation` (cada una a su velocidad, las pares al revés), con máscara que funde arriba y abajo. Título, contador y filtros al costado. Se frena con hover, al tocar en mobile o con el botón "Pausar el muro"; con `prefers-reduced-motion` queda quieto y se recorre con scroll. Las fotos se repiten para que el giro no tenga cortes (las copias con `aria-hidden` y `tabIndex=-1`). Archivos: `kits/claro/galeria-6-columnas.html`, `kits/azul/galeria-8-columnas.html`.
  - **React:** [`react/GalleryColumnas.jsx`](react/GalleryColumnas.jsx). Usa `playerData.gallery` (`src`, `alt`, `category`) y el `Lightbox` exportado de `GallerySection.jsx` del starter. Colores del tema: `brand.dorado` (filtro activo, pausa), `brand.amber` (título y contador), `brand.gray`, `brand.amberLight` y `brand.brown`. Tipografía Nippo.

## Kit granate (Matías Di Benedetto)

Carbón, arena y vino, con Bebas Neue y Barlow. Sale de [`kits/granate`](../../kits/granate/), que tiene también los demás modelos en esta paleta.

| # | Modelo | Estado | Preview |
|---|---|---|---|
| G1 | **Mosaico con pestañas** | ✅ Aplicado en Matías Di Benedetto | [html](previews/granate-1-mosaico.html) · ![](previews/granate-1-mosaico.jpg) |

- **React:** [`react/GalleryMosaicoGranate.jsx`](react/GalleryMosaicoGranate.jsx): `gallery` (`src`, `alt`, `category`, `pos` opcional) y `galleryTabs` (`key`, `label`). Necesita los archivos de [`_comun/granate`](../_comun/granate/).
