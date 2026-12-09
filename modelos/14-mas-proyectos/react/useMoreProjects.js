import { useMemo, useState } from "react";
import { morePlayers } from "./players";
import { ALL, FILTER_FROM } from "./constants";

/**
 * Estado común de "Más proyectos": filtro por posición y apertura de un caso.
 * Cada opción cambia cómo se ve el catálogo, no cómo se comporta.
 * En el Portfolio, abrir un caso trackea el click y abre un modal (PlayerCaseModal).
 * Acá abre la landing en otra pestaña: para usar un modal propio, guardá el
 * jugador en un estado y devolvé `modal` con lo que tu componente necesite.
 */
export const useMoreProjects = () => {
  const [filter, setFilter] = useState(ALL);

  const positions = useMemo(
    () => [...new Set(morePlayers.map((p) => p.player.position).filter(Boolean))],
    [],
  );

  const showFilter = morePlayers.length >= FILTER_FROM && positions.length > 1;
  const visible =
    !showFilter || filter === ALL ? morePlayers : morePlayers.filter((p) => p.player.position === filter);

  const open = (player) => {
    window.open(player.url, "_blank", "noopener,noreferrer");
  };

  return {
    all: morePlayers,
    total: morePlayers.length,
    visible,
    positions,
    showFilter,
    filter,
    setFilter,
    open,
    modal: null,
  };
};
