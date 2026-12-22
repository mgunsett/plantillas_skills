# Archivos comunes de los componentes nuevos (JP Ruiz Gomez)

Los componentes React de Navbar Cajón, Hero Portada, Clubes Fichas, Videos Mazo, Galería Columnas y Contacto Directorio están escritos solo con props de Chakra UI (`Box`, `Flex`, `Grid`, `Text`, `Heading`, `Image`, `Link`, `IconButton`), sin HTML plano ni clases CSS. Para usarlos en otra landing:

1. Copiá [`ui.js`](ui.js) a `src/utils/ui.js` (`FONT`, `EASE`, `c('token')` para colores del tema y `fine({...})` para estilos que solo corren con mouse). Si el componente usa partidos, copiá también `modelos/00-navbar/react/matches.js` a `src/utils/matches.js`.
2. En `theme.js` agregá los cortes que usan las props responsivas:
   `breakpoints: { base: '0em', xs: '23.76em', sm: '30em', mob: '37.51em', md: '48em', tab: '51.26em', lg: '62em', xl: '80em', '2xl': '96em' }`
   (`tab` = más de 820 px: desktop; por debajo, layout de celular).
3. Los colores salen de `brand.*`, así que siguen a `PALETTE` de `theme.js` (la Firma pide `export const PALETTE`).

## Kit granate (`_comun/granate/`)

Los componentes `*Granate.jsx`, `MatchPill.jsx`, `VideosPaneles.jsx` y `FooterClasico.jsx` comparten estos archivos:

- `ui.js` y `matches.js` van en `src/utils/`; `useReveal.js` y `useOverlay.js`, en `src/hooks/`; `SectionTitle.jsx`, en `src/components/UI/`.
- En `theme.js` piden, dentro de `brand`: `base`, `deep`, `surface`, `surface2`, `line`, `wine`, `wineDeep`, `wineText` y `onAmber`, además de `amber`, `bone` y `gray`. Valores usados: `#211F1E`, `#171514`, `#2A2725`, `#3B322E`, `#FFFFFF1F`, `#8B4149`, `#74333B`, `#C27A81`, `#211F1E`.
- En `theme.js`, `fonts.title` define la tipografía de h2 y h3 (en Di Benedetto, Dela Gothic One, la del hero).
- `screen` y `frame` (en `ui.js`) hacen que cada sección ocupe el alto visible en escritorio, también con el zoom al 90 % y al 80 %.
