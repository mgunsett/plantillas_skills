import { useRef } from "react";

/**
 * En el Portfolio dispara un evento de analytics la primera vez que la sección
 * entra en pantalla. Acá solo devuelve el ref: sumale un IntersectionObserver
 * si querés medir cuánta gente llega a los planes.
 */
// eslint-disable-next-line no-unused-vars
export const useVisibilidad = (nombreEvento, params) => useRef(null);
