// Videos: el highlight se reproduce en el lugar (YouTube sin cookies) y los reels abren Instagram.
window.VD={
  play(box){const h=HL;if(box.querySelector('iframe'))return
    box.insertAdjacentHTML('beforeend',`<iframe src="https://www.youtube-nocookie.com/embed/${h.yt}?autoplay=1&rel=0&modestbranding=1" title="${h.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;z-index:6"></iframe>`)},
  bind(sel){document.querySelectorAll(sel).forEach(b=>b.addEventListener('click',()=>VD.play(b.closest('[data-hl]'))))},
  reveal(root,cls='in',th=.15){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){root.classList.add(cls);io.disconnect()}},{threshold:th});io.observe(root)}
}
