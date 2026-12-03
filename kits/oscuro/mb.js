// Ayudas de las previews de MatchBox: fondo con el hero real de la landing (sin la MatchBox actual)
// y escudo o sigla de cada equipo. No son datos del jugador.
window.MB = {
  // Escudo si hay, si no la sigla en un círculo (igual que el componente React)
  crest(src, code, cls = '') { return src ? `<img class="cr ${cls}" src="${src}" alt="">` : `<span class="cr sig ${cls}" aria-hidden="true">${code}</span>` },
  // Día y mes por separado ("2 DIC" → ["2","DIC"])
  dm(d) { const [a, ...b] = String(d).split(/[\s-]+/); return [a, b.join(' ')] },
};
(function () {
  const s = document.createElement('style')
  s.textContent = `.bgh{position:fixed;inset:0;z-index:0}.bgh img{width:100%;height:100%;object-fit:cover;object-position:50% 0}
  .cr{display:block;width:26px;height:26px;object-fit:contain;flex:none}
  .sig{display:grid;place-items:center;border-radius:50%;border:1.5px solid var(--gray);font-size:9px;font-weight:700;letter-spacing:.04em;color:var(--ink);background:#080c12}`
  document.head.appendChild(s)
})();
