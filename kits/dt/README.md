# Kit DT (director técnico)

El kit oscuro adaptado a la landing de un **entrenador**, armado para el rediseño de **Miguel Rondelli** (FBC Melgar). Fondo negro cálido, rojo del club (`--acc`), dorado (`--acc2`), Bebas Neue + Barlow.

- **Datos:** todo en `player.js`. Mantiene los nombres de campo del kit oscuro para reutilizar navbar, hero, MatchBox, clubes, galería, prensa, contacto y footer: `number` es la sigla del cargo (DT) y `season` es el récord de toda la carrera (las claves `goles`, `asis`, `pclave`, `val`, `min` son alias de victorias, empates, derrotas, puntos por partido y % de victorias). Cada club trae `rec` con su récord.
- **Campos nuevos de DT:** `philosophy` (ideas de juego con la pizarra que dibuja), `honors` (palmarés), `staff` (cuerpo técnico), `ppm`, `formation`.
- **Secciones nuevas** (diseños propios del kit, con `dt.js`):
  - **Filosofía:** 1 Pizarra con pestañas · 2 Cuaderno táctico · 3 Charla técnica (scroll) · 4 Manifiesto (acordeón).
  - **Palmarés:** 1 Vitrina · 2 Línea dorada · 3 Acta · 4 Gran logro.
  - **Gestión:** 1 Marcador (anillo de % de victorias) · 2 Puntos por club · 3 Planilla · 4 Pantalla de estadio · 5 Tablero (la sección original de la web, ordenada en tarjetas).
  - **Staff:** 1 Retratos · 2 Foto de equipo · 3 Fichas en riel · 4 Organigrama.
- **`dt.js`:** reveal al entrar en pantalla, conteo de números, íconos del palmarés y `DT.board(tipo)`, una pizarra SVG (posesion, presion, estructura, linea343) con jugadores y flechas que se animan.
- **Comparador:** `index.html`. Para publicarlo: `node herramientas/previews/empaquetar.mjs ../kits/dt ./salida`, copiar `index.html` y resolver `{{full}}`.
