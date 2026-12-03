// Íconos, crédito del desarrollador y estilos compartidos (no son datos del jugador)
window.IG='<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
window.PLAY='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
// Crédito del desarrollador: va igual en todas las landings (logo de Sportfolio)
window.DEV='<span class="dev">Desarrollo Web<a href="https://matiasgunsett.netlify.app/sportfolio" target="_blank" rel="noopener" aria-label="Sportfolio Web"><img src="img/logo_sport_dark.webp" alt="Sportfolio Web"></a></span>';
(function(){const s=document.createElement('style');s.textContent='.dev{display:inline-flex;flex-direction:column;font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:rgba(13,23,48,.45)}.dev img{display:block;width:85px;height:auto;margin:0 2px;padding-top:4px}.dev a{color:#2D5A47;font-size:14px;text-decoration:none;margin-left:2px;transition:color .3s}.dev a svg{display:inline-block;vertical-align:middle}@media (hover:hover){.dev a:hover{opacity:.7}}body{display:flex;flex-direction:column;min-height:100vh}.pre{flex:1;min-height:200px;background:var(--bg);display:grid;place-items:center;color:#17285a33;font-size:11px;letter-spacing:.3em;text-transform:uppercase}';document.head.appendChild(s)})();
// Logos que faltan (medio o agencia sin imagen): se reemplazan por sus iniciales en un círculo con el mismo tamaño.
addEventListener('load',()=>{const P=window.P||{},names=[...(P.press||[]).map(p=>p.medio),...(P.reps||[]).map(r=>r.n)].filter(Boolean)
 const ini=n=>{const w=n.split(/\s+/);return w.length>1?w.map(x=>x[0]).join('').slice(0,3).toUpperCase():n.slice(0,4).toUpperCase()}
 document.querySelectorAll('img').forEach(im=>{if(im.getAttribute('src'))return
  let el=im.parentElement,n;while(el&&!n){n=names.find(x=>el.textContent.includes(x));el=el.parentElement}
  if(!n||getComputedStyle(im).position==='absolute'){im.remove();return}
  const cs=getComputedStyle(im),s=document.createElement('span');s.className=im.className;s.setAttribute('aria-hidden','true');s.textContent=ini(n)
  Object.assign(s.style,{display:'inline-grid',placeItems:'center',width:cs.width,height:cs.height,flex:'none',borderRadius:'50%',background:'#1a2130',border:'1px solid #c9a84c55',color:'#C9A84C',font:'700 '+Math.max(9,Math.min(16,parseFloat(cs.width)/3.2))+'px/1 var(--cond)',letterSpacing:'.04em',opacity:cs.opacity});im.replaceWith(s)})})
