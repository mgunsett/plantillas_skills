# Plantillas Sportfolio

Modelos de diseño reutilizables para landings de jugadores de fútbol, sacados del sitio de **Ezequiel "Keki" Piovi** ([kekipiovi.com](https://kekipiovi.com)).

Después se sumó el **kit neón**, con 4 opciones por sección diseñadas para **Héctor Fertoli** y convertidas en plantillas: los datos del jugador van en un solo archivo y las previews se regeneran para cualquier otro.

Cada sección de la landing tiene varios modelos:

- **Aplicado:** está implementado en React dentro de [`starter/`](starter/) y se puede usar tal cual.
- **Alternativa:** es una preview HTML que se descartó en Keki pero sirve para otro jugador. Si se elige, se porta a React con los mismos patrones del aplicado.
- **Kit neón (N1 a N4):** previews HTML generadas desde [`kits/neon/`](kits/neon/). Las que se eligieron en Fertoli tienen además su componente React en `modelos/<sección>/react/`.

La skill [`skill/sportfolio-landing`](skill/sportfolio-landing/SKILL.md) le enseña a Claude a usar este repo. Ofrece 3 opciones por sección, arma la landing desde el starter y adapta datos, colores y SEO al jugador nuevo.

## Qué hay

```
plantillas_skills/
├── CATALOGO.md            ← índice de todos los modelos, sección por sección
├── starter/               ← proyecto Vite + React listo para clonar (todas las secciones aplicadas)
├── kits/
│   ├── neon/              ← 32 diseños (4 por sección) + player.js con los datos del jugador + comparador
│   └── claro/             ← 5 navbar + 6 hero (Luis Ramos), paleta clara + comparador
├── modelos/
│   ├── 00-navbar/         ← README + previews/ (5 claro) + react/
│   ├── 01-hero/           ← README + capturas + previews/ (4 neón + 6 claro) + react/
│   ├── 02-final/          ← sección "camino a la final" de una copa (Libertadores en Keki)
│   ├── 03-estadisticas/   ← README + capturas + previews/ (4 clásicas + 4 neón) + react/
│   ├── 04-videos/         ← 5 clásicas + 4 neón
│   ├── 05-galeria/        ← 3 clásicas + 4 neón
│   ├── 06-prensa/         ← 5 clásicas + 4 neón
│   ├── 07-contacto/       ← 4 clásicas + 4 neón
│   ├── 08-footer/         ← 3 clásicas + 4 neón
│   ├── 09-clubes/         ← trayectoria como sección propia (4 neón)
│   ├── 10-landing-preview/ ← sección para vender una landing (portfolio): 5 modelos React
│   ├── 11-destacados/     ← casos de jugadores en un portfolio: 4 modelos React
│   ├── 12-partners/       ← alianza con una agencia en un portfolio: 2 modelos React
│   ├── 13-desarrollo/     ← el proceso de trabajo en un portfolio: 2 modelos React
│   ├── 14-mas-proyectos/  ← catálogo de casos en un portfolio: 2 modelos React
│   ├── 15-planes/         ← alcances de un servicio en un portfolio: 2 modelos React
│   ├── 16-contacto-portfolio/ ← cierre de contacto en un portfolio: 2 modelos React
│   ├── 17-footer-portfolio/   ← footer de un portfolio: 3 modelos React
│   ├── 18-hero-portfolio/     ← hero de la home de un portfolio: 3 modelos React (original, A, B)
│   ├── 19-perfil-portfolio/   ← perfil profesional de un portfolio: 5 modelos React (original, A, B, C, E)
│   ├── 20-habilidades-portfolio/ ← stack de un portfolio: 5 modelos React (original, A, B, C, E)
│   ├── 21-proyectos-portfolio/ ← proyectos de un portfolio: 3 modelos React (original, A, C)
│   ├── 22-contacto-portfolio-home/ ← contacto de la home de un portfolio: 3 modelos React (original, A, C)
│   └── 23-navbar-portfolio/   ← navbar compartida por dos páginas: 3 modelos React (original, A, B)
├── herramientas/
│   ├── favicon/favicon.py ← genera favicon.svg/.ico/PNGs con el logo del navbar
│   ├── og/                ← plantilla de imagen para redes (og.html → og-image.jpg)
│   ├── previews/          ← empaquetar.mjs: arma las previews autocontenidas de un kit
│   └── capturas/capt.mjs  ← captura cada sección en desktop y mobile
└── skill/sportfolio-landing/SKILL.md
```

## Ver los modelos

- **Previews:** cada `modelos/*/previews/*.html` es un archivo autocontenido (fotos y estilos adentro) que se abre con doble clic. Al lado hay un `.jpg` con la miniatura.
- **Capturas:** `modelos/*/capturas/` muestra cómo quedó el modelo aplicado en el sitio real, en desktop y mobile.
- **Comparador del kit neón:** `kits/neon/index.html` muestra las 32 opciones, sección por sección, en desktop y mobile a la vez.

## Arrancar una landing nueva

1. Copiá `starter/` a un repo nuevo y corré `npm install`.
2. Reemplazá los datos en `src/data/`:
   - `playerData.js`: perfil, estadísticas, clubes, videos, galería, prensa, redes y contacto.
   - `finalData.js`: solo si el jugador tiene una final o un torneo para destacar. Si no, sacá la sección de `App.jsx` y del navbar.
   - `matchData.js`: próximos partidos por defecto. Con Firebase configurado, se cargan desde `/admin`.
3. Reemplazá las imágenes de `assets/`. Hoy son placeholders grises con el nombre y el tamaño esperado. La lista completa está en [`starter/README.md`](starter/README.md).
4. Ajustá los colores del club en `src/theme.js`.
5. Hacé el SEO: textos de `index.html`, `public/sitemap.xml`, `robots.txt` y `site.webmanifest`. Generá el favicon y la imagen para redes con `herramientas/`.
6. Corré `npm run build` y publicá en Netlify; `netlify.toml` ya está configurado.

Las instrucciones detalladas de cada sección están en el README de su carpeta dentro de `modelos/`.

## Stack

| Uso | Herramienta |
|---|---|
| Interfaz | React 18, Vite 5, Chakra UI 2 |
| Animación | Framer Motion 11, GSAP + ScrollTrigger |
| Scroll suave | Lenis |
| Rutas | React Router 7 |
| Panel `/admin` (opcional) | Firebase |
| Deploy | Netlify |
