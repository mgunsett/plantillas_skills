/**
 * En el Portfolio los links salen de config/navigation.js según la ruta
 * (useLocation). Acá son fijos: cada link es { id, number, label } y el id es
 * el de la sección a la que hace scroll. `switchTo` es el link a otra página
 * (react-router); si no lo usás, sacá el SwitchLink de la opción.
 */
const LINKS = [
  { id: "home", number: "00", label: "Inicio" },
  { id: "preview", number: "01", label: "Landing Page" },
  { id: "casos", number: "02", label: "Destacados" },
  { id: "servicio", number: "03", label: "Servicio" },
  { id: "mas-proyectos", number: "04", label: "Más proyectos" },
  { id: "planes", number: "05", label: "Planes" },
  { id: "contacto", number: "06", label: "Contacto" },
];

export const useSiteNav = () => ({ links: LINKS, switchTo: { to: "/", label: "Portfolio" } });
