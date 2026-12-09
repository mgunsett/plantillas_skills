/** Datos que en el Portfolio salen de config/brand.js. Reemplazalos por los de tu proyecto. */
export const BRAND = {
  person: "Matías Gunsett",
  service: "SportFolio",
  role: "Landing Deportiva",
  email: "tu-mail@ejemplo.com",
  whatsapp: {
    number: "549XXXXXXXXXX",
    display: "+54 9 XXX XXX-XXXX",
    presetMessage: "Hola, vi tu portfolio y quiero consultarte por una landing page.",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/tu-usuario",
  },
};

/** Nombre a mostrar: incluye la sub-marca solo si está definida. */
export const displayName = () => (BRAND.service ? `${BRAND.service} · ${BRAND.person}` : BRAND.person);

/** Link de WhatsApp con el mensaje ya cargado en el chat. */
export const whatsappLink = (message = BRAND.whatsapp.presetMessage) =>
  `https://wa.me/${BRAND.whatsapp.number}?text=${encodeURIComponent(message)}`;

/** Link de mail con asunto y cuerpo pre-armados. */
export const mailtoLink = (subject = "Consulta", body = "") =>
  `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
