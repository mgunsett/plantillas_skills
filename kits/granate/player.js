// Datos de Matías Di Benedetto · los números, atributos y clubes salen de src/data/playerData.js de su landing.
window.P = {
  first: 'Matías', last: 'Di Benedetto', full: 'Matías Di Benedetto', initials: 'MD',
  number: '5', number2: '05',
  position: 'Defensa central', positionShort: 'DC', positionDetail: 'defensa central',
  nationality: 'Argentina', natCode: 'ARG', flag: 'img/bandera.webp',
  birthPlace: 'José Mármol', birthPlaceShort: 'José Mármol, ARG',
  foot: 'Izquierdo', age: '34', birthDate: '19/11/1992', height: '1.84', weight: '80',
  club: 'Universitario', clubFull: 'Universitario de Deportes', clubCountry: 'Perú', clubCountryCode: 'PER',
  crest: 'img/escudo-actual.webp', league: 'Liga 1 · Perú', loanFrom: '',
  statsHook: 'Partidos en la temporada con la camiseta de Universitario, como defensa central.',
  zoneText: 'Juega de <b>defensa central</b>.',
  dossierLead: 'hoy es el 5 de',
  bio: 'Defensa central argentino. Pasó por Almagro, Deportes Temuco y Central Córdoba. En Universitario ganó la Liga 1 en 2023, 2024 y 2025.',
  claim: 'El 5 del tricampeón',
  instagram: { user: 'mati.dibenedetto', h: '@mati.dibenedetto', u: 'https://www.instagram.com/mati.dibenedetto/' },
  year: '2026', seasonLabel: '2025 / 2026', seasonShort: '2026',
  photos: { heroFront: 'img/recorte-frente.webp', heroBall: 'img/recorte-pelota.webp', heroCelebrate: 'img/recorte-pelota.webp', heroBack: 'img/recorte-espalda.webp', heroWide: 'img/hero-ancho.webp', portrait: 'img/retrato.webp', contact: 'img/g10.webp', press: 'img/g8.webp' },
  alts: {
    heroFront: 'Matías Di Benedetto de brazos cruzados con la camiseta crema de Universitario',
    heroWide: 'Matías Di Benedetto, de espaldas con el 5, da indicaciones en la cancha',
    heroBall: 'Matías Di Benedetto corre con la pelota y la camiseta crema de Universitario',
    heroCelebrate: 'Matías Di Benedetto corre con la pelota y la camiseta crema de Universitario',
    heroBack: 'Matías Di Benedetto de espaldas con el 5 de Universitario',
    portrait: 'Retrato de Matías Di Benedetto con la camiseta de Universitario',
    contact: 'Matías Di Benedetto festeja en el vestuario con sus compañeros',
  },
  // Último: final de la Liga 1 2026 (vuelta). Próximo: sin fixture confirmado.
  lastMatch: { home: 'ALI', away: 'UNI', homeName: 'Alianza Lima', awayName: 'Universitario', hs: '0', as: '1', date: '13 DIC', note: 'Final', comp: 'Liga 1 · Final', venue: 'Alejandro Villanueva', hc: '', ac: 'img/escudo-actual.webp' },
  nextMatch: { home: 'UNI', away: 'RIV', homeName: 'Universitario', awayName: 'Rival', date: 'POR CONF.', time: '', iso: '', venue: 'Estadio a confirmar', comp: 'Liga 1', hc: 'img/escudo-actual.webp', ac: '' },
  season: [
    { k: 'pj', l: 'Partidos', v: '49', hl: true },
    { k: 'goles', l: 'Goles', v: '2' },
    { k: 'inter', l: 'Intercepciones', v: '5' },
    { k: 'tiros', l: 'Tiros al arco', v: '10' },
    { k: 'min', l: 'Minutos', v: "3424'" },
    { k: 'val', l: 'Valoración', v: '7.6' },
  ],
  attrs: [['Velocidad', 90], ['Defensa', 94], ['Regate', 86], ['Pases', 87], ['Presión alta', 85], ['Visión', 89]],
  clubs: [
    { n: 'Universitario', kit: { base: '#E3D4B1', alt: '#8B4149', pat: 'trim' }, c: 'Perú', y: '2023 — Act.', l: 'img/escudo-actual.webp', t: ['Liga 1 2023', 'Liga 1 2024', 'Liga 1 2025'], i: '', cur: true, y0: 2023 },
    { n: 'Central Córdoba', kit: { base: '#F3F0EA', alt: '#111111', pat: 'stripes' }, c: 'Argentina', y: '2022', l: 'img/esc_centralcordoba.webp', t: [], i: '', y0: 2022 },
    { n: 'Deportes Temuco', kit: { base: '#1E8A2E', alt: '#F3F0EA', pat: 'trim' }, c: 'Chile', y: '2019 — 2022', l: 'img/esc_temuco.webp', t: [], i: '', y0: 2019 },
    { n: 'Gimnasia de Jujuy', kit: { base: '#F3F0EA', alt: '#7DB9E8', pat: 'band' }, c: 'Argentina', y: '2018', l: 'img/esc_gimnasiajujuy.webp', t: [], i: 'Préstamo', y0: 2018 },
    { n: 'Almagro', kit: { base: '#111111', alt: '#4FA9DC', pat: 'stripes' }, c: 'Argentina', y: '2015 — 2018', l: 'img/esc_almagro.webp', t: [], i: '', y0: 2015 },
    { n: 'Villa San Carlos', kit: { base: '#3A9BF0', alt: '#F3F0EA', pat: 'trim' }, c: 'Argentina', y: '2014 — 2015', l: 'img/esc_villasancarlos.webp', t: [], i: '', y0: 2014.5 },
    { n: 'Unión de Mar del Plata', kit: { base: '#F3F0EA', alt: '#2BA9DC', pat: 'stripes' }, c: 'Argentina', y: '2014', l: 'img/esc_unimardel.webp', t: [], i: '', y0: 2014 },
  ],
  videos: [
    { t: 'Highlight 2025', f: 'Jugadas destacadas 2025', club: 'Universitario', lg: 'Liga 1 2025', yr: '25', img: 'img/g4.webp', crest: 'img/escudo-actual.webp', ig: 'DS3kqlVjokC' },
    { t: 'Gol y jugadas', f: 'Gol y jugadas', club: 'Universitario', lg: 'Liga 1 2025', yr: '25', img: 'img/g5.webp', crest: 'img/escudo-actual.webp', ig: 'DPANDAIjS8S' },
    { t: 'Highlight 2023', f: 'Highlight 2023', club: 'Universitario', lg: 'Liga 1 2023', yr: '23', img: 'img/g2.webp', crest: 'img/escudo-actual.webp', ig: 'C1iDaZ6uAYa' },
  ],
  galleryCats: [['all', 'Todas'], ['cre', 'De crema'], ['alt', 'De granate']],
  gallery: [
    { s: 'img/g2.webp', c: 'cre', a: 'Di Benedetto saca un pase largo con la zurda' },
    { s: 'img/g10.webp', c: 'alt', a: 'Festejo en el vestuario de Universitario' },
    { s: 'img/g3.webp', c: 'cre', a: 'Salto para ganar de cabeza en el área' },
    { s: 'img/g9.webp', c: 'alt', a: 'De espaldas con el 5, dando indicaciones' },
    { s: 'img/g5.webp', c: 'cre', a: 'Carrera mano a mano con un delantero rival' },
    { s: 'img/g4.webp', c: 'cre', a: 'Cuerpo a cuerpo para proteger la pelota' },
    { s: 'img/g8.webp', c: 'alt', a: 'Atento a la jugada en un partido de Copa Libertadores' },
    { s: 'img/g1.webp', c: 'cre', a: 'Salida con pelota dominada' },
    { s: 'img/g6.webp', c: 'alt', a: 'Formación de Universitario en la Copa Libertadores' },
    { s: 'img/g7.webp', c: 'alt', a: 'El 5 de espaldas durante el partido' },
  ],
  press: [
    { logo: '', medio: 'Infobae', t: '"Fue un año difícil y estamos en otra final"', d: '06 Dic 2026', h: 'Fue un año difícil y estamos en otra final', ph: 'img/g10.webp', pos: '60% 30%', n: '2026', nl: 'final de la Liga 1', featured: true, x: 'Puso en valor la campaña de Universitario tras ganar la semifinal.', u: 'https://www.infobae.com/peru/deportes/2026/12/06/matias-di-benedetto-pone-en-valor-la-campana-de-universitario-en-la-liga-1-2026-fue-un-ano-dificil-y-estamos-en-otra-final/' },
    { logo: '', medio: 'Depor', t: 'Universitario anunció la renovación de Matías di Benedetto: ¿Jugará como peruano en 2026?', d: '23 Dic 2025', h: 'Universitario anunció su renovación', ph: 'img/g8.webp', pos: '65% 30%', n: '2027', nl: 'contrato hasta', x: '', u: 'https://depor.com/futbol-peruano/descentralizado/universitario-renovacion-de-di-benedetto-hasta-2027-siguen-tramites-para-su-nacionalizacion-y-jugar-como-peruano-noticia/' },
    { logo: '', medio: 'RPP', t: "El 'Tano' se queda en Universitario: Matías Di Benedetto firmó su renovación para el centenario crema", d: '08 Dic 2023', h: "El 'Tano' se queda en Universitario", ph: 'img/g2.webp', pos: '50% 35%', n: '2792', nl: 'minutos en la Liga 1 2023', x: '', u: 'https://rpp.pe/futbol/descentralizado/universitario-matias-di-benedetto-firmo-su-renovacion-para-el-centenario-crema-en-2024-noticia-1521349' },
  ],
  social: [
    { l: 'Instagram', h: '@mati.dibenedetto', u: 'https://www.instagram.com/mati.dibenedetto/' },
    { l: 'Transfermarkt', h: '/matias-di-benedetto', u: 'https://www.transfermarkt.com.ar/matias-di-benedetto/profil/spieler/441344' },
  ],
  reps: [
    { role: 'Representante deportivo', n: 'Moon Sports Group', h: '@moonsportsgroup_', u: 'https://www.instagram.com/moonsportsgroup_/', img: 'img/moon.webp', for: 'Clubes y transferencias' },
    { role: 'Contacto marketing', n: 'LED Sports', h: '@_ledsports', u: 'https://www.instagram.com/_ledsports/', img: 'img/led.webp', for: 'Marcas y acciones comerciales' },
  ],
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
  window.CLUBS = P.clubs; window.VIDS = P.videos; window.VURL = v => 'https://www.instagram.com/reel/' + v.ig + '/'; window.GAL = P.gallery; window.CATS = P.galleryCats; window.PRESS = P.press;
  window.SEASON_ORDER = keys => { const a = keys.map(k => P.season.find(s => s.k === k)).filter(Boolean); return a.concat(P.season.filter(s => !a.includes(s))); };
  window.ATTRS = P.attrs; window.SEASON_BY = k => P.season.find(s => s.k === k) || { v: '', l: '' };
})(window.P);
