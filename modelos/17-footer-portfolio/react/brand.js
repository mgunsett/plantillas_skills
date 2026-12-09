/** Datos que en el Portfolio salen de config/brand.js. Reemplazalos por los de tu proyecto. */
export const BRAND = {
  person: "Matías Gunsett",
  service: "SportFolio",
  social: {
    instagram: "https://www.instagram.com/tu-usuario",
    threads: "https://www.threads.net/@tu-usuario",
    github: "https://github.com/tu-usuario",
  },
  partner: {
    name: "LED Sports",
    url: "https://ledsportsmarketing.com/",
  },
};

/** Nombre a mostrar: incluye la sub-marca solo si está definida. */
export const displayName = () => (BRAND.service ? `${BRAND.service} · ${BRAND.person}` : BRAND.person);
