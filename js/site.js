{
const $ = s => document.querySelector(s), still = document.documentElement.classList.contains('still');
$('#motion').textContent = still ? 'Ligar animações' : 'Pausar animações';
$('#motion').onclick = () => { try { localStorage.setItem('kn-motion', still ? 'on' : 'off'); } catch {} scrollTo(0, 0); location.reload(); };
const WA = m => 'https://wa.me/5599981164294?text=' + encodeURIComponent(m);
const CLIENTS = [
  { n: 'Hotel Sertão de Patos', logo: 'i/l-hotel.jpg', p: 'Site com reserva online', url: 'https://hotelsertaodepatos.com.br' },
  { n: 'Inova Digital', logo: 'i/l-inova.jpg', p: 'Site da agência', url: 'https://www.inovadigital.pro' },
  { n: 'Geração Saúde', logo: 'i/l-geracao.jpg', p: 'Site da academia' },
  { n: 'Samária Feitosa', logo: 'i/l-samaria.jpg', p: 'Site da clínica de estética', url: 'https://samaria-feitosa.vercel.app' },
  { n: 'Karine Barbosa', logo: 'i/l-karine.svg', p: 'Site e logo da advogada' }
];
const phone = (c, x = '') => `<div class="ph ${x}"><img src="i/${c}.jpg" alt="Site no celular" loading="lazy" draggable="false"><video data-v="v/${c}.mp4" muted loop playsinline preload="none" style="position:absolute;inset:0;padding:inherit" aria-hidden="true"></video></div>`;

/* vídeos mudos: só carregam e tocam quando aparecem */
const play = v => { if (still) return; if (!v.src) v.src = v.dataset.v; v.play().catch(() => {}); };
const vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()), { threshold: .15 });
const watch = root => root.querySelectorAll('video[data-v]').forEach(v => vio.observe(v));
document.addEventListener('playing', e => { if (e.target.dataset?.v) e.target.style.opacity = 1; }, true);

/* capa: serviços girando em volta do personagem */
const ICON = {
  Site: '<rect x="2.500" y="4" width="19" height="16" rx="3.500"/><path d="M2.500 9h19M6 6.500h.01M8.500 6.500h.01"/>',
  Logo: '<path d="M12 2 18.500 10.500 12 22 5.500 10.500z"/><circle cx="12" cy="10.500" r="1.700"/>',
  Posts: '<rect x="6.500" y="2.500" width="15" height="15" rx="3.500"/><path d="M2.500 7v11a3.500 3.500 0 0 0 3.500 3.500h11"/><path d="M14 13.500s-3.500-2-3.500-4.200a1.800 1.800 0 0 1 3.500-.7 1.800 1.800 0 0 1 3.500.7c0 2.200-3.500 4.200-3.500 4.200z"/>',
  Instagram: '<circle cx="12" cy="12" r="9.500" stroke-dasharray="7 3"/><path d="M12 8v8M8 12h8"/>',
  'Vídeo': '<path d="M7 4.500v15l12.500-7.500z"/>',
  Ingressos: '<path d="M2.500 6.500h19v3.300a2.200 2.200 0 0 0 0 4.400v3.300h-19v-3.300a2.200 2.200 0 0 0 0-4.400z"/><path d="M14.500 9v.01M14.500 12v.01M14.500 15v.01"/>'
};
const SRV = [['Site', '#6D28D9', '#fff'], ['Logo', '#FAF9FD', '#6D28D9'], ['Posts', '#FFC42E', '#110A1E'], ['Instagram', '#C92468', '#fff'], ['Vídeo', '#C4F135', '#110A1E'], ['Ingressos', '#C2502C', '#fff']];
const orbit = $('#orbit');
orbit.insertAdjacentHTML('beforeend', SRV.map((v, i) => `<button class="srv" data-i="${i}" style="--t:${v[1]};--k:${v[2]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[v[0]]}</svg>${v[0]}</button>`).join(''));
const srv = [...orbit.querySelectorAll('.srv')], mas = knMascot($('#mascot')), walker = knMascot($('#walker'));
let spin = .5, slow = 1;
orbit.addEventListener('pointerover', e => { slow = e.pointerType === 'mouse' && e.target.closest('.srv') ? 0 : 1; });
orbit.addEventListener('pointerleave', () => { slow = 1; });
orbit.addEventListener('click', e => { const b = e.target.closest('.srv'); if (b) { show(+b.dataset.i); $('#servicos').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); } });
function layOrbit(t, dt) {
  const W = orbit.clientWidth, H = orbit.clientHeight, S = $('#mascot').offsetWidth, w = srv[0].offsetWidth;
  if (!still) spin += dt * .38 * slow;
  const rx = Math.min(W / 2 - w * .5 - 4, S * .98), ry = Math.min(H / 2 - w * .5 - 6, S * .43);
  srv.forEach((b, i) => {
    const a = spin + i * Math.PI / 3, z = Math.sin(a), k = .84 + z * .18;
    b.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * rx}px,${z * ry + H * .03 + Math.sin(t * 1.3 + i) * 4}px) scale(${k}) rotate(${Math.cos(a) * 7}deg)`;
    b.style.zIndex = z > 0 ? 200 + Math.round(z * 50) : 50 + Math.round(z * 40);
  });
  const j = t < mas.joy ? Math.abs(Math.sin((mas.joy - t) * 5)) * -30 : 0;
  $('#mascot').style.transform = `translate(-50%,-50%) translateY(${-H * .04 + Math.sin(t * 1.6) * 7 + j}px) rotate(${mas.x * 7}deg)`;
}
addEventListener('pointermove', e => {
  const r = $('#mascot').getBoundingClientRect(); mas.seen = performance.now();
  mas.tx = Math.max(-1, Math.min(1, (e.clientX - r.x - r.width / 2) / (innerWidth * .32))); mas.ty = Math.max(-1, Math.min(1, (e.clientY - r.y - r.height / 2) / (innerHeight * .4)));
}, { passive: true });
$('#mascot').onclick = () => { mas.joy = performance.now() / 1000 + 1.3; };

/* clientes: lista simples */
$('#done').innerHTML = CLIENTS.map(c => { const x = `<img src="${c.logo}" alt=""><b>${c.n}</b><span>${c.p}</span>`; return `<li>${c.url ? `<a href="${c.url}">${x}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></a>` : `<div>${x}</div>`}</li>`; }).join('');

/* o que você precisa: cenas de tela cheia que trocam sozinhas */
const im = p => `<img src="i/${p}.jpg" alt="" draggable="false" decoding="async">`;
const fan = (k, html, n) => `<div class="fan ${k}" ><div class="in" style="--n:${n};--s:${k === 'l' ? -24 : k === 'r' ? 24 : 10}deg;height:100%"><div class="fl" style="animation-delay:${-n * 1.7}s;height:100%">${html}</div></div></div>`;
const clip = r => `<div class="cd">${im(r)}<video data-v="v/${r}-p.mp4" muted loop playsinline preload="none" aria-hidden="true"></video></div>`;
const row = (l, c, st) => `<div class="mq ${c}" style="${st}">${[...l, ...l, ...l, ...l].map(im).join('')}</div>`;
const FEED = ['p1', 'p2', 'p3', 'p4', 'r1', 'p6', 'p7', 'p5', 'p8'];
const NEEDS = [
  { k: 'Site', c: '#6D28D9', f: '#fff', t: 'Explica seu negócio e leva o cliente até seu WhatsApp. Com reserva, agenda ou catálogo.', a: fan('l', phone('inova'), 1) + fan('r', phone('karine'), 2) + fan('m', phone('hotel'), 0) },
  { k: 'Logo', c: '#FAF9FD', f: '#110A1E', t: 'Sua marca criada do zero, com cores e letras definidas. Pronta pra fachada e pro Instagram.', a: '<svg class="kn" viewBox="0 -8 146 130" aria-hidden="true"><clipPath id="kc2"><path d="M-10 0H150V120H-10z"/></clipPath><g clip-path="url(#kc2)" fill="none" stroke="#110A1E" stroke-width="10"><path class="s" pathLength="1" d="M5 0V120"/><path class="s" pathLength="1" d="M5 66L52 0"/><path class="s" pathLength="1" d="M22 54L56 120"/><path class="s" pathLength="1" d="M76 120V0L128 120V28"/></g><path class="d" fill="#7C3AED" fill-rule="evenodd" d="M128 37 141 13 128-5 115 13zM131.100 13a3.100 3.100 0 1 0-6.200 0 3.100 3.100 0 1 0 6.200 0z"/></svg>' },
  { k: 'Posts', c: '#FFC42E', f: '#110A1E', t: 'Posts, carrosséis e stories no mesmo estilo, com cara de empresa séria.', a: '<div class="tilt">' + row(['p1', 'p2', 'p3', 'p4'], '', 'top:0') + row(['p5', 'p7', 'p6', 'p8'], 'b', 'top:51%') + '</div>' },
  { k: 'Instagram', c: '#C92468', f: '#fff', t: 'Seu perfil cuidado todo mês: o que postar, artes, legendas e roteiros.', a: fan('m', `<div class="ph"><div class="feed"><div><ul>${[...FEED, ...FEED].map(p => `<li>${im(p)}</li>`).join('')}</ul></div></div></div>`, 0) },
  { k: 'Vídeo', c: '#C4F135', f: '#110A1E', t: 'Reels e stories gravados no seu negócio ou feitos em animação.', a: fan('l', clip('r2'), 1) + fan('r', clip('r3'), 2) + fan('m', clip('r1'), 0) },
  { k: 'Ingressos', c: '#C2502C', f: '#fff', t: 'Sua festa vendendo ingresso online, com Pix e QR Code na portaria.', a: [['-116%,9%', -15, 1], ['16%,9%', 15, 2], ['-50%,0', 3, 0]].map(([p, r, n]) => `<div class="tw t${n}" style="left:50%;top:2%;height:100%;transform:translate(${p}) rotate(${r}deg)"><div class="in" style="--n:${n};--s:${r * 2}deg;height:100%"><img class="tkt fl" style="position:static;animation-delay:${-n * 1.6}s" src="i/ticket.webp" alt="" draggable="false"></div></div>`).join('') }
];
const need = $('#servicos'), opts = $('#opts');
$('#scenes').innerHTML = NEEDS.map((n, i) => `<div class="sc" id="s${i}" role="tabpanel" aria-labelledby="n${i}" style="--c:${n.c};--k:${n.f}"><div class="tx"><h3 aria-label="${n.k}">${[...n.k].map((l, j) => `<b aria-hidden="true" style="--n:${j}">${l}</b>`).join('')}</h3><p>${n.t}</p><a class="btn" href="${WA(`Oi, KN! Vim pelo site e quero saber sobre: ${n.k}.`)}"><svg><use href="#wa"/></svg>Quero isso</a></div><div class="art" aria-hidden="true">${n.a}</div></div>`).join('');
opts.innerHTML = NEEDS.map((n, i) => `<button role="tab" id="n${i}" aria-controls="s${i}"><i></i>${n.k}</button>`).join('');
const scs = [...document.querySelectorAll('.sc')], tabs = [...opts.children]; let cur = -1, seen = false, held = still, gone, near = false;
const clips = () => scs.forEach((s, i) => s.querySelectorAll('video').forEach(v => i === cur && seen ? play(v) : v.pause()));
function show(i) {
  if (i === cur) return; const s = scs[i], n = NEEDS[i], r = tabs[i].getBoundingClientRect(), q = need.getBoundingClientRect();
  clearTimeout(gone); scs.forEach((x, k) => { x.classList.remove('on', 'was'); x.inert = k !== i; if (k === cur) x.classList.add('was'); });
  if (cur >= 0) { s.style.setProperty('--x', Math.max(20, Math.min(q.width - 20, r.x + r.width / 2)) + 'px'); s.style.setProperty('--y', r.y - q.y + r.height / 2 + 'px'); }
  s.offsetWidth; s.classList.add('on'); cur = i; gone = setTimeout(() => scs.forEach(x => x.classList.remove('was')), 1200);
  need.style.setProperty('--nf', n.f); document.body.style.setProperty('--sv', n.c);
  tabs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  opts.scrollTo({ left: tabs[i].offsetLeft - (opts.clientWidth - tabs[i].offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' }); clips();
}
const state = () => { need.classList.toggle('go', seen && !held && !need.press); need.classList.toggle('held', held); $('#hold').setAttribute('aria-label', held ? 'Voltar a trocar sozinho' : 'Pausar a troca automática'); };
opts.addEventListener('animationend', e => { if (e.animationName === 'run') show((cur + 1) % 6); });
opts.onclick = e => { const b = e.target.closest('button'); if (b) show(tabs.indexOf(b)); };
opts.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); show((cur + d + 6) % 6); tabs[cur].focus(); };
$('#hold').onclick = () => { held = !held; state(); };
new IntersectionObserver(es => { const e = es.at(-1), was = seen; seen = e.intersectionRatio >= .55; state(); clips(); if (was || e.intersectionRatio) near = true; if (near && !e.intersectionRatio) { near = false; show(0); } }, { threshold: [0, .02, .55] }).observe(need);
let sw = null;
$('#scenes').addEventListener('pointerdown', e => { sw = { x: e.clientX, y: e.clientY }; need.press = true; state(); });
const lift = e => { if (!sw) return; const d = e.clientX - sw.x, y = e.clientY - sw.y; sw = null; need.press = false; state(); if (e.type === 'pointerup' && Math.abs(d) > 45 && Math.abs(d) > Math.abs(y)) show((cur - Math.sign(d) + 6) % 6); };
addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
show(0); state();

/* reels */
const REELS = [['r1', 'Apresentação da KN', '49 segundos'], ['r2', 'Por que ter um site', '23 segundos'], ['r3', 'Hotel Sertão de Patos', '23 segundos']];
$('#reels').innerHTML = REELS.map(r => `<button data-r="${r[0]}"><span><img src="i/${r[0]}.jpg" alt="" loading="lazy"><video data-v="v/${r[0]}-p.mp4" muted loop playsinline preload="none" aria-hidden="true"></video></span><b>${r[1]}</b><small>${r[2]}</small></button>`).join('');
watch($('#reels'));
const dlg = $('#player'), pv = dlg.querySelector('video');
$('#reels').onclick = e => { const b = e.target.closest('button'); if (!b) return; pv.poster = `i/${b.dataset.r}.jpg`; pv.src = `v/${b.dataset.r}.mp4`; dlg.showModal(); pv.play().catch(() => {}); };
$('#close').onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close(); }; dlg.onclose = () => { pv.pause(); pv.removeAttribute('src'); pv.load(); };

/* posts */
const strip = $('#strip');
strip.innerHTML = '<div>' + ['p1', 'p2', 'p3'].map(p => `<img src="i/${p}.jpg" alt="Post da KN" width="720" height="900" loading="lazy">`).join('') + '</div>' + ['p7', 'p4', 'p5', 'p8', 'p6'].map(p => `<div><img src="i/${p}.jpg" alt="Arte da KN" loading="lazy"></div>`).join('');
$('#pl').onclick = () => strip.scrollBy({ left: -strip.clientWidth * .7, behavior: 'smooth' }); $('#pr').onclick = () => strip.scrollBy({ left: strip.clientWidth * .7, behavior: 'smooth' });

/* pedido */
const ITEMS = ['Site', 'Logo', 'Posts', 'Cuidar do Instagram', 'Vídeo', 'Venda de ingressos']; let picked = new Set(['Site']);
$('#chips').innerHTML = ITEMS.map((x, i) => `<button type="button" id="c${i}">${x}</button>`).join('');
const order = () => {
  const l = ITEMS.filter(x => picked.has(x)).map(x => x.toLowerCase()), biz = $('#biz').value.trim();
  const list = l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l.at(-1) : l[0];
  const m = `Oi, KN! Vim pelo site.\n${biz ? `Meu negócio é ${biz}. ` : ''}${list ? `Preciso de: ${list}.` : 'Quero conversar sobre um projeto.'}\nMe manda um orçamento?`;
  $('#bub').textContent = m; $('#send').href = WA(m); [...$('#chips').children].forEach((b, i) => b.setAttribute('aria-pressed', picked.has(ITEMS[i])));
};
$('#chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = b.textContent; picked.has(x) ? picked.delete(x) : picked.add(x); order(); };
$('#biz').oninput = order;
window.claude?.hot?.snapshot?.(() => ({ p: [...picked], b: $('#biz').value }));
window.claude?.hot?.ready?.(d => { if (d?.p) { picked = new Set(d.p); $('#biz').value = d.b || ''; order(); } });
order();

/* final: KN em metal e o personagem caindo no lugar do bico da logo */
const big = $('#knbig'), foot = $('footer'), nib = knMascot($('#nib')), bigM = { x: 0, y: 0 }; let bigMetal = null, land = 0, hop = -9, joyed = false;
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); bigMetal = knMetal(big.querySelector('canvas'), 'i/kn_n.png', 'i/kn_a.png', bigM, ok => big.classList.toggle('live', ok)); } }, { rootMargin: '900px' }).observe(foot);
new IntersectionObserver(e => { const r = e[0].intersectionRatio; if (r > .55 && !land) { land = performance.now() / 1000; joyed = false; } if (!r) land = 0; }, { threshold: [0, .57] }).observe(big);
big.onclick = () => { const t = performance.now() / 1000; if (t - hop > .9) { hop = t; nib.joy = t + 1.4; } };
const spring = (x, f, d) => x <= 0 ? 0 : 1 - Math.exp(-d * x) * Math.cos(f * 6.283 * x);
function frameFoot(t) {
  const W = big.clientWidth, a = still ? 9 : land ? t - land : 0, up = spring(a, .9, 4.2);
  bigM.x = still ? 0 : nib.x * .8; bigM.y = nib.y * .6; if (bigMetal) bigMetal.draw(still ? 2 : t);
  const tilt = `translateY(${(1 - up) * 46}%) rotateX(${(1 - up) * -38 - nib.y * 5}deg) rotateY(${nib.x * 11}deg)`;
  big.children[0].style.transform = big.children[1].style.transform = tilt;
  // queda com quique, amassando no impacto
  // nasce no espaço vazio acima do KN (nunca em cima do pedido) e só aparece quando começa a cair
  let y = 0, q = 0, rot = 0, sz = 1; const b = a - .55, room = big.offsetTop + big.clientHeight * .138 + parseFloat(getComputedStyle($('#pedido')).paddingBottom) * .55 - $('#nib').offsetHeight * .4;
  if (b < .5) { const p = Math.max(0, b / .5); y = -(1 - p * p) * room; rot = (1 - p) * -200; sz = Math.min(1, p * 2.4); }
  else { let u = b - .5, h = W * .3, d = .52; for (let i = 0; i < 3 && u > 0; i++) { if (u < d) { y = -h * 4 * (u / d) * (1 - u / d); q = Math.max(0, 1 - u / .13) * (.3 - i * .09); u = 0; break; } u -= d; h *= .32; d *= .6; } if (!joyed && b > .55) { joyed = true; nib.joy = t + 1.5; } }
  const k = (t - hop) / .8; if (k > 0 && k < 1.2) { if (k < 1) { y -= W * .36 * 4 * k * (1 - k); rot += k * k * (3 - 2 * k) * 360; } else q = Math.max(q, (1.2 - k) * 1.3); }
  if (y === 0) y = Math.sin(t * 1.7) * W * .006;
  $('#nib').style.transform = `translate(${nib.x * W * .012}px,${y}px) rotate(${rot + nib.x * 6}deg) scale(${(1 + q) * sz},${(1 - q) * sz})`; $('#nib').style.visibility = b > 0 ? 'visible' : 'hidden';
  if (performance.now() - mas.seen > 2500) { nib.tx = Math.sin(t * .8) * .8; nib.ty = Math.sin(t * .55) * .4; } else { const r = big.getBoundingClientRect(); nib.tx = Math.max(-1, Math.min(1, (ptr.x - r.x - r.width * .94) / (innerWidth * .4))); nib.ty = Math.max(-1, Math.min(1, (ptr.y - r.y - r.height * .14) / (innerHeight * .4))); }
  nib.frame(still ? 2 : t);
}
const ptr = { x: 0, y: 0 }; for (const n of ['pointermove', 'pointerdown']) addEventListener(n, e => { ptr.x = e.clientX; ptr.y = e.clientY; mas.seen = performance.now(); }, { passive: true });

/* o vidro do topo troca a cor do texto conforme o que passa atrás */
const zones = [...document.querySelectorAll('main > section')];
const tone = () => { let light = false; for (const z of zones) { const r = z.getBoundingClientRect(); if (r.top <= 38 && r.bottom > 38) { light = z === need ? NEEDS[cur].f !== '#fff' : z.id === 'como'; break; } } if (light !== tone.v) { tone.v = light; top_.classList.toggle('lt', light); top_.style.setProperty('--ht', light ? '#110A1E' : '#fff'); } };

/* laço único de animação, só mexe no que está na tela */
const how = $('.path'), top_ = $('#top'), hero = $('.hero'); let last = 0, slowN = 0, count = 0;
function frame(now) {
  // computador mais fraco: alivia o metal e o desfoque do vidro
  if (last && !document.hidden) { count++; if (now / 1000 - last > .03) slowN++; if (count === 90) { if (slowN > 45 && knMetal.lite < 2) { knMetal.lite++; document.documentElement.classList.add('lite'); } count = slowN = 0; } }
  const t = now / 1000, dt = Math.min(.05, t - last); last = t; const sy = scrollY, vh = innerHeight;
  tone(); if (foot.getBoundingClientRect().top < vh + 60) frameFoot(t);
  if (sy < hero.offsetHeight) {
    if (now - mas.seen > 2500) { mas.tx = Math.sin(t * .8) * .7; mas.ty = Math.sin(t * .5) * .35; }
    mas.frame(still ? 2 : t); layOrbit(still ? 0 : t, dt);
  }
  const h = how.getBoundingClientRect();
  if (h.top < vh && h.bottom > 0) { const p = still ? 1 : Math.max(0, Math.min(1, (vh * .72 - h.top) / (h.height + vh * .22))); how.style.setProperty('--p', p.toFixed(4)); walker.tx = p < 1 ? .8 : 0; walker.ty = .3; if (p === 1 && !walker.done) { walker.done = 1; walker.joy = t + 2; } if (p < .9) walker.done = 0; walker.frame(still ? 2 : t); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
}
