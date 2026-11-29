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
  },
  alts: {
    heroFront: 'Guido Mainero con la camiseta de Platense',
    heroWide: 'Guido Mainero festeja con los puños en alto en la Copa Argentina',
    heroBall: 'Guido Mainero con la pelota y la camiseta blanca de Platense',
    heroCelebrate: 'Guido Mainero con la camiseta blanca de Platense',
    heroBack: 'Guido Mainero de espaldas con el 7 de Platense',
    portrait: 'Retrato de Guido Mainero con la camiseta blanca de Platense',
  },

  // Partidos (los cargados hoy en el panel /admin; la fecha del último es de ejemplo). En React salen de useMatches.
  lastMatch: { home: 'SLO', away: 'PLA', homeName: 'San Lorenzo', awayName: 'Platense', hs: '0', as: '2', date: '23 NOV', note: 'Final', comp: 'Liga Profesional', venue: 'Estadio Pedro Bidegain', hc: 'img/esc_sanlorenzo.webp', ac: 'img/escudo-actual.webp' },
  nextMatch: { home: 'BOC', away: 'PLA', homeName: 'Boca Juniors', awayName: 'Platense', date: '2 DIC', time: '20:00', iso: '2026-12-02T20:00:00-03:00', venue: 'Estadio Único Madre de Ciudades', comp: 'Copa Argentina', hc: '', ac: 'img/escudo-actual.webp' },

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
  videos: [], gallery: [], galleryCats: [['all', 'Todas']], press: [],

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
