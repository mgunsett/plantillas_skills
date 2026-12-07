/**
 * Qué pasa al elegir un caso. En el Portfolio abre PlayerCaseModal (galería,
 * sitio en vivo dentro de un mockup, métricas) y registra el evento en
 * Analytics. Acá, para que los modelos funcionen solos, abre la landing en
 * otra pestaña. Para usar un modal propio, devolvé `{ open, modal }` con tu
 * componente en `modal` (DestacadosShell lo renderiza).
 */
export const useCaseModal = () => {
  const open = (c) => {
    if (c?.url) window.open(c.url, "_blank", "noopener,noreferrer");
  };
  return { open, modal: null };
};
