# Catálogo de modelos

✅ = aplicado en el starter (React). Las demás opciones son previews HTML para portar si se eligen.

Hay dos estilos:

- **Clásico (Keki / Ivan Colman):** opciones numeradas 1, 2, 3… Paleta del club sobre fondo oscuro cálido, Bebas Neue y Barlow.
- **Kit oscuro (Guido Mainero):** el estilo clásico armado como kit (`kits/oscuro/`, datos en `player.js`): fondo oscuro, acento marrón y dorado de Platense, Bebas Neue y Barlow. Tiene navbars, heros, MatchBox y Final (camino a la final).
- **Kit granate (Matías Di Benedetto):** opciones G1, G2… El kit oscuro en carbón, arena y vino ([`kits/granate`](kits/granate/)), con 14 navbars y 12 footers. ⚛ marca lo aplicado, con el componente React en `modelos/<sección>/react/`.
- **Kit claro (Luis Ramos):** opciones C1, C2… Fondo blanco azulado, acento azul del club y rojo, tipografía Nippo. Datos en [`kits/claro/player.js`](kits/claro/). Cubre todas las secciones; ⚛ marca lo aplicado en Luis Ramos, con el componente React en `modelos/<sección>/react/`.
- **Kit azul (Ronaldo Martínez):** opciones A1, A2… Fondo azul casi negro, azul Vélez y dorado, tipografía Nippo. Es el kit neón recoloreado más 9 modelos nuevos ([`kits/azul`](kits/azul/)); ⚛ marca lo aplicado en Ronaldo, con el componente en `modelos/<sección>/react/*Azul.jsx`.
- **Kit neón (Héctor Fertoli):** opciones N1 a N4 en cada sección. Fondo casi negro, acento lima y magenta, tipografía Nippo. Los datos del jugador están en un solo archivo ([`kits/neon/player.js`](kits/neon/)), así que se regeneran para otro jugador con `herramientas/previews/empaquetar.mjs`. Las opciones con ⚛ tienen el componente React en `modelos/<sección>/react/`.

| Sección | Clásico | Kit neón | Kit claro | Kit azul | Carpeta |
|---|---|---|---|---|---|
| **Navbar** | (dentro del starter) · Kit granate: ⚛ G10 Cajón con partido · G11 Burbuja · G12 Clásica · G13 Desplegable · G14 Editor · G15 Editorial | — | C1 Cápsula con dorsal · C2 Escudo al centro · C3 Riel lateral · C4 Zócalo de partido · ⚛ C5 Índice a pantalla completa · ⚛ C6 Cajón con partido (JP Ruiz Gomez) · C7 Botón flotante | ⚛ C5 Índice (en azul) | [00-navbar](modelos/00-navbar/) |
| **Hero** | ✅ Recorte + apellido gigante + scroll animado + MatchBox | N1 Dorsal gigante · N2 Split editorial · N3 Marquesina · ⚛ N4 Transmisión TV | C1 Split editorial · C2 Marquesina · C3 Transmisión TV · C4 Franjas del club · C5 Portada de revista · ⚛ C6 Split con ficha | ⚛ A5 Split con ficha oscuro | [01-hero](modelos/01-hero/) |
| **MatchBox** (dentro del hero) | ✅ Pestaña lateral "Partidos" · Kit oscuro: O1 Zócalo · O2 Cuenta regresiva · O3 Dos entradas · O4 Píldora · O5 Tarjeta doble · ⚛ O6 Tarjeta en filas (Guido Mainero) · Kit granate: ⚛ G4 Píldora | ⚛ M1 Marcador de TV · ⚛ M2 Tarjeta con pestañas · ⚛ M3 Dos tickets (Polaco Fydriszewski) | — | — | [01-hero](modelos/01-hero/#matchbox-último-resultado-y-próximo-partido-diseñado-para-polaco-fydriszewski) |
| **Final / torneo** | ✅ "La Quinta": número gigante, cuenta regresiva (con estado "En juego": reloj en cero), estrellas, camino a la final, galería · Kit oscuro: O1 Rumbo (base Keki) · ⚛ O2 Entradas (Guido Mainero) · O3 Cuadro · O4 Ronda por ronda | — | — | — | [02-final](modelos/02-final/) |
| **Estadísticas** | ✅ 1 Ficha de scouting · 2 Marcador · 3 Palmarés · 4 Anillos y tarjetas · Kit granate: ⚛ G1 Marcador | N1 Marcador · N2 Ficha de scouting · ⚛ N3 Radar central · N4 Dossier | ⚛ C1 Marcador · C2 Ficha de scouting · C3 Radar central · C4 Dossier · C5 Odómetro | ⚛ A4 Dossier con anillo | [03-estadisticas](modelos/03-estadisticas/) |
| **Videos** | 1 Programa · 2 Stories · 3 Temporadas · 4a Cards en foco · 4b Cards + riel de Instagram · ✅⚛ 6 Compacto + riel · 7 Programa con ficha · 8 Pantalla de estadio · 9 Split · Kit granate: ⚛ G4 Paneles | N1 Programa · N2 Stories · ⚛ N3 Temporadas · N4 Paneles | C1 Programa · C2 Stories · C3 Temporadas · C4 Paneles · C5 Mazo de reels · ⚛ C6 Compacto + Temporadas · C7 Diagonal con ficha · C8 Pantalla de estadio | ⚛ A5 Destacado + reels | [04-videos](modelos/04-videos/) |
| **Galería** | ✅ 1 Pestañas y mosaico · 2 Álbumes · 3 Carriles · Kit granate: ⚛ G1 Mosaico con pestañas | ⚛ N1 Mosaico con pestañas · N2 Carriles · N3 Álbum editorial · N4 Hoja de contactos | C1 Mosaico con pestañas · ⚛ C2 Carriles · C3 Álbum editorial · C4 Hoja de contactos · C5 Mesa de fotos · ⚛ C6 Columnas en movimiento (JP Ruiz Gomez) | A5 Revelado · A6 Capítulos · A7 Mesa de fotos · A8 Columnas en movimiento | [05-galeria](modelos/05-galeria/) |
| **Prensa** | ✅ 1 Titulares · 2 Recortes · 3 Destacada · 4 Zócalo · 5 Pase a pase · Kit granate: ⚛ G3 Nota destacada | N1 Titulares · N2 Recortes · ⚛ N3 Nota destacada · N4 Lo publicaron | C1 Titulares · C2 Recortes · ⚛ C3 Nota destacada · C4 Lo publicaron | A5 Cronología · ⚛ A6 En portada | [06-prensa](modelos/06-prensa/) |
| **Contacto** | 1 Directorio · 2 Cierre con foto · 3 ¿Para qué escribís? · ✅ 4 Tarjetas mejoradas · Kit granate: ⚛ G1 Directorio | N1 Directorio · N2 Cierre con foto · N3 ¿Para qué escribís? · ⚛ N4 Tarjetas grandes | ⚛ C1 Directorio (JP Ruiz Gomez) · C2 Cierre con foto · C3 ¿Para qué escribís? · ⚛ C4 Tarjetas grandes · C5 Credencial · C6 Marquesina | ⚛ A1 Directorio · A5 Credencial · A6 Marquesina | [07-contacto](modelos/07-contacto/) |
| **Footer** | ✅ 1 Pulido · 2 Con navegación · 3 Firma · Kit granate: G5 Dorsal · G6 Fixture · ⚛ G7 Clásico · G8 Fila de links · G9 Firma en contorno · G10 Túnel · G11 Colofón · G12 Línea de fondo | N1 Pulido · N2 Con navegación · ⚛ N3 Firma · N4 Escudos | C1 Pulido · C2 Con navegación · ⚛ C3 Firma (Luis Ramos, JP Ruiz Gomez) · C4 Escudos · C5 Dorsal · C6 Fixture | ⚛ A3 Firma · A5 Dorsal · A6 Fixture | [08-footer](modelos/08-footer/) |
| **Clubes** | (dentro de Estadísticas) · Kit granate: ⚛ G2 Grilla de escudos | N1 Línea de tiempo · ⚛ N2 Grilla de escudos · N3 Planilla · N4 Árbol de pases | C1 Línea de tiempo · ⚛ C2 Grilla de escudos · C3 Planilla · C4 Escalera · C5 Pasaporte · C6 Carrera en el tiempo · ⚛ C7 Fichas en riel (JP Ruiz Gomez) | ⚛ A2 Grilla de escudos · A5 Carrera en el tiempo · A6 Vitrina · A7 Fichas en riel | [09-clubes](modelos/09-clubes/) |
| **Landing preview** (vender una landing, no va en la del jugador) | — | — | — | A Recorrido · B En vivo · C Anatomía · D Despiece · ✅ E Vitrina (Portfolio, con la landing de Ronaldo Martínez) | [10-landing-preview](modelos/10-landing-preview/) |
| **Destacados** (casos de jugadores en un portfolio) | — | — | — | A Cartas · B Pizarra · C Pasillo · D Abanico · E Taquillas · celulares: F Galería · G Encendido · ✅ E Vitrina (Portfolio) | [11-destacados](modelos/11-destacados/) |
| **Partners** (alianza con una agencia en un portfolio) | — | — | — | A Cartel LED · B Alianza (scroll) · ✅ C Credencial (Portfolio) | [12-partners](modelos/12-partners/) |
| **Desarrollo** (el proceso de trabajo en un portfolio) | — | — | — | ✅ A En obra (Portfolio, con scroll) · B Charla · C Jugada | [13-desarrollo](modelos/13-desarrollo/) |
| **Más proyectos** (catálogo de casos en un portfolio) | — | — | — | A Planilla · ✅ B Mural (Portfolio, con scroll) · C Álbum | [14-mas-proyectos](modelos/14-mas-proyectos/) |
| **Planes** (alcances de un servicio en un portfolio) | — | — | — | A Tabla · B Escalera (scroll) · ✅ C Mostrador (Portfolio, con avatar) | [15-planes](modelos/15-planes/) |
| **Contacto de portfolio** (cierre de la página de un servicio) | — | — | — | A Borrador (scroll) · ✅ B Fichaje (Portfolio) · C Mano a mano (avatar) | [16-contacto-portfolio](modelos/16-contacto-portfolio/) |
| **Footer de portfolio** (cierre de la página de un servicio) | — | — | — | A Túnel (scroll + avatar) · B Colofón · C Línea de fondo (el Portfolio mantuvo su footer original) | [17-footer-portfolio](modelos/17-footer-portfolio/) |
| **Hero de portfolio** (home personal) | — | — | — | Original · A Portada (editorial) · B Live code · ✅ C Scroll (Portfolio) | [18-hero-portfolio](modelos/18-hero-portfolio/) |
| **Perfil de portfolio** (home personal) | — | — | — | Original · A Manifiesto · B Ficha (bento) · C Recorrido · E Pizarra · ✅ D Terminal (Portfolio) | [19-perfil-portfolio](modelos/19-perfil-portfolio/) |
| **Habilidades de portfolio** (home personal) | — | — | — | Original · A Bento · B Carril · C Índice · E Órbita · ✅ D Import (Portfolio) | [20-habilidades-portfolio](modelos/20-habilidades-portfolio/) |
| **Proyectos de portfolio** (home personal) | — | — | — | Original · A Deploy · C Mazo · ✅ B Índice (Portfolio) | [21-proyectos-portfolio](modelos/21-proyectos-portfolio/) |
| **Contacto de portfolio** (home personal) | — | — | — | Original · A Request · C Brief · ✅ B Cierre (Portfolio) | [22-contacto-portfolio-home](modelos/22-contacto-portfolio-home/) |
| **Navbar de portfolio** (compartida por dos páginas) | — | — | — | Original · A Editor · B Índice · ✅ C Isla (Portfolio) | [23-navbar-portfolio](modelos/23-navbar-portfolio/) |

## Cuándo conviene cada uno

| Si el jugador… | Probá |
|---|---|
| tiene datos de scouting y una carrera larga | Estadísticas 1 (Ficha) |
| se destaca por un número de la temporada | Estadísticas 2 (Marcador) |
| tiene muchos títulos o distinciones | Estadísticas 3 (Palmarés) |
| tiene carrera larga y pocos títulos | Estadísticas 4 (Anillos y tarjetas) o Marcador + tarjetas de clubes |
| tiene pocos videos largos | Videos 1 (Programa) |
| sube reels seguido | Videos 4b (riel) o 2 (Stories) |
| tiene un compacto en YouTube y además reels | Videos 6 (Compacto + riel), 8 (Pantalla de estadio) o 9 (Split) |
| tiene videos de varios clubes | Videos 3 (Temporadas) |
| tiene muchas fotos por categoría | Galería 2 (Álbumes) |
| tiene pocas fotos | Galería 3 (Carriles) |
| tiene 3 o 4 notas de prensa | Prensa 2 (Recortes) |
| tiene una nota mucho más fuerte que el resto | Prensa 3 (Destacada) |
| tiene un representante distinto para cada tema | Contacto 3 (¿Para qué escribís?) |
| busca un cierre emotivo | Contacto 2 (Cierre con foto) o Footer 3 (Firma) |
| está jugando una final | Final |
| está en una final y el rival también tiene un camino para mostrar | Final O3 (Cuadro) |
| está en una final y llegó con varias series por penales o partidos épicos | Final O2 (Entradas) u O4 (Ronda por ronda) |
| tiene una buena foto de cancha en alta (mejor horizontal) | Hero N4 (Transmisión TV) |
| tiene un recorte de espaldas con el dorsal | Hero N1 (Dorsal gigante) |
| busca contactos con clubes y marcas desde el inicio | Hero N2 (Split editorial) |
| quiere mostrar la temporada con efecto al scrollear | Estadísticas C5 (Odómetro) |
| tiene una carrera con muchos clubes y países | Clubes C5 (Pasaporte) o C2 (Grilla de escudos) |
| sube reels y la visita llega desde el celular | Videos C5 (Mazo de reels) |
| quiere el próximo partido bien visible | Hero N3 (Marquesina) o N4 |
| tiene atributos parejos y se quiere una imagen fuerte | Estadísticas N3 (Radar central) |
| juega a préstamo y el pase es de otro club | Clubes N4 (Árbol de pases) o N2 (Grilla de escudos) |
| tiene muchos clubes | Clubes N2 (Grilla) o N3 (Planilla) |
| tiene pocos reels pero de distintas temporadas | Videos N3 (Temporadas) |
| quiere algo cinematográfico con 3 o 4 videos | Videos N4 (Paneles) |
| tiene fotos verticales y horizontales mezcladas | Galería N4 (Hoja de contactos) |
| juega en un club con camiseta a bastones o franjas | Hero C4 (Franjas del club) |
| tiene un retrato de estudio fuerte y busca marca personal | Hero C5 (Portada de revista) |
| ya tiene un hero fuerte y los partidos no deben taparlo | MatchBox G4 (Píldora) |
| tiene pocos reels verticales con buenas portadas | Videos G4 (Paneles) |
| tiene un recorte festejando y quiere datos y partidos a la vista | Hero C6 (Split con ficha) |
| quiere que el hero ocupe toda la pantalla, sin barra | Navbar C5 (Índice a pantalla completa) o C3 (Riel lateral) |
| quiere el próximo partido siempre visible | Navbar C4 (Zócalo de partido) |
| tiene un escudo lindo y reconocible | Navbar C2 (Escudo al centro) |
| quiere menú hamburguesa también en desktop, con el próximo partido a mano | Navbar C6 (Cajón con partido) |
| quiere el hero limpio, sin barra, y un menú cómodo para el pulgar en mobile | Navbar C7 (Botón flotante) |
| lo buscan sobre todo clubes y conviene mostrar su ficha al contactar | Contacto C5 / A5 (Credencial) |
| quiere un cierre llamativo con pocos canales | Contacto C6 / A6 (Marquesina) |
| tiene un apellido compuesto o largo para la firma | Footer C5 / A5 (Dorsal) o la Firma con `FooterFirmaPaleta.jsx` |
| quiere los partidos también al final de la página | Footer C6 / A6 (Fixture) |
| tiene notas en medios conocidos | Prensa N4 (Lo publicaron) |
| tiene representante y agencia de marketing | Contacto N4 (Tarjetas grandes) o N3 |
| tiene un apellido corto o con fuerza | Footer N3 (Firma) |
| tiene un apodo o firma con dorsal (como `ronaldo77`) | Footer A3 (Firma, con el dorsal en contorno) |
| tiene un recorte festejando y la paleta del club es oscura | Hero A5 (Split con ficha oscuro) |
| tiene una valoración o nota promedio para destacar | Estadísticas A4 (Dossier con anillo) |
| tiene un highlight largo de YouTube y algunos reels | Videos A5 (Destacado + reels) |
| tuvo préstamos que se superponen en el tiempo | Clubes A5 o C6 (Carrera en el tiempo) |
| quiere contar cada club con detalle sin hacer larga la sección | Clubes A6 (Vitrina) |
| quiere los clubes como fichas prolijas que se recorren con flechas (estilo Ivan Colman) | Clubes A7 / C7 (Fichas en riel) |
| tiene fotos de formatos muy distintos | Galería A5 (Revelado) |
| tiene fotos de varias etapas (club, Selección, anteriores) | Galería A6 (Capítulos) |
| quiere una galería para jugar, con fotos que se arrastran | Galería C5 / A7 (Mesa de fotos) |
| quiere una galería con movimiento constante que llame la atención | Galería C6 / A8 (Columnas en movimiento) |
| tiene notas que cuentan una historia en orden | Prensa A5 (Cronología) |
| tiene pocas notas pero con buena foto de cada etapa | Prensa A6 (En portada) |

## Reglas de diseño comunes a todos los modelos

El kit neón cambia la paleta y la tipografía (ver [`kits/neon/README.md`](kits/neon/README.md)), pero sigue el resto de estas reglas.

- **Fondo y texto:** fondo oscuro cálido (`brand.dark`), texto crema (`brand.bone`) y gris cálido para lo secundario. Un acento del club (`brand.amber`) y un dorado (`brand.dorado`).
- **Tipografía:**
  - Títulos de sección en Bebas Neue grande, con un rótulo chico en Barlow Condensed arriba (por ejemplo, TEMPORADAS sobre ESTADÍSTICAS).
  - Barlow Condensed para datos y rótulos; Barlow para el texto corrido.
- **Animación:**
  - Una sola animación coordinada por sección, con `useScrubReveal` o GSAP.
  - Solo `transform` y `opacity`, con la curva ease-out `cubic-bezier(0.23,1,0.32,1)`.
  - Respetar `prefers-reduced-motion`.
- **Hover:** solo en dispositivos que lo tienen, con `(hover: hover) and (pointer: fine)`. En mobile, mostrar el estado final directamente.
- **Accesibilidad:**
  - `role` correcto en pestañas y radios, `aria-expanded` en los acordeones y foco visible con el acento.
  - Un único `h1` (en el hero).
  - Un `alt` descriptivo en cada foto.
- **Imágenes:** WebP con un máximo de 1800 px y calidad 80, `loading="lazy"` salvo en el hero y `objectPosition` por foto.
- **Responsive:** revisar siempre en 390, 820 y 1440 px, y con el celular en horizontal.
