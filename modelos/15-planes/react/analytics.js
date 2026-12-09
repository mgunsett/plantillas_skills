/**
 * En el Portfolio esto manda eventos a Google Analytics (gtag). Acá son no-ops:
 * conectalos con tu herramienta de métricas si la usás.
 */
export const paginaActual = () => window.location.pathname;
export const trackEvent = () => {};
export const trackWhatsApp = () => {};
