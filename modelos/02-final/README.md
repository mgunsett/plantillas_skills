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

**Alternativas del diseño general:** no quedaron guardadas. Las tres opciones originales se armaron antes de que existiera este repo y no se conservaron. Si hacen falta otras, hay que diseñarlas de nuevo con este modelo como base.
