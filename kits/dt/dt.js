// Ayudas de los diseños propios del kit DT (Filosofía, Palmarés, Staff y Gestión).
// No son datos del entrenador: las ideas, títulos y el staff salen de player.js.
window.DT = {
  reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
  // Agrega .in a cada elemento cuando entra en pantalla (una sola vez)
  reveal(sel = '[data-rv]', th = 0.2) {
    const els = [...document.querySelectorAll(sel)]
    if (DT.reduce) { els.forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: th })
    els.forEach(e => io.observe(e))
  },
  // Cuenta hacia arriba los [data-to] de un contenedor al aparecer
  count(root) {
    const run = () => root.querySelectorAll('[data-to]').forEach(el => {
      const raw = el.dataset.to, to = parseFloat(raw), dec = (raw.split('.')[1] || '').replace(/\D/g, '').length, suf = raw.replace(/[\d.]/g, '')
      if (DT.reduce || isNaN(to)) { el.textContent = raw; return }
      const t0 = performance.now(), d = 1200
      const f = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = (to * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(f) }
      requestAnimationFrame(f)
    })
    if (DT.reduce) return run()
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { run(); io.disconnect() } }, { threshold: 0.3 }); io.observe(root)
  },
  icon(n) {
    const s = { trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/>', ticket: '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4V7z"/><path d="M14 7v10" stroke-dasharray="2 2"/>', academy: '<path d="M3 9l9-5 9 5-9 5-9-5z"/><path d="M7 11v5c3 2 7 2 10 0v-5M21 9v5"/>' }[n] || ''
    return `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`
  },
  // Pizarra táctica en SVG. Cancha horizontal de 105 x 68 que ataca hacia la derecha.
  // type: posesion | presion | estructura | linea343. vertical: true la gira para mobile.
  board(type, { vertical = false, labels = true } = {}) {
    const F = {
      estructura: { p: [[6, 34], [24, 10], [21, 26], [21, 42], [24, 58], [40, 25], [40, 43], [58, 11], [56, 34], [58, 57], [77, 34]],
        a: [[1, 44, 20], [4, 44, 48], [7, 74, 6], [9, 74, 62]], tag: '4-2-3-1 → 3-2-5' },
      linea343: { p: [[6, 34], [22, 16], [20, 34], [22, 52], [42, 6], [40, 25], [40, 43], [42, 62], [66, 12], [71, 34], [66, 56]],
        a: [[4, 60, 4], [7, 60, 64]], tag: '3-4-3' },
      posesion: { p: [[6, 34], [24, 10], [20, 27], [20, 41], [24, 58], [38, 30], [42, 44], [58, 14], [57, 34], [60, 55], [78, 30]],
        pass: [0, 2, 5, 8, 7, 10], tag: 'Salida limpia' },
      presion: { p: [[14, 34], [46, 12], [44, 28], [44, 40], [46, 56], [60, 26], [60, 44], [76, 12], [74, 34], [76, 56], [88, 30]],
        a: [[8, 88, 22], [10, 92, 34], [7, 86, 16]], zone: [70, 6, 33, 56], ball: [93, 24], tag: 'Bloque alto' },
    }[type]
    const W = 105, H = 68, tr = ([x, y]) => vertical ? [H - y, W - x] : [x, y], vw = vertical ? H : W, vh = vertical ? W : H
    const L = (x1, y1, x2, y2, c) => { const [a, b] = tr([x1, y1]), [d, e] = tr([x2, y2]); return `<line x1="${a}" y1="${b}" x2="${d}" y2="${e}" class="${c}"/>` }
    const R = (x, y, w, h, c) => { const [a, b] = tr([x, y]), [d, e] = tr([x + w, y + h]); return `<rect x="${Math.min(a, d)}" y="${Math.min(b, e)}" width="${Math.abs(d - a)}" height="${Math.abs(e - b)}" class="${c}"/>` }
    const C = (x, y, r, c, s = '') => { const [a, b] = tr([x, y]); return `<circle cx="${a}" cy="${b}" r="${r}" class="${c}" ${s}/>` }
    let g = R(0, 0, W, H, 'pl') + L(52.5, 0, 52.5, H, 'pl') + C(52.5, 34, 9.15, 'pl') + R(0, 13.85, 16.5, 40.3, 'pl') + R(88.5, 13.85, 16.5, 40.3, 'pl') + R(0, 24.85, 5.5, 18.3, 'pl') + R(99.5, 24.85, 5.5, 18.3, 'pl')
    if (F.zone) g += R(...F.zone, 'zn')
    if (F.pass) for (let i = 0; i < F.pass.length - 1; i++) { const a = F.p[F.pass[i]], b = F.p[F.pass[i + 1]]; g += `<g style="--d:${i * 0.18}s">${L(a[0], a[1], b[0], b[1], 'ps')}</g>` }
    ;(F.a || []).forEach(([i, x, y], k) => { const [a, b] = F.p[i]; g += `<g style="--d:${0.5 + k * 0.12}s">${L(a, b, x, y, 'ar')}</g>` })
    if (F.ball) g += C(F.ball[0], F.ball[1], 1.6, 'bl')
    F.p.forEach((p, i) => { g += `<g class="pg" style="--d:${i * 0.04}s">${C(p[0], p[1], 2.6, i ? 'p' : 'p gk')}</g>` })
    return `<svg class="board" viewBox="-2 -2 ${vw + 4} ${vh + 4}" role="img" aria-label="Pizarra: ${F.tag}"><defs><marker id="ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L6 3L0 6z" fill="var(--acc2)"/></marker></defs>${g}</svg>`
  },
  boardCSS: `.board{display:block;width:100%;height:auto;overflow:visible}
.board .pl{fill:none;stroke:#f7f4ee2e;stroke-width:.35}
.board .zn{fill:#c41e2a26;stroke:#c41e2a88;stroke-width:.35;stroke-dasharray:1.2 1}
.board .p{fill:var(--acc);stroke:var(--ink);stroke-width:.5}.board .gk{fill:var(--acc2)}
.board .bl{fill:var(--ink)}
.board .ps{stroke:var(--acc2);stroke-width:.45;stroke-dasharray:1.4 1}
.board .ar{stroke:var(--acc2);stroke-width:.55;marker-end:url(#ah)}
.board g{transition:opacity .6s var(--ease) var(--d,0s),transform .6s var(--ease) var(--d,0s)}
.board .pg{transform-box:fill-box;transform-origin:center}
.anim .board g{opacity:0}.anim .board .pg{transform:scale(.3)}
.anim.in .board g{opacity:1}.anim.in .board .pg{transform:none}
@media (prefers-reduced-motion:reduce){.anim .board g{opacity:1}.anim .board .pg{transform:none}}`,
}
;(function () { const s = document.createElement('style'); s.textContent = DT.boardCSS; document.head.appendChild(s) })()
