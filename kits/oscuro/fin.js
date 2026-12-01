// Ayudas de las previews de Final (Camino a la final). No son datos del jugador: todo sale de P.final.
window.FIN = (function () {
  const F = window.P.final
  const pad = n => String(n).padStart(2, '0')
  // Escudo si hay, si no la sigla en un círculo (igual que MatchBox)
  const crest = (src, code, cls = '') => src ? `<img class="cr ${cls}" src="${src}" alt="">` : `<span class="cr sig ${cls}" aria-hidden="true">${code}</span>`
  const own = () => crest(window.P.crest, 'PLA')
  // Resultado en texto: "1-0", "0-0 (4-3 pen.)"
  const score = m => `${m.gf}-${m.ga}`
  const res = m => m.pen ? `${score(m)} · pen. ${m.pen}` : score(m)
  // Números de la campaña, calculados del camino (no hace falta cargarlos)
  const sum = k => F.path.reduce((a, m) => a + m[k], 0)
  const stats = {
    pj: F.path.length,
    gf: sum('gf'), ga: sum('ga'),
    pens: F.path.filter(m => m.pen).length,
    lost: F.path.filter(m => m.gf < m.ga || (m.pen && +m.pen.split('-')[0] < +m.pen.split('-')[1])).length,
  }
  // Cuenta regresiva con estado: upcoming, live (3,5 h desde el inicio) y past. Igual que useCountdown del starter.
  const LIVE = 3.5 * 3600e3
  // Para las previews del estado "En juego": simulate(34) hace de cuenta que van 34 minutos de partido
  let shift = 0
  const simulate = min => { shift = new Date(F.iso).getTime() + min * 60e3 - Date.now() }
  // Etapa APROXIMADA desde el inicio (45' + 15' de entretiempo). No conoce descuento, alargue ni penales.
  function phase(e) {
    if (e < 47) return { label: '1er tiempo', minute: e > 45 ? "45+'" : `${Math.floor(e) + 1}'`, pct: Math.min(e, 45) / 90 }
    if (e < 62) return { label: 'Entretiempo', minute: 'ET', pct: .5 }
    if (e < 109) { const m = Math.floor(e - 62) + 46; return { label: '2do tiempo', minute: m > 90 ? "90+'" : `${m}'`, pct: Math.min(m, 90) / 90 } }
    return { label: 'Se define la final', minute: '', pct: 1, exact: true }
  }
  function countdown(cb) {
    const T = new Date(F.iso).getTime()
    const tick = () => {
      const now = Date.now() + shift, ms = T - now
      const status = ms > 0 ? 'upcoming' : (now - T < LIVE ? 'live' : 'past')
      const s = Math.max(0, Math.floor(ms / 1000))
      cb({ status, elapsed: Math.max(0, (now - T) / 6e4), d: Math.floor(s / 86400), h: pad(Math.floor(s / 3600) % 24), m: pad(Math.floor(s / 60) % 60), s: pad(s % 60) })
    }
    tick(); return setInterval(tick, 1000)
  }
  // Entrada al aparecer: agrega .in a cada [data-rv] cuando entra en pantalla (una sola vez)
  function reveal(root = document) {
    const els = root.querySelectorAll('[data-rv]')
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.15 })
    els.forEach(e => io.observe(e))
  }
  ;(function () {
    const s = document.createElement('style')
    s.textContent = `.cr{display:block;width:26px;height:26px;object-fit:contain;flex:none}
    .sig{display:grid;place-items:center;border-radius:50%;border:1.5px solid var(--gray);font-size:9px;font-weight:700;letter-spacing:.04em;color:var(--ink);background:#080c12}`
    document.head.appendChild(s)
  })()
  return { F, crest, own, score, res, stats, countdown, reveal, pad, simulate, phase }
})();
