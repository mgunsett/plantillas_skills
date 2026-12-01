// ─────────────────────────────────────────────────────────────────────────────
// DATOS DEL JUGADOR · Kit oscuro (clásico: fondo oscuro, Bebas Neue + Barlow)
// Es el único archivo que hay que editar para adaptar las previews a otro
// jugador (más las fotos de img/). Los textos de los HTML usan {{campo}} y las
// listas se arman desde acá. El ejemplo cargado es el de Guido Mainero.
// ─────────────────────────────────────────────────────────────────────────────
window.P = {
  // Identidad
  first: 'Guido', last: 'Mainero', full: 'Guido Mainero', initials: 'GM',
  number: '7', number2: '07',
  position: 'Extremo derecho', positionShort: 'ED', positionDetail: 'extremo por la derecha',
  nationality: 'Argentina', natCode: 'ARG', flag: 'img/bandera.webp',
  birthPlace: 'Córdoba', birthPlaceShort: 'Córdoba, ARG',
  foot: 'Derecho', age: '31', birthDate: '23/03/1995', height: '1.79', weight: '70',

  // Club actual
  club: 'Platense', clubFull: 'Club Atlético Platense', clubCountry: 'Argentina', clubCountryCode: 'ARG',
  crest: 'img/escudo-actual.webp',
  league: 'Liga Profesional · Argentina',
  loanFrom: '',

  // Textos
  statsHook: 'Goles en la temporada con la camiseta de Platense, en 40 partidos y jugando por la derecha.',
  zoneText: 'Juega de <b>extremo por la derecha</b>: encara, mete el centro y aparece en los goles importantes.',
  dossierLead: 'hoy es el 7 de',
  bio: 'Extremo cordobés surgido en Instituto. Pasó por Vélez, Defensa y Justicia, Iquique y Sarmiento. Hoy es el 7 de Platense, campeón del Apertura 2025.',
  claim: 'El 7 de los goles importantes',
  instagram: { user: 'guidomainero', h: '@guidomainero', u: 'https://www.instagram.com/guidomainero/' },
  year: '2026', seasonLabel: '2026', seasonShort: '2026',

  // Fotos (en img/)
  photos: {
    heroFront: 'img/recorte-frente.webp',  // recorte de frente (Hero 2)
    heroBall: 'img/recorte-frente.webp',   // recorte con la pelota (Hero 1)
    heroCelebrate: 'img/recorte-frente.webp', // recorte de cuerpo entero (Hero 6)
    heroBack: 'img/recorte-espalda.webp',  // recorte de espaldas con el dorsal (Hero 7)
    heroWide: 'img/hero-ancho.webp',       // foto de cancha en alta (Hero 3 y navbars)
    portrait: 'img/retrato.webp',          // retrato vertical (Hero 5 y menú del Navbar 5)
    contact: 'img/g4.webp',                // Contacto 2: foto de cierre
    press: 'img/g9.webp',                  // Prensa 3: fondo de la nota destacada
  },
  alts: {
    heroFront: 'Guido Mainero con la camiseta de Platense',
    heroWide: 'Guido Mainero festeja con los puños en alto en la Copa Argentina',
    heroBall: 'Guido Mainero con la pelota y la camiseta blanca de Platense',
    heroCelebrate: 'Guido Mainero con la camiseta blanca de Platense',
    heroBack: 'Guido Mainero de espaldas con el 7 de Platense',
    portrait: 'Retrato de Guido Mainero con la camiseta blanca de Platense',
    contact: 'Guido Mainero festeja con la tribuna de Platense',
  },

  // Partidos (los cargados hoy en el panel /admin; la fecha del último es de ejemplo). En React salen de useMatches.
  lastMatch: { home: 'SLO', away: 'PLA', homeName: 'San Lorenzo', awayName: 'Platense', hs: '0', as: '2', date: '23 NOV', note: 'Final', comp: 'Liga Profesional', venue: 'Estadio Pedro Bidegain', hc: 'img/esc_sanlorenzo.webp', ac: 'img/escudo-actual.webp' },
  nextMatch: { home: 'BOC', away: 'PLA', homeName: 'Boca Juniors', awayName: 'Platense', date: '2 DIC', time: '20:00', iso: '2026-12-02T20:00:00-03:00', venue: 'Estadio Único Madre de Ciudades', comp: 'Copa Argentina', hc: '', ac: 'img/escudo-actual.webp' },

  // Final / copa (sección "Camino a la final", diseños final-*). Si el jugador no está en una final, se saca la sección.
  // path: cada ronda con rival, sigla (c), escudo (l, vacío = sigla en un círculo), goles (gf/ga), penales ('4-3') y una línea (note).
  // img: foto de esa ronda (diseño Ronda por ronda; si falta, usa las de photos).
    // player: lo que hizo el jugador en esa ronda (se muestra solo si está cargado; no inventar).
  // rivalPath: el camino del rival, para el diseño de cuadro. Datos de Copa Argentina 2026 verificados en Canal 26, ESPN y Diario UNO.
  final: {
    comp: 'Copa Argentina', edition: '2026', kicker: 'Copa Argentina 2026', title: 'Camino a la final', headline: 'Una final histórica',
    claim: 'Primera final de Copa Argentina en la historia del Calamar.',
    date: 'Miércoles 2 de diciembre', dateShort: '2 DIC', time: '20:00', iso: '2026-12-02T20:00:00-03:00',
    venue: 'Estadio Único Madre de Ciudades', city: 'Santiago del Estero',
    rival: { n: 'Boca Juniors', short: 'Boca', c: 'BOC', l: 'img/esc_boca.webp' },
    path: [
      { r: '32avos', rl: '32avos de final', d: '4 FEB', n: 'Argentino de Monte Maíz', c: 'AMM', img: 'img/fin-llegada.webp', l: 'img/esc_argentino_mm.webp', gf: 1, ga: 0, pen: '', venue: 'Estadio Ciudad de Caseros', note: 'Cabezazo de Víctor Cuesta en el minuto 90.', player: '' },
      { r: '16avos', rl: '16avos de final', d: '13 MAY', n: 'San Martín de San Juan', c: 'SMS', img: 'img/fin-camiseta.webp', l: 'img/esc_sanmartin_sj.webp', gf: 0, ga: 0, pen: '4-3', venue: 'Estadio Alfredo Beranger', note: 'Cero a cero y pase por penales.', player: '' },
      { r: 'Octavos', rl: 'Octavos de final', d: '27 AGO', n: 'Instituto', c: 'INS', img: 'img/fin-espalda.webp', l: 'img/esc_instituto.webp', gf: 1, ga: 1, pen: '3-1', venue: 'Coloso Marcelo Bielsa', note: 'Contra el club de su debut, otra vez por penales.', player: '' },
      { r: 'Cuartos', rl: 'Cuartos de final', d: '1 OCT', n: 'Estudiantes de La Plata', c: 'EST', img: 'img/fin-grito.webp', l: 'img/esc_estudiantes.webp', gf: 1, ga: 0, pen: '', venue: 'Estadio Norberto Tomaghello', note: 'Gol de cabeza de Gonzalo Lencina en el segundo tiempo.', player: '' },
      { r: 'Semifinal', rl: 'Semifinal', d: '28 OCT', n: 'Atlético Tucumán', c: 'ATU', img: 'img/fin-conduccion.webp', l: 'img/esc_atletico_tucuman.webp', gf: 1, ga: 1, pen: '5-4', venue: 'Estadio Padre Martearena', note: 'Tercera definición por penales de la copa.', player: '' },
    ],
    rivalPath: [
      { r: '32avos', n: 'Gimnasia de Chivilcoy', c: 'GCH', l: '', gf: 2, ga: 0, pen: '' },
      { r: '16avos', n: 'Sarmiento', c: 'SAR', l: 'img/esc_sarmiento.webp', gf: 2, ga: 0, pen: '' },
      { r: 'Octavos', n: 'Vélez Sarsfield', c: 'VEL', l: 'img/esc_velez.webp', gf: 0, ga: 0, pen: '4-3' },
      { r: 'Cuartos', n: 'Racing Club', c: 'RAC', l: '', gf: 3, ga: 2, pen: '' },
      { r: 'Semifinal', n: 'Banfield', c: 'BAN', l: '', gf: 3, ga: 0, pen: '' },
    ],
    photos: [
      { s: 'img/fin-festejo.webp', a: 'Guido Mainero festeja con los puños en alto tras el triunfo ante Estudiantes', pos: '30% 40%' },
      { s: 'img/fin-grito.webp', a: 'Guido Mainero grita un gol con la camiseta negra de Platense', pos: '45% 30%' },
      { s: 'img/fin-remate.webp', a: 'Guido Mainero patea un tiro libre en los cuartos de final', pos: '50% 40%' },
      { s: 'img/fin-conduccion.webp', a: 'Guido Mainero conduce la pelota por la derecha', pos: '50% 30%' },
      { s: 'img/fin-formacion.webp', a: 'La formación de Platense antes de los cuartos de final de la Copa Argentina', pos: '50% 50%' },
      { s: 'img/fin-espalda.webp', a: 'El 7 de Mainero en la espalda de la camiseta de Platense', pos: '50% 40%' },
      { s: 'img/fin-camiseta.webp', a: 'La camiseta 7 de Mainero colgada en el vestuario', pos: '50% 30%' },
      { s: 'img/fin-llegada.webp', a: 'Guido Mainero llega al estadio', pos: '50% 25%' },
    ],
  },

  // Temporada
  season: [
    { k: 'pj', l: 'Partidos', v: '40' },
    { k: 'goles', l: 'Goles', v: '5', hl: true },
    { k: 'asis', l: 'Asistencias', v: '4' },
    { k: 'pclave', l: 'Pases clave', v: '42' },
    { k: 'min', l: 'Minutos', v: "2661'" },
    { k: 'val', l: 'Valoración', v: '6.7' },
  ],
  attrs: [['Pase', 88], ['Visión', 91], ['Regate', 85], ['Tiro', 90], ['Resistencia', 89], ['Velocidad', 87]],

  // kit: colores de la camiseta de cada club (base, detalle y dibujo: stripes, v, band o trim)
  clubs: [
    { n: 'Platense', kit: { base: '#F3F0EA', alt: '#4A2E1F', pat: 'band' }, c: 'Argentina', y: '2024 — Act.', l: 'img/escudo-actual.webp', t: ['Liga Apertura 2025'], i: '', cur: true, y0: 2024 },
    { n: 'Instituto', kit: { base: '#F3F0EA', alt: '#D21F26', pat: 'stripes' }, c: 'Argentina', y: '2024', l: 'img/esc_instituto.webp', t: [], i: '', y0: 2024 },
    { n: 'Sarmiento', kit: { base: '#0A6E3C', alt: '#F3F0EA', pat: 'trim' }, c: 'Argentina', y: '2021 — 2023', l: 'img/esc_sarmiento.webp', t: [], i: '', y0: 2021 },
    { n: 'Dep. Iquique', g: 'img/esc_iquique_ghost.webp', kit: { base: '#4FB0E5', alt: '#F3F0EA', pat: 'trim' }, c: 'Chile', y: '2021', l: 'img/esc_iquique.webp', t: [], i: 'Préstamo', y0: 2021 },
    { n: 'Defensa y Justicia', kit: { base: '#F3CF13', alt: '#0B7A3B', pat: 'trim' }, c: 'Argentina', y: '2020', l: 'img/esc_defensa.webp', t: [], i: 'Préstamo', y0: 2020 },
    { n: 'Vélez Sarsfield', kit: { base: '#F3F0EA', alt: '#1C4A96', pat: 'v' }, c: 'Argentina', y: '2018 — 2020', l: 'img/esc_velez.webp', t: [], i: '', y0: 2018 },
    { n: 'Instituto', kit: { base: '#F3F0EA', alt: '#D21F26', pat: 'stripes' }, c: 'Argentina', y: '2014 — 2017', l: 'img/esc_instituto.webp', t: [], i: 'Debut', y0: 2014 },
  ],
  // Video principal (YouTube) y 3 reels de Instagram. Los reels llevan el link al posteo (u) y una portada (img).
  highlight: { yt: 'rxANUne9Bzg', t: 'Highlights 2026', d: '0:46', src: 'Platense · Temporada 2026', img: 'img/v-highlight.webp', pos: '50% 30%' },
  reels: [
    { t: 'Festejo con la tribuna', tag: 'Liga Profesional', img: 'img/v-reel1.webp', pos: '50% 35%', u: 'https://www.instagram.com/guidomainero/' },
    { t: 'Conducción a toda velocidad', tag: 'Copa Libertadores', img: 'img/v-reel2.webp', pos: '45% 40%', u: 'https://www.instagram.com/guidomainero/' },
    { t: 'Remate de chilena', tag: 'Liga Profesional', img: 'img/v-reel3.webp', pos: '50% 30%', u: 'https://www.instagram.com/guidomainero/' },
  ],
  videos: [],
  // Galería: s foto, c torneo (las claves de galleryCats), a texto alternativo
  galleryCats: [['all', 'Todas'], ['lp', 'Liga Profesional'], ['lib', 'Copa Libertadores'], ['ca', 'Copa Argentina']],
  gallery: [
    { s: 'img/g1.webp', c: 'lp', a: 'Remate de chilena con la camiseta de Platense' },
    { s: 'img/g2.webp', c: 'lib', a: 'Conducción a toda velocidad en la Copa Libertadores' },
    { s: 'img/g3.webp', c: 'ca', a: 'El 7 en la espalda antes del partido de Copa Argentina' },
    { s: 'img/g4.webp', c: 'lp', a: 'Festejo con la tribuna de Platense' },
    { s: 'img/g5.webp', c: 'lib', a: 'Ejecución de un tiro libre en la Copa Libertadores' },
    { s: 'img/g6.webp', c: 'lp', a: 'Duelo por la banda derecha' },
    { s: 'img/g7.webp', c: 'ca', a: 'Llegada al estadio para el partido de Copa Argentina' },
    { s: 'img/g8.webp', c: 'lib', a: 'Formación inicial de Platense en la Copa Libertadores' },
    { s: 'img/g9.webp', c: 'lp', a: 'Noche de estadio en la Liga Profesional' },
    { s: 'img/g10.webp', c: 'lp', a: 'Rumbo al círculo central' },
    { s: 'img/g11.webp', c: 'lib', a: 'Saludo con los chicos en la Copa Libertadores' },
    { s: 'img/g12.webp', c: 'ca', a: 'La camiseta del 7 colgada en el vestuario' },
    { s: 'img/g13.webp', c: 'lp', a: 'Preparando el córner' },
    { s: 'img/g14.webp', c: 'lib', a: 'Capitanes y terna arbitral antes del partido' },
    { s: 'img/g15.webp', c: 'ca', a: 'Platense ante Estudiantes por la Copa Argentina' },
    { s: 'img/g16.webp', c: 'lp', a: 'Trabajo con pelota en la entrada en calor' },
  ],

  // Prensa: medio, titular o cita (t), fecha (d), bajada (x) y link (u). Sin logo van las iniciales del medio.
  // Prensa 5 (Zócalo) usa además: h titular corto, ph foto de fondo y pos su encuadre, n y nl el dato del recuadro, featured la que arranca.
  press: [
    { logo: '', medio: 'Olé', t: '"Estuve tocado por la varita. No lo podía creer. Fue soñado. Es el premio para un grupo humilde que soñó en grande"', d: '01 Jun 2025', h: 'Estuve tocado por la varita', ph: 'img/g4.webp', pos: '50% 30%', n: '2025', nl: 'campeón del Apertura', x: '', u: 'https://www.ole.com.ar/platense/mainero-futbol-heroe-leyenda-ascenso-resiliencia-guido-mainero_0_1VMkwKwLAn.html' },
    { logo: '', medio: 'TyC Sports', t: 'El héroe del Platense campeón que sueña con jugar en Racing: "No tengo preferencia por Boca o River"', d: '11 Feb 2026', h: 'El héroe del Platense campeón que sueña con jugar en Racing', ph: 'img/g1.webp', pos: '50% 25%', n: '40', nl: 'partidos en la temporada', x: '', u: 'https://www.tycsports.com/racing-club/guido-mainero-platense-campeon-suena-jugar-racing--id712480.html' },
    { logo: '', medio: 'CONMEBOL Libertadores', t: '"Nos propusimos venir a hacer historia. Sabíamos los años que este club llevaba sin perder acá. Pusimos la cara y estuvimos a la altura"', d: '21 Abr 2026', h: 'El hombre de los goles importantes', ph: 'img/g2.webp', pos: '50% 35%', n: '5', nl: 'goles en la temporada', featured: true, x: 'Guido Mainero, el hombre de los goles importantes.', u: 'https://gol.conmebol.com/libertadores/es/news/guido-mainero-el-hombre-de-los-goles-importantes' },
  ],

  social: [
    { l: 'Instagram', h: '@guidomainero', u: 'https://www.instagram.com/guidomainero/' },
    { l: 'Transfermarkt', h: '/guido-mainero', u: 'https://www.transfermarkt.com.ar/guido-mainero/profil/spieler/441270' },
  ],
  reps: [
    { role: 'Contacto profesional', n: 'Corner Football Agency', h: '@cornerfootballagency', u: 'https://www.instagram.com/cornerfootballagency', img: '', for: 'Clubes y transferencias' },
    { role: 'Representante', n: 'LED Sports', h: '@_ledsports', u: 'https://www.instagram.com/_ledsports/', img: 'img/led.webp', for: 'Marcas y acciones comerciales' },
  ],

  // Links del menú (los href tienen que coincidir con los id de las secciones)
  nav: [['Inicio', '#hero'], ['Estadísticas', '#stats'], ['Videos', '#videos'], ['Galería', '#gallery'], ['Prensa', '#press'], ['Contacto', '#contact']],
};

// Alias que usan los HTML (no editar)
(function (P) {
  P.s = Object.fromEntries(P.season.map(s => [s.k, s.v]));
  P.hl = P.season.find(s => s.hl) || P.season[0];
  P.mainStat = P.hl;
  P.clubCount = P.clubs.length;
  P.loanText = P.loanFrom ? ', a préstamo de ' + P.loanFrom : '';
  P.media = Math.round(P.attrs.reduce((a, [, v]) => a + v, 0) / P.attrs.length);
  window.NAVL = P.nav; window.SEASON = P.season; window.CONTACT = { social: P.social, reps: P.reps };
  window.CLUBS = P.clubs; window.VIDS = P.videos; window.HL = P.highlight; window.REELS = P.reels; window.GAL = P.gallery; window.CATS = P.galleryCats; window.PRESS = P.press;
  window.SEASON_ORDER = keys => { const a = keys.map(k => P.season.find(s => s.k === k)).filter(Boolean); return a.concat(P.season.filter(s => !a.includes(s))); };
  window.ATTRS = P.attrs; window.SEASON_BY = k => P.season.find(s => s.k === k) || { v: '', l: '' };
})(window.P);
