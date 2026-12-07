import guidoCover from "../assets/guido_mainero.webp";
import pioviCover from "../assets/gonzalo_piovi1.webp";
import ronaldoCover from "../assets/ronaldo_martinez.webp";
import guidoCut from "../assets/guido.webp";
import pioviCut from "../assets/piovi.webp";
import ronaldoCut from "../assets/ronaldo.webp";

/**
 * Lo que comparten las opciones de "Destacados": datos extra de cada caso
 * (recorte del jugador, colores del club, un sello real de su carrera) para las
 * opciones de "Destacados".
 *
 * Los recortes salen de los repos de cada landing (guido_mainero,
 * piovi_landingpage, ronald_martinez).
 */
const EXTRAS = {
  guido_mainero: {
    cutout: guidoCut,
    cutoutAlt: "Guido Mainero conduciendo la pelota con la camiseta de Platense",
    color: "#5A3A26",
    glow: "#C9A27A",
    tag: "Campeón Apertura 2025",
    first: "Guido",
    last: "Mainero",
    domain: "guidomainero.com",
    cutScale: 1,
  },
  gonzalo_piovi: {
    cutout: pioviCut,
    cutoutAlt: "Gonzalo Piovi con la camiseta celeste de Cruz Azul",
    color: "#0E3F8C",
    glow: "#3D8BFF",
    tag: "Equipo ideal Liga MX 2024",
    first: "Gonzalo",
    last: "Piovi",
    domain: "gonzalopiovi.com",
    cutScale: 0.72, // recorte de medio cuerpo
  },
  ronaldo_martinez: {
    cutout: ronaldoCut,
    cutoutAlt: "Ronaldo Martínez festeja un gol con la camiseta de Vélez Sarsfield",
    color: "#123E86",
    glow: "#4D93D6",
    tag: "Goleador Clausura 2025",
    first: "Ronaldo",
    last: "Martínez",
    domain: "ronaldomartinez.com",
    cutScale: 0.86, // festejo con brazos abiertos: más ancho que alto
  },
};

/**
 * Datos base de cada caso (en el Portfolio salen de data/players.js).
 * `cover` es la captura mobile de la portada de la landing.
 */
const featuredPlayers = [
  { slug: "guido_mainero", url: "https://guidomainero.com", cover: guidoCover, player: { name: "Guido Mainero", position: "Delantero", club: "Platense", country: "Argentina", number: 7 } },
  { slug: "gonzalo_piovi", url: "https://gonzalopiovi.com", cover: pioviCover, player: { name: "Gonzalo Piovi", position: "Defensor", club: "Cruz Azul", country: "Argentina", number: 33 } },
  { slug: "ronaldo_martinez", url: "https://ronaldomartinez.com", cover: ronaldoCover, player: { name: "Ronaldo Martínez", position: "Delantero", club: "Vélez Sarsfield", country: "Paraguay", number: 77 } },
];

/** Casos destacados con sus extras. Los que no tienen extras se saltean. */
export const CASES = featuredPlayers
  .filter((p) => EXTRAS[p.slug])
  .map((p) => ({ ...p, ...EXTRAS[p.slug], info: p.player }));

export const pad2 = (n) => String(n).padStart(2, "0");
