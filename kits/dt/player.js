// ─────────────────────────────────────────────────────────────────────────────
// DATOS DEL DT · Kit DT (kit oscuro adaptado a un director técnico)
// Es el único archivo que hay que editar para adaptar las previews a otro
// entrenador (más las fotos de img/). Los textos de los HTML usan {{campo}} y
// las listas se arman desde acá. El ejemplo cargado es el de Miguel Rondelli.
// Mantiene los nombres de campo del kit oscuro para que los diseños se pasen
// de un kit al otro: number/number2 es la sigla del cargo (DT) y season es el
// récord de toda la carrera.
// ─────────────────────────────────────────────────────────────────────────────
window.P = {
  // Identidad
  first: 'Miguel', last: 'Rondelli', full: 'Miguel Rondelli', fullLong: 'Miguel Ángel Rondelli', initials: 'MR',
  number: 'DT', number2: 'DT',
  position: 'Director Técnico', positionShort: 'DT', positionDetail: 'director técnico',
  nationality: 'Argentina', natCode: 'ARG', flag: 'img/bandera.webp',
  birthPlace: 'Buenos Aires', birthPlaceShort: 'Buenos Aires, ARG',
  age: '48', birthDate: '24/01/1978',
  formation: '4-2-3-1', formationAlt: '3-4-3',
  // Campos del kit de jugador que se reutilizan con sentido de DT
  foot: '4-2-3-1', height: '20', weight: '',

  // Club actual
  club: 'Melgar', clubFull: 'FBC Melgar', clubCountry: 'Perú', clubCountryCode: 'PER',
  crest: 'img/escudo-actual.webp',
  league: 'Liga 1 · Perú',
  loanFrom: '',

  // Textos
  statsHook: 'Victorias en 155 partidos dirigidos en primera división, entre Ecuador y Perú.',
  zoneText: 'Equipos que toman la iniciativa: <b>salida limpia, presión alta</b> y un 4-2-3-1 que muta a 3-2-5 en ataque.',
  dossierLead: 'hoy dirige a',
  bio: 'Entrenador argentino formado en las inferiores de Vélez. Dirigió a Universidad Católica y Emelec en Ecuador, llevó a Cusco FC al subcampeonato de la Liga 1 2025 y hoy conduce a FBC Melgar.',
  claim: 'Equipos que juegan para ganar',
  instagram: { user: 'miguelrondelli', h: '@miguelrondelli', u: 'https://www.instagram.com/' },
  year: '2026', seasonLabel: 'Carrera', seasonShort: 'Carrera',

  // Fotos (en img/)
  photos: {
    heroFront: 'img/recorte-frente.webp',     // recorte de frente, brazos cruzados
    heroBall: 'img/recorte-cuerpo.webp',      // recorte de cuerpo entero dando indicaciones
    heroCelebrate: 'img/recorte-frente.webp',  // Hero 5 (Split con partidos)
    heroBack: 'img/recorte-frente.webp',
    heroWide: 'img/hero-ancho.webp',          // entrenamiento de Melgar, horizontal
    staff: 'img/recorte-staff.webp',          // recorte del cuerpo técnico completo
    portrait: 'img/retrato.webp',             // retrato vertical
    contact: 'img/g1.webp',
    stats: 'img/stats.webp',                  // foto de fondo del tablero de Gestión 5 (va en blanco y negro)
    press: 'img/g5.webp',
  },
  alts: {
    heroFront: 'Miguel Rondelli de brazos cruzados con la ropa de FBC Melgar',
    heroWide: 'Miguel Rondelli da indicaciones en un entrenamiento de FBC Melgar',
    heroBall: 'Miguel Rondelli da indicaciones con una pelota en la mano',
    heroCelebrate: 'Miguel Rondelli de brazos cruzados con la ropa de entrenamiento',
    heroBack: 'Miguel Rondelli de brazos cruzados',
    staff: 'Miguel Rondelli junto a su cuerpo técnico',
    portrait: 'Miguel Rondelli con una pizarra y una pelota en un entrenamiento',
    contact: 'Miguel Rondelli dirige un entrenamiento de FBC Melgar',
  },

  // Partidos de ejemplo (en React salen del panel /admin con useMatches)
  lastMatch: { home: 'MEL', away: 'ALI', homeName: 'FBC Melgar', awayName: 'Alianza Lima', hs: '2', as: '1', date: '5 JUL', note: 'Final', comp: 'Liga 1 · Clausura', venue: 'Monumental UNSA', hc: 'img/escudo-actual.webp', ac: '' },
  nextMatch: { home: 'UNI', away: 'MEL', homeName: 'Universitario', awayName: 'FBC Melgar', date: '19 JUL', time: '20:00', iso: '2026-07-19T20:00:00-05:00', venue: 'Estadio Monumental', comp: 'Liga 1 · Clausura', hc: '', ac: 'img/escudo-actual.webp' },

  // Récord de toda la carrera en primera: suma de los récords por club de abajo (Transfermarkt / BeSoccer, jul 2026).
  // Las claves goles / asis / pclave / val / min son alias para los diseños heredados del kit de jugador.
  season: [
    { k: 'pj', l: 'Partidos dirigidos', v: '155' },
    { k: 'goles', l: 'Victorias', v: '74', hl: true },
    { k: 'asis', l: 'Empates', v: '37' },
    { k: 'pclave', l: 'Derrotas', v: '44' },
    { k: 'val', l: 'Puntos por partido', v: '1.67' },
    { k: 'min', l: '% de victorias', v: '47.7%' },
  ],
  // Goles a favor por partido en toda la carrera (Transfermarkt / BeSoccer)
  gfpj: '1.8',
  // Puntos por partido de cada etapa (rendimiento real, no atributos inventados)
  ppm: [['U. Católica', 1.69, '2021–22'], ['Emelec', 1.16, '2023'], ['Cusco FC', 1.79, '2023–26'], ['FBC Melgar', 1.64, '2026–']],
  // % de victorias por etapa (sale del récord de cada club; no son atributos inventados)
  attrs: [['U. Católica', 49], ['Emelec', 32], ['Cusco FC', 51], ['FBC Melgar', 45]],

  // Trayectoria como DT (del club actual al primero). rec: récord en ese club.
  clubs: [
    { n: 'FBC Melgar', kit: { base: '#C41E2A', alt: '#0B0A0B', pat: 'band' }, c: 'Perú', y: '2026 — Act.', l: 'img/escudo-actual.webp', t: [], i: 'Director Técnico', cur: true, y0: 2026, rec: { pj: 11, pg: 5, pe: 3, pp: 3, ppm: 1.64 } },
    { n: 'Cusco FC', kit: { base: '#F2C230', alt: '#0B0A0B', pat: 'trim' }, c: 'Perú', y: '2023 — 2026', l: 'img/esc_cusco.webp', t: ['Subcampeón Liga 1 2025', 'Copa Libertadores 2026'], i: 'Director Técnico', y0: 2023, rec: { pj: 80, pg: 41, pe: 20, pp: 19, ppm: 1.79 } },
    { n: 'Emelec', kit: { base: '#1E4FA8', alt: '#F3F0EA', pat: 'stripes' }, c: 'Ecuador', y: '2023', l: 'img/esc_emelec.webp', t: [], i: 'Director Técnico', y0: 2023, rec: { pj: 19, pg: 6, pe: 4, pp: 9, ppm: 1.16 } },
    { n: 'U. Católica', kit: { base: '#F3F0EA', alt: '#1C3F8C', pat: 'band' }, c: 'Ecuador', y: '2021 — 2022', l: 'img/esc_ucatolica.webp', t: [], i: 'Director Técnico', y0: 2021, rec: { pj: 45, pg: 22, pe: 10, pp: 13, ppm: 1.69 } },
    { n: 'U. Católica', kit: { base: '#F3F0EA', alt: '#1C3F8C', pat: 'band' }, c: 'Ecuador', y: '2018 — 2021', l: 'img/esc_ucatolica.webp', t: [], i: 'Formativas', y0: 2018 },
    { n: 'Vélez Sarsfield', kit: { base: '#F3F0EA', alt: '#1C4A96', pat: 'v' }, c: 'Argentina', y: '2006 — 2017', l: 'img/esc_velez.webp', t: [], i: 'Inferiores', y0: 2006 },
  ],

  // Ideas de juego (sección Filosofía). b: pizarra que dibuja (posesion, presion, estructura, linea343)
  philosophy: [
    { id: 'posesion', b: 'posesion', n: '01', t: 'Protagonismo con la pelota', tag: 'Posesión con propósito', x: 'Equipos que toman iniciativa: salida limpia desde el fondo, circulación rápida y ataque posicional.', k: '70%', kl: 'de posesión promedio' },
    { id: 'presion', b: 'presion', n: '02', t: 'Presión alta coordinada', tag: 'Recuperar arriba', x: 'Recuperación inmediata tras pérdida y bloque adelantado. La defensa se apoya lejos del arco propio.', k: '<1', kl: 'gol en contra por partido' },
    { id: 'estructura', b: 'estructura', n: '03', t: '4-2-3-1 flexible', tag: 'Sistema adaptable', x: 'Doble pivote y un enganche libre entre líneas. En ataque muta a 3-2-5 con laterales interiores; en defensa, bloque medio compacto.', k: '4-2-3-1', kl: 'sistema base' },
    { id: 'linea343', b: 'linea343', n: '04', t: '3-4-3 en línea', tag: 'Variante de partido', x: 'Línea de tres centrales, mediocampo plano de cuatro con carrileros y tridente ofensivo, para ganar amplitud en campo rival.', k: '3-4-3', kl: 'plan alternativo' },
  ],

  // Palmarés y logros a nivel club
  honors: [
    { ic: 'trophy', t: 'Subcampeón Liga 1', club: 'Cusco FC', y: '2025', x: 'Mejor campaña en la historia del club: venció a Sporting Cristal en la final de playoffs.', l: 'img/esc_cusco.webp', featured: true },
    { ic: 'ticket', t: 'Copa Libertadores', club: 'Cusco FC', y: '2026', x: 'Clasificación directa a fase de grupos como subcampeón del acumulado.', l: 'img/esc_cusco.webp' },
    { ic: 'ticket', t: 'Copa Sudamericana', club: 'Cusco FC', y: '2025', x: 'Primer torneo internacional del club en 5 años: 5º del acumulado 2024 con 60 puntos.', l: 'img/esc_cusco.webp' },
    { ic: 'academy', t: 'Formador de futbolistas', club: 'Vélez Sarsfield', y: '2006 – 2017', x: 'Desarrollo de futbolistas en las divisiones juveniles con énfasis en formación integral.', l: 'img/esc_velez.webp' },
  ],

  // Cuerpo técnico
  staff: [
    { r: 'Asistente Técnico', n: 'Luciano Precone', img: 'img/staff_luciano_precone.webp', av: 'img/av_luciano_precone.webp', x: 'Ayuda directa en dirigir tareas tácticas y sistema de juego.' },
    { r: 'Segundo Asistente', n: 'Gustavo Córdoba', img: 'img/staff_gustavo_cordoba.webp', av: 'img/av_gustavo_cordoba.webp', x: 'Apoyo en entrenamientos y coordinación de logística del plantel.' },
    { r: 'Preparador Físico', n: 'Guido Thompson', img: 'img/staff_guido_thompson.webp', av: 'img/av_guido_thompson.webp', x: 'Cargas, prevención de lesiones y puesta a punto del plantel.' },
    { r: 'Preparador de Arqueros', n: 'Juan Esterilla', img: 'img/staff_juan_esterilla.webp', av: 'img/av_juan_esterilla.webp', x: 'Entrenador físico y técnico de arqueros.' },
    { r: 'Analista de Video', n: 'Miguel Cevallos', img: 'img/staff_miguel_cevallos.webp', av: 'img/av_miguel_cevallos.webp', x: 'Análisis de tácticas y preparación de informes de video.' },
  ],

  highlight: { yt: '', t: '', d: '', src: '', img: '', pos: '' },
  reels: [],
  videos: [],
  // Galería: s foto, c categoría (las claves de galleryCats), a texto alternativo
  galleryCats: [['all', 'Todas'], ['mel', 'FBC Melgar'], ['cus', 'Cusco FC']],
  gallery: [
    { s: 'img/g1.webp', c: 'mel', a: 'Miguel Rondelli marca una jugada en el entrenamiento de Melgar' },
    { s: 'img/g2.webp', c: 'mel', a: 'Miguel Rondelli da indicaciones a los jugadores de Melgar' },
    { s: 'img/g3.webp', c: 'mel', a: 'Miguel Rondelli observa el entrenamiento en cuclillas' },
    { s: 'img/g4.webp', c: 'cus', a: 'Miguel Rondelli sonríe en un entrenamiento de Cusco FC' },
    { s: 'img/g5.webp', c: 'cus', a: 'Miguel Rondelli con la pizarra y la pelota en Cusco FC' },
    { s: 'img/g6.webp', c: 'cus', a: 'Miguel Rondelli camina por la cancha antes de un partido' },
    { s: 'img/g7.webp', c: 'cus', a: 'Miguel Rondelli da indicaciones desde la línea' },
  ],

  // Prensa: medio, titular (t), fecha (d), bajada (x) y link (u). Prensa 5 usa h, ph, pos, n, nl y featured.
  press: [
    { logo: 'img/logo1.webp', medio: 'ESPN', t: 'Cusco FC anunció la continuidad de Miguel Rondelli: el proyecto que lo llevó a dirigir Copa Libertadores', d: 'Dic 2025', h: 'El proyecto que lo llevó a la Libertadores', ph: 'img/g5.webp', pos: '50% 30%', n: '2026', nl: 'Copa Libertadores', x: '', u: 'https://www.espn.com.ar/futbol/peru/nota/_/id/16018807/cusco-fc-continuidad-del-miguel-rondelli-2028-liga1' },
    { logo: 'img/logo2.webp', medio: 'Infobae', t: '"Fuimos el equipo que mejor jugó": Rondelli reivindica a Cusco FC tras un gran 2025', d: 'Dic 2025', h: 'Fuimos el equipo que mejor jugó', ph: 'img/g4.webp', pos: '50% 30%', n: '1.79', nl: 'puntos por partido en Cusco', featured: true, x: 'Miguel Rondelli reivindica a Cusco FC tras gran 2025 pese al título de Universitario.', u: 'https://www.infobae.com/peru/deportes/2025/12/15/miguel-rondelli-reivindica-a-cusco-fc-tras-gran-2025-pese-al-titulo-de-universitario-fuimos-el-equipo-que-mejor-jugo/' },
    { logo: 'img/logo3.webp', medio: 'Fútbol Peruano', t: '"El campeón fue Universitario, pero el que mejor jugó fue Cusco": el subcampeonato con sello de Rondelli', d: 'Dic 2025', h: 'El subcampeonato con sello de Rondelli', ph: 'img/g7.webp', pos: '50% 30%', n: '2º', nl: 'Liga 1 2025', x: '', u: 'https://www.futbolperuano.com/liga-1/noticias/miguel-rondelli-estalla-tras-el-subcampeonato-de-cusco-fc-el-campeon-fue-universitario-pero-el-que-mejor-jugo-fue-cusco-555257' },
  ],

  social: [
    { l: 'Instagram', h: '@miguelrondelli', u: 'https://www.instagram.com/' },
    { l: 'Transfermarkt', h: '/miguel-rondelli', u: 'https://www.transfermarkt.com.ar/miguel-rondelli/profil/trainer/97916' },
  ],
  reps: [
    { role: 'Representante deportivo', n: 'Moon Sports Group', h: '@moonsportsgroup_', u: 'https://www.instagram.com/moonsportsgroup_/', img: 'img/moon.webp', for: 'Clubes y propuestas deportivas' },
    { role: 'Contacto marketing', n: 'LED Sports', h: '@_ledsports', u: 'https://www.instagram.com/_ledsports/', img: 'img/led.webp', for: 'Marcas, prensa y acciones comerciales' },
  ],

  // Links del menú (los href tienen que coincidir con los id de las secciones)
  nav: [['Inicio', '#hero'], ['Filosofía', '#filosofia'], ['Trayectoria', '#trayectoria'], ['Palmarés', '#palmares'], ['Gestión', '#stats'], ['Staff', '#staff'], ['Prensa', '#press'], ['Contacto', '#contact']],
};

// Alias que usan los HTML (no editar)
(function (P) {
  P.s = Object.fromEntries(P.season.map(s => [s.k, s.v]));
  P.hl = P.season.find(s => s.hl) || P.season[0];
  P.mainStat = P.hl;
  P.clubCount = P.clubs.length;
  P.dtClubs = P.clubs.filter(c => c.rec).length;
  P.loanText = '';
  P.media = Math.round(P.attrs.reduce((a, [, v]) => a + v, 0) / P.attrs.length);
  window.NAVL = P.nav; window.SEASON = P.season; window.CONTACT = { social: P.social, reps: P.reps };
  window.CLUBS = P.clubs; window.VIDS = P.videos; window.HL = P.highlight; window.REELS = P.reels; window.GAL = P.gallery; window.CATS = P.galleryCats; window.PRESS = P.press;
  window.PHILO = P.philosophy; window.HONORS = P.honors; window.STAFF = P.staff;
  window.SEASON_ORDER = keys => { const a = keys.map(k => P.season.find(s => s.k === k)).filter(Boolean); return a.concat(P.season.filter(s => !a.includes(s))); };
  window.ATTRS = P.attrs; window.SEASON_BY = k => P.season.find(s => s.k === k) || { v: '', l: '' };
})(window.P);
