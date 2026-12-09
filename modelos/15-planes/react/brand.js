/** Datos que en el Portfolio salen de config/brand.js. Reemplazalos por los de tu proyecto. */
export const BRAND = {
  person: "Matías Gunsett",
  service: "SportFolio",
  whatsapp: {
    number: "549XXXXXXXXXX",
    presetMessage: "Hola, vi tu portfolio y quiero consultarte por una landing page.",
  },
  partner: {
    name: "LED Sports",
    url: "https://ledsportsmarketing.com/",
  },
};

/** Link de WhatsApp con el mensaje ya cargado en el chat. */
export const whatsappLink = (message = BRAND.whatsapp.presetMessage) =>
  `https://wa.me/${BRAND.whatsapp.number}?text=${encodeURIComponent(message)}`;
