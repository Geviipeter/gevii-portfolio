// fx.js — Animation Pack v2 (scroll-driven, additive)
(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  document.addEventListener('DOMContentLoaded', () => {

    /* ---- 1. Letter split on hero title ---- */
    const hero = document.querySelector('.hero-title');
    if (hero && !reduce) {
      const walk = (node) => {
        const frag = document.createDocumentFragment();
        node.childNodes.forEach(child => {
          if (child.nodeType === 3) {
            child.textContent.split(/(\s+)/).forEach(w => {
              if (w === '') return;
              if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
              const word = document.createElement('span'); word.className = 'split-word';
              [...w].forEach(ch => {
                const s = document.createElement('span'); s.className = 'split-char'; s.textContent = ch;
                word.appendChild(s);
              });
              frag.appendChild(word);
            });
          } else if (child.nodeType === 1) {
            if (child.tagName === 'BR') { frag.appendChild(child.cloneNode()); return; }
            const clone = child.cloneNode(false); clone.appendChild(walk(child)); frag.appendChild(clone);
          }
        });
        return frag;
      };
      hero.appendChild(walk(hero));
      hero.classList.add('is-split');
      hero.querySelectorAll('.split-char').forEach((c,i)=>c.style.setProperty('--ci',i));
    }

    /* ---- 2. Scramble-decrypt on section labels ---- */
    const glyphs = '!<>-_\\/[]{}=+*^?#0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const scramble = (el) => {
      const final = el.dataset.text || el.textContent;
      el.dataset.text = final;
      if (reduce) { el.textContent = final; return; }
      let frame = 0;
      const id = setInterval(() => {
        let out = '';
        for (let i=0;i<final.length;i++){
          if (i < frame/2) out += final[i];
          else if (final[i] === ' ') out += ' ';
          else out += glyphs[Math.floor(Math.random()*glyphs.length)];
        }
        el.textContent = out;
        if (frame/2 >= final.length){ clearInterval(id); el.textContent = final; }
        frame++;
      }, 28);
    };

    /* ---- 3. Directional reveals + label scramble via observer ---- */
    const fxMap = {
      '.about-title':'fx-left', '.about-body':'fx-right',
      '.work-preview':'fx-scale', '.testi-left':'fx-left', '.testi-right':'fx-right',
      '.contact-left':'fx-left', '.contact-form':'fx-right'
    };
    Object.entries(fxMap).forEach(([sel,cls]) =>
      document.querySelectorAll(sel).forEach(el=>el.classList.add(cls)));

    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        const t = e.target;
        t.classList.add('fx-in','visible');
        if (t.classList.contains('section-label')) { t.classList.add('scrambling'); scramble(t); }
        io.unobserve(t);
      });
    }, { threshold:.2, rootMargin:'0px 0px -60px 0px' });

    document.querySelectorAll('.fx-left,.fx-right,.fx-scale,.section-rule,.section-label')
      .forEach(el=>io.observe(el));

    /* ---- 4. Scroll progress (JS fallback if no native timeline) ---- */
    const bar = document.getElementById('progress-bar');
    const toTop = document.getElementById('to-top');
    const ring = toTop && toTop.querySelector('circle');
    const nav = document.querySelector('.nav');
    const hasNative = CSS.supports('animation-timeline','scroll()');
    let ticking = false;

    const onScroll = () => {
      const st = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? st/h : 0;
      if (bar && !hasNative) bar.style.transform = `scaleX(${p})`;
      if (ring) ring.style.strokeDashoffset = 132 * (1 - p);
      if (toTop) toTop.classList.toggle('show', st > 600);
      if (nav) nav.classList.toggle('scrolled', st > 40);
      ticking = false;
    };
    window.addEventListener('scroll', ()=>{ if(!ticking){ requestAnimationFrame(onScroll); ticking=true; } }, {passive:true});
    onScroll();

    /* ---- 5. Parallax depth (only if no native timeline) ---- */
    if (!hasNative && !reduce) {
      const layers = [
        {el:document.querySelector('.hero-visual'), r:.18},
        {el:document.querySelector('.particles'), r:.06}
      ].filter(l=>l.el);
      const px = ()=>{ const y=window.scrollY; layers.forEach(l=>l.el.style.transform=`translateY(${y*l.r}px)`); };
      window.addEventListener('scroll', ()=>requestAnimationFrame(px), {passive:true});
    }

    /* ---- 6. 3D tilt + magnetic buttons (desktop only) ---- */
    if (finePointer && !reduce) {
      document.querySelectorAll('.work-card,.service-card,.skill-card').forEach(card=>{
        card.addEventListener('mousemove', e=>{
          const r=card.getBoundingClientRect();
          const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
          card.style.transform=`perspective(900px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', ()=>{ card.style.transform=''; });
      });
      document.querySelectorAll('.btn-primary,.nav-cta').forEach(btn=>{
        btn.addEventListener('mousemove', e=>{
          const r=btn.getBoundingClientRect();
          btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.4}px)`;
        });
        btn.addEventListener('mouseleave', ()=>{ btn.style.transform=''; });
      });
    }

    /* ---- 7. Back-to-top click ---- */
    if (toTop) toTop.addEventListener('click', ()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
  });
})();