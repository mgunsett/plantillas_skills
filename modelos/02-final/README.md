# Final (torneo destacado)

Sección para cuando el jugador está en una final o una copa importante. En Keki se llamó "Rumbo a la ilusión" y contó la llegada de Estudiantes a la final de la Libertadores 2026.

## Modelo aplicado: "La Quinta"

![desktop](capturas/final-desktop.jpg)

**Archivos del starter:** `src/components/Final/FinalSection.jsx` y `shared.jsx`, `src/data/finalData.js` y `src/hooks/useCountdown.js`.

**Qué tiene**
- **Número gigante en SVG:** es `titles.length + 1`, el título que se busca. Va detrás del recorte del jugador, que se funde con una máscara radial porque los recortes suelen terminar en seco.
- **Cabecera:** nombre de la copa, título (`copy.title`), escudos local contra rival, fecha, hora y estadio.
- **Cuenta regresiva** en días, horas, minutos y segundos. `useCountdown` devuelve un estado: `upcoming`, `today` o `past`.
- **Estrellas:** una llena por cada título ganado y una punteada para la final pendiente.
- **Camino a la final:** las rondas (`path`), cada una con su resultado y una línea sobre lo que hizo el jugador (`player`).
- **Números del jugador en la copa** (`playerStats`) y una nota (`playerNote`).
- **Galería de la noche clave** (`maracana`): en desktop es una grilla y en mobile un carrusel horizontal con snap.

## Estados de la cuenta regresiva

`useCountdown` devuelve `status`:
- **`upcoming`:** falta para el inicio. La cuenta sigue corriendo también el día del partido.
- **`live`:** la cuenta llegó a cero. Dura 3,5 h desde el inicio (`LIVE_WINDOW`: 90', entretiempo, alargue y penales, con margen).
- **`past`:** terminó. Muestra "La final ya se jugó". Todavía no hay diseño para el resultado.

### En juego: "Reloj en cero" (aplicado en Keki)

![en juego](previews/en-juego-reloj-en-cero.jpg)

La cuenta queda en `0 · 00 · 00 · 00`, apagada, y encima aparece un sello rojo inclinado "En juego" con un punto que late. Debajo va la etapa del partido: `1er tiempo · min. 34' aprox.`, `Entretiempo`, `2do tiempo · min. 84' aprox.` o `Se define la final`. Mantiene el lugar y la forma de la cuenta, así que el layout no se mueve. [Preview](previews/en-juego-reloj-en-cero.html).

- **Código:** ya está en `starter/` (`FinalSection.jsx`, `shared.jsx` y `hooks/useCountdown.js`). No hay datos que cargar: se activa solo con `final.kickoff`.
- **La etapa es aproximada:** se calcula desde la hora de inicio (45' + 15' de entretiempo) y no conoce el descuento, el alargue ni los penales. Por eso lleva "aprox." y pasados 109 minutos solo dice "Se define la final".
- **Accesibilidad:** el texto para lector de pantalla es fijo ("La final se está jugando ahora"); el minuto visible va `aria-hidden` para que no se anuncie cada vez que cambia. El punto y el sello respetan `prefers-reduced-motion`.
- **Probarlo sin esperar al partido:** en Playwright, `page.clock.install({ time: new Date('…') })` simula la hora.

**Para adaptar:** todo el contenido está en `finalData.js`: `competition`, `club`, `edition`, `copy`, `final`, `titles`, `history`, `path`, `playerStats`, `playerNote` y la galería. Si el jugador no tiene una final para destacar, sacá `<FinalSection />` de `App.jsx` y su link del navbar.

**Alternativas del diseño general:** las tres opciones originales de Keki no se conservaron. Las del kit oscuro, abajo, son las alternativas guardadas.

## Kit oscuro: 4 opciones (diseñadas para Guido Mainero, final Copa Argentina 2026)

Están en `kits/oscuro/final-<n>-<nombre>.html` y toman todo de `P.final` en `kits/oscuro/player.js` (copa, fecha `iso`, estadio, rival, `path` con las rondas, `rivalPath` con el camino del rival y `photos`). Los números de la campaña (series, goles, penales) se calculan solos con `fin.js`. Las previews autocontenidas están en `previews/oscuro-<n>-<nombre>.html`.

| # | Nombre | Qué tiene | Preview |
|---|---|---|---|
| O1 | Rumbo (base Keki) | El modelo aplicado pasado al kit: cabecera con escudos, fecha y cuenta regresiva, recorte delante del dorsal gigante en contorno, camino en columnas, números de la copa y galería. | [oscuro-1-rumbo](previews/oscuro-1-rumbo.html) |
| ⚛ O2 | Entradas (aplicado en Guido Mainero) | Foto del festejo a todo el ancho con CLUB VS RIVAL y la cuenta en una tarjeta de vidrio. El camino es una fila de entradas usadas con el sello SUPERADA y la entrada de la final en crema. Mobile: entradas horizontales. | [oscuro-2-entradas](previews/oscuro-2-entradas.html) |
| O3 | Cuadro | Dos caminos que se juntan en la final: el propio en dorado y el del rival en gris, con paradas que crecen hacia el centro y la tarjeta de la final con la cuenta. Mobile: camino en columna y el del rival resumido. | [oscuro-3-cuadro](previews/oscuro-3-cuadro.html) |
| O4 | Ronda por ronda | Sección fija mientras se scrollea: cada tramo es una ronda (ronda en contorno, rival, resultado, foto) con un riel de avance; el último es la final. Con movimiento reducido se ve como lista. | [oscuro-4-ronda](previews/oscuro-4-ronda.html) |

**Estados En juego para Entradas** (cuando la cuenta llega a cero; previews simuladas a los 35 minutos con `FIN.simulate`):

| # | Nombre | Qué tiene | Preview |
|---|---|---|---|
| ⚛ O5 | Reloj en cero (aplicado en Guido Mainero) | La cuenta queda en cero y apagada, con un sello rojo EN JUEGO y la etapa aproximada debajo. La entrada de la final dice "En juego ahora". | [oscuro-5-reloj-cero](previews/oscuro-5-reloj-cero.html) |
| O6 | En vivo | La tarjeta se vuelve un marcador de TV: píldora EN VIVO, escudos y siglas, el minuto grande y una barra del partido de 0' a 90'. Las entradas usadas se apagan. | [oscuro-6-en-vivo](previews/oscuro-6-en-vivo.html) |

**React de O2 (Entradas):** [`react/FinalEntradas/`](react/FinalEntradas/) (`FinalSection`, `FinalCountdown`, `Ticket` y `Crest`, todo con componentes y props de Chakra). Usa `src/data/finalData.js` (`club`, `competition`, `kicker`, `title`, `claim`, `final` con `kickoff`, `date`, `dateShort`, `time`, `venue`, `city` y `rival`, `photo` con `src`, `alt`, `pos` y `posMobile`, y `path` con `round`, `roundLong`, `date`, `rival`, `code`, `crest`, `gf`, `ga`, `pen`, `venue`, `note` y `player`), `playerData.logoCurrentClub` y `hooks/useCountdown.js` del starter. Colores: `brand.brown` como acento y `brand.amber` como dorado. En Guido va justo debajo del hero, como la sección que tapa al hero fijo (`mt -100vh`, `zIndex 21`), con Stats a continuación, y el link Final en el navbar.

**Para adaptar:** cargar `final` en `player.js`. `player` en cada ronda es lo que hizo el jugador; si está vacío se muestra `note`. No inventar aportes que no estén verificados. Los rivales sin escudo (`l` vacío) muestran la sigla en un círculo.

**Al portar a React:** los datos van a `finalData.js` (mismos nombres que `P.final`) y la cuenta usa `useCountdown` del starter, que ya tiene los estados `upcoming`, `live` y `past`. O4 necesita `html,body{overflow-x:clip}` (con `hidden` el `position: sticky` no funciona).
