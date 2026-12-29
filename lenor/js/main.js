{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), out = t => 1 - Math.pow(1 - t, 3), mix = (a, b, t) => a + (b - a) * t;
const T = { open: 'Open', play: 'Play', flip: 'Flip through it', prev: 'Previous', next: 'Next', close: 'Close' };
const of = f => POSTERS.filter(p => p.f === f), byN = Object.fromEntries(POSTERS.map(p => [p.n, p]));
const poster = (p, big) => `<button class="po" data-n="${p.n}" data-cur="open" aria-label="${p.t}"><img src="img/p${p.n}${big ? '' : '_s'}.webp" alt="${p.t}" loading="lazy" decoding="async"></button>`;

/* ---------- build ---------- */
$('#svc').innerHTML = SERVICES.map((s, i) => `<li><button data-i="${i}"></button><p></p></li>`).join('');
$('#props').innerHTML = SERVICES.map(s => `<div class="${s.w ? 'w' : ''}">${s.v.map(v => `<img src="${v}.webp" alt="" loading="lazy">`).join('')}</div>`).join('');

const edu = of('edu').filter(p => p.n !== 54), wall = $('#wall'), NR = 4;
wall.innerHTML = Array.from({ length: NR }, (_, r) => { const a = edu.filter((_, i) => i % NR === r); return `<div>${[...a, ...a.slice(0, 5)].map(p => poster(p)).join('')}</div>`; }).join('');
$('.fan').innerHTML = of('food').map(p => poster(p)).join('');
$('.gates').innerHTML = of('gym').map(p => poster(p, 1)).join('');
$('.sky').innerHTML = of('estate').map(p => poster(p)).join('');
$('.smile').innerHTML = of('clinic').map(p => poster(p)).join('');
const TRIP = 13;
$('.track').innerHTML = `<svg aria-hidden="true"><path/></svg><svg class="fly" aria-hidden="true"><g><path d="M22 0 L4 5 L-7 19 L-12 19 L-7 5 L-17 4 L-22 10 L-26 10 L-23 0 L-26 -10 L-22 -10 L-17 -4 L-7 -5 L-12 -19 L-7 -19 L4 -5Z"/></g></svg>` + of('travel').slice(0, TRIP).map(p => poster(p)).join('') + `<button class="all" data-shelf="travel"></button>`;

$('#stage').innerHTML = VIDEOS.map(v => `<button data-id="${v.id}" data-k="${v.k}" data-cur="play"><span class="in"><img src="vid/${v.id}.webp" alt="" loading="lazy"><video muted loop playsinline preload="none"></video><u></u></span><em></em></button>`).join('');
$('#books').innerHTML = DECKS.map((d, i) => `<div class="bk${d.wide ? ' wide' : ''}"><button class="vol" data-deck="${i}" data-cur="open"><span><img alt="" loading="lazy"></span></button><div><small></small><h3></h3><p></p><div class="pal" aria-hidden="true">${d.bar.map(([c, n]) => `<i style="background:${c};--n:${n}"></i>`).join('')}</div><button class="btn" data-deck="${i}"></button></div></div>`).join('');
$('#needs').innerHTML = NEEDS.map((_, i) => `<button type="button" aria-pressed="false" data-need="${i}"></button>`).join('');

/* ---------- words ---------- */
const FIRST = VIDEOS.findIndex(v => v.id === 'ferrari');
let kind = '', cur = FIRST;
SERVICES.forEach((s, i) => { const li = $('#svc').children[i]; li.children[0].textContent = s.t; li.children[1].textContent = s.l; });
$$('[data-subs]').forEach(b => { const f = b.dataset.subs, F = FIELDS[f]; b.innerHTML = Object.entries(F.subs || {}).map(([k, t]) => `<button data-shelf="${f}" data-sub="${k}">${t} ${POSTERS.filter(p => p.f === f && p.s === k).length}</button>`).join('') + `<button data-shelf="${f}" aria-pressed="true">See all ${of(f).length}</button>`; });
$('.track .all').textContent = `See all ${of('travel').length}`;
$('#kinds').innerHTML = [['', 'All'], ...Object.entries(KINDS)].map(([k, t]) => `<button data-kind="${k}" aria-pressed="${k === kind}">${t}</button>`).join('');
$$('#stage button').forEach((b, i) => { b.setAttribute('aria-label', VIDEOS[i].t); $('u', b).textContent = VIDEOS[i].s + ' s'; });
DECKS.forEach((d, i) => { const b = $('#books').children[i]; $('small', b).textContent = d.k; $('h3', b).textContent = d.t; $('p', b).textContent = d.l; $('.btn', b).textContent = T.flip; const im = $('img', b); im.src = `deck/${d.cover || d.pages[0]}.webp`; im.alt = d.t; $('.vol', b).setAttribute('aria-label', d.t); });
NEEDS.forEach((n, i) => $('#needs').children[i].textContent = n);
$('#who').placeholder = 'Example: Downtown Café';
$$('[data-go="-1"]').forEach(b => b.setAttribute('aria-label', T.prev)); $$('[data-go="1"]').forEach(b => b.setAttribute('aria-label', T.next)); $$('.x').forEach(b => b.setAttribute('aria-label', T.close));

/* ---------- contact ---------- */
function write() {
  const n = $$('#needs [aria-pressed=true]').map(b => b.textContent), who = $('#who').value.trim();
  const m = ['Hi LENOR', who && `Brand: ${who}`, n.length ? `We need: ${n.join(', ')}` : 'We’d like to work with you'].filter(Boolean).join('\n');
  $('#msg').textContent = m; $('#send').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
}
$('#phones').innerHTML = PHONES.map(p => `<li><a href="tel:${p.replace(/ /g, '')}">${p}</a><button type="button" data-tel="${p}" aria-label="Copy ${p}">Copy</button></li>`).join(''); $('#who').oninput = write; $('#ask').onsubmit = e => e.preventDefault();
$('#needs').onclick = e => { const b = e.target.closest('button'); if (b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); write(); } };
$('#phones').onclick = async e => { const b = e.target.closest('button'); if (!b) return; try { await navigator.clipboard.writeText(b.dataset.tel.replace(/ /g, '')); b.textContent = 'Copied'; } catch (x) { getSelection().selectAllChildren(b.previousSibling); } setTimeout(() => b.textContent = 'Copy', 1800); };

/* ---------- windows ---------- */
$$('dialog').forEach(d => { d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); d.addEventListener('close', () => { if (!$('dialog[open]')) root.style.overflow = ''; }); });
const show = d => { if (!d.open) d.showModal(); root.style.overflow = 'hidden'; };
const swipe = (el, go) => { let x = null, y; el.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; }); el.addEventListener('pointerup', e => { if (x === null) return; const d = e.clientX - x; if (Math.abs(d) > 46 && Math.abs(d) > Math.abs(e.clientY - y)) go(d < 0 ? 1 : -1); x = null; }); };
const keys = (d, go) => { d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go((e.key === 'ArrowRight') ? 1 : -1); } }); d.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); }); };

let set = [], at = 0;
const light = $('#light'), li = $('#light>img');
function pic(dir, from) {
  const p = byN[set[at]]; li.src = `img/p${p.n}.webp`; li.alt = p.t; $('#light>p').textContent = `${p.t}  |  ${FIELDS[p.f].t}`;
  [1, -1].forEach(k => new Image().src = `img/p${set[(at + k + set.length) % set.length]}.webp`);
  if (calm) return;
  const go = () => { const r = li.getBoundingClientRect(); if (from && r.width) li.animate([{ transform: `translate(${from.left + from.width / 2 - r.left - r.width / 2}px,${from.top + from.height / 2 - r.top - r.height / 2}px) scale(${from.width / r.width})` }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' }); else if (dir) li.animate([{ transform: `perspective(1400px) translateX(${dir * 90}px) rotateY(${dir * -26}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  li.complete ? go() : li.addEventListener('load', go, { once: true });
}
window.openPosters = (list, n, from) => { set = list; at = Math.max(0, list.indexOf(n)); show(light); pic(0, from); };
const step = d => { at = (at + d + set.length) % set.length; pic(d); }; keys(light, step); swipe(light, step);

const shelf = $('#shelf'); let sf = '', ss = '';
function fill() {
  const F = FIELDS[sf], l = POSTERS.filter(p => p.f === sf && (!ss || p.s === ss)); $('#st').textContent = F.t;
  $('.chips', shelf).innerHTML = F.subs ? [['', 'All'], ...Object.entries(F.subs)].map(([k, t]) => `<button data-s="${k}" aria-pressed="${k === ss}">${t}</button>`).join('') : '';
  $('.grid', shelf).innerHTML = l.map(p => poster(p)).join('');
  if (!calm) $$('.grid .po', shelf).slice(0, 24).forEach((e, i) => e.animate([{ transform: 'translateY(60px) rotate(2deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: i * 22, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  shelf.scrollTop = 0;
}
shelf.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { ss = b.dataset.s; fill(); } });

const film = $('#film'), fv = $('#film video'); let fi = 0, order = [];
function roll() { const v = VIDEOS[order[fi]]; fv.poster = `vid/${v.id}.webp`; fv.src = `vid/${v.id}.mp4`; $('#film>p').textContent = v.t; fv.play().catch(() => {}); }
const reel = d => { fi = (fi + d + order.length) % order.length; roll(); };
film.addEventListener('close', () => { fv.pause(); fv.removeAttribute('src'); fv.load(); });
film.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) reel(+b.dataset.go); });

const deck = $('#deck'), under = $('.under'), leaf = $('.leaf'); let D, pg = 0, busy = false;
const src = i => `deck/${D.pages[i]}.webp`, num = () => { $('.ctl span').textContent = `${pg + 1} / ${D.pages.length}`; $$('.ctl .ar').forEach(b => b.style.visibility = D.pages.length > 1 ? '' : 'hidden'); };
function turn(d) {
  const n = D.pages.length, to = pg + d; if (busy || to < 0 || to >= n) return;
  const im = new Image(); im.src = src(to); busy = true;
  im.decode().catch(() => {}).then(() => {
    const a = 'none', b = 'rotateY(-104deg)';
    leaf.style.visibility = 'visible';
    if (d > 0) { leaf.src = src(pg); under.src = src(to); } else { leaf.src = src(to); }
    // the leaf turns only over the drawn page, whose edge differs from the box when the picture is letterboxed
    const r = leaf.getBoundingClientRect(), k = Math.min(r.width / im.naturalWidth, r.height / im.naturalHeight), gap = (r.width - im.naturalWidth * k) / 2; leaf.style.transformOrigin = `${gap}px 50%`;
    pg = to; num();
    const end = () => { under.src = src(pg); leaf.style.visibility = 'hidden'; busy = false; if (pg + 1 < n) new Image().src = src(pg + 1); };
    if (calm) return end();
    leaf.animate(d > 0 ? [{ transform: a, filter: 'brightness(1)' }, { transform: b, filter: 'brightness(.45)' }] : [{ transform: b, filter: 'brightness(.45)' }, { transform: a, filter: 'brightness(1)' }], { duration: 780, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'both' }).finished.then(x => { x.cancel(); end(); });
  });
}
keys(deck, turn); swipe($('.desk'), turn);

document.addEventListener('click', e => {
  const t = e.target.closest('[data-n],[data-shelf],[data-deck]'); if (!t) return;
  if (t.dataset.n) {
    const n = +t.dataset.n, g = t.closest('.gates');
    if (g && !t.classList.contains('at')) { gate(t); return; }
    const scope = t.closest('#shelf') ? $$('.po', shelf).map(b => +b.dataset.n) : of(byN[n].f).map(p => p.n);
    openPosters(scope, n, $('img', t).getBoundingClientRect());
  } else if (t.dataset.shelf) { sf = t.dataset.shelf; ss = t.dataset.sub || ''; show(shelf); fill(); }
  else { D = DECKS[t.dataset.deck]; pg = 0; $('#dt').textContent = D.t; under.src = src(0); num(); show(deck); if (D.pages[1]) new Image().src = src(1); if (!calm) $('.desk').animate([{ transform: 'perspective(1600px) rotateX(24deg) translateY(120px) scale(.8)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
});
const gates = $$('.gates .po'), gate = b => gates.forEach(g => g.classList.toggle('at', g === b)); gate(gates[0]);
if (matchMedia('(hover:hover)').matches) gates.forEach(g => g.addEventListener('pointerenter', () => { if (!root.classList.contains('slim')) gate(g); }));

/* ---------- video stage ---------- */
const stage = $('#stage'), cards = $$('#stage button'), seen = () => cards.filter(b => !b.hidden);
function caption() { const v = VIDEOS[cur]; $('#now h3').textContent = v.t; $('#now p').textContent = v.l; $('#videos').style.setProperty('--c', v.c); }
function center(i, jump) { const b = cards[i], s = stage.getBoundingClientRect(), r = b.getBoundingClientRect(); stage.scrollBy({ left: r.left + r.width / 2 - s.left - s.width / 2, behavior: jump || calm ? 'instant' : 'smooth' }); }
let vis = false;
function pose() {
  const s = stage.getBoundingClientRect(), mid = s.left + s.width / 2; let best = 1e9, bi = cur;
  for (const b of cards) {
    if (b.hidden) continue; const w = b.offsetWidth, l = b.getBoundingClientRect(), o = (l.left + l.width / 2 - mid) / w, a = Math.abs(o);
    if (a < best) { best = a; bi = cards.indexOf(b); }
    const k = clamp(o, -4, 4), m = Math.min(a, 1), g = Math.sign(k), inn = b.firstChild;
    inn.style.transform = calm ? '' : `perspective(1300px) translateX(${-g * Math.max(0, a - 1) * 34 + g * m * 6}%) translateZ(${-m * 190 - Math.max(0, a - 1) * 90}px) rotateY(${-g * m * 46}deg)`;
    inn.style.setProperty('--s', Math.min(.82, m * .42 + Math.max(0, a - 1) * .16)); b.style.zIndex = 50 - Math.round(a * 8);
  }
  if (bi !== cur || !cards[cur].classList.contains('at')) { cur = bi; cards.forEach((b, i) => b.classList.toggle('at', i === cur)); caption(); }
  live();
}
let playing = null;
function live() {
  const b = vis && !$('dialog[open]') ? cards[cur] : null; if (b === playing) return;
  if (playing) { playing.classList.remove('go'); $('video', playing).pause(); } playing = b; if (!b || calm) return;
  const v = $('video', b); if (!v.src) v.src = `vid/${b.dataset.id}_p.mp4`; v.play().then(() => { if (playing === b) b.classList.add('go'); }).catch(() => {});
}
stage.addEventListener('scroll', () => pose(), { passive: true });
let sd = null, smv = 0;                                      // mouse drag
stage.addEventListener('pointerdown', e => { smv = 0; if (e.pointerType === 'mouse') sd = e.clientX; });
addEventListener('pointermove', e => { if (sd === null) return; const d = e.clientX - sd; sd = e.clientX; smv += Math.abs(d); if (smv > 6) { stage.style.scrollSnapType = 'none'; stage.scrollLeft -= d * 1.4; } });
addEventListener('pointerup', () => { if (sd === null) return; sd = null; if (smv > 6) { center(cur); setTimeout(() => stage.style.scrollSnapType = '', 500); } });
stage.addEventListener('dragstart', e => e.preventDefault());
stage.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || smv > 6) return; const i = cards.indexOf(b); if (i !== cur) return center(i); order = seen().map(c => cards.indexOf(c)); fi = order.indexOf(i); show(film); roll(); live(); });
film.addEventListener('close', live);
const hop = d => { const l = seen(), i = l.indexOf(cards[cur]); center(cards.indexOf(l[(i + d + l.length) % l.length])); };
stage.addEventListener('keydown', e => { if (e.key.startsWith('Arrow') && e.key !== 'ArrowUp' && e.key !== 'ArrowDown') { e.preventDefault(); hop((e.key === 'ArrowRight') ? 1 : -1); } });
$('#now').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) hop(+b.dataset.go); });
$('#kinds').onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.dataset.kind; $$('#kinds button').forEach(x => x.setAttribute('aria-pressed', x === b)); cards.forEach(c => c.hidden = !!kind && c.dataset.k !== kind); cur = kind ? cards.indexOf(seen()[seen().length >> 1]) : FIRST; center(cur, true); pose(); };

/* ---------- services ---------- */
let sv = -1; const groups = $$('#props>div'), lis = $$('#svc li');
const serve = i => { if (i === sv) return; sv = i; lis.forEach((l, k) => l.classList.toggle('at', k === i)); groups.forEach((g, k) => { g.className = (SERVICES[k].w ? 'w ' : '') + (k === i ? 'at' : k < i ? 'was' : ''); }); };
serve(0);
$('#svc').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = $('#services'); scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * (+b.dataset.i + .5) / SERVICES.length, behavior: calm ? 'instant' : 'smooth' }); };

/* ---------- scroll ---------- */
const secs = ['hero', 'services', 'videos', 'edu', 'food', 'gym', 'travel', 'estate', 'clinic', 'strategy', 'talk'].map(id => ({ id, el: $('#' + id), p: 0 })), S = Object.fromEntries(secs.map(s => [s.id, s]));
let vw = 0, vh = 0, slim = false, run = 0, path = $('.track path'), plen = 0;
const fan = $$('.fan .po'), sky = $$('.sky .po'), smile = $$('.smile .po'), rows = $$('#wall>div'), track = $('.track'), plane = $('.track g'), vols = $$('.vol span');
function measure() {
  vw = root.clientWidth; vh = innerHeight; slim = vw < 900 || vh < 520 || calm; root.classList.toggle('slim', slim);
  const tr = $('#travel'); tr.style.height = '';
  if (!slim) {
    run = Math.max(0, track.scrollWidth - vw); tr.style.height = run + vh * 1.15 + 'px';
    const H = track.offsetHeight, W = track.scrollWidth, ps = $$('.po', track); let d = `M0 ${H * .5}`, px = 0, py = H * .5;
    ps.forEach((p, i) => { const x = i === 0 ? p.offsetWidth * .5 + vw * .05 : px + p.offsetWidth + parseFloat(getComputedStyle(track).columnGap), y = i % 2 ? H * .05 : H * .96; d += `C${px + (x - px) * .5} ${py} ${x - (x - px) * .5} ${y} ${x} ${y}`; px = x; py = y; });
    d += `C${px + 160} ${py} ${W - 300} ${H * .5} ${W - 160} ${H * .5}`; path.setAttribute('d', d); plen = path.getTotalLength();
    // skyline: a back row and a front row
    const back = sky.filter((_, i) => i % 2), front = sky.filter((_, i) => !(i % 2));
    front.forEach((b, i) => { const w = vw * .152; Object.assign(b.style, { width: w + 'px', left: vw * (.012 + i * .141) + 'px', zIndex: 3 }); b._h = [.0, .10, .03, .16, .06, .12, .01][i] * vh; b._d = i * .05; });
    back.forEach((b, i) => { const w = vw * .128; Object.assign(b.style, { width: w + 'px', left: vw * (.085 + i * .143) + 'px', zIndex: 1 }); b._h = [.27, .33, .30, .36, .28, .24][i] * vh; b._d = .12 + i * .05; });
  }
  for (const s of secs) { s.top = s.el.getBoundingClientRect().top + scrollY; s.h = s.el.offsetHeight; }
  hero.size(); pose();
}
const draw = {
  hero(p, now) { hero.frame(now, p); },
  services(p) { serve(clamp(Math.floor(p * SERVICES.length), 0, SERVICES.length - 1)); },
  edu(p, now) { const w = rows[0].scrollWidth, span = Math.min(w * .42, vw * 1.4); rows.forEach((r, i) => { const s = i % 2 ? 1 : -1, x = (p - .5) * span * s * (1 + i * .12), b = -(w - vw * 1.44) / 2; r.style.transform = `translate3d(${b + x + (calm ? 0 : Math.sin(now / 4200 + i) * 14)}px,0,0)`; }); wall.style.transform = `perspective(1500px) rotateX(${mix(30, 14, p)}deg) rotateZ(${mix(-12, -3, p)}deg) translateY(${mix(-3, -9, p)}%) scale(${mix(1.12, 1, p)})`; },
  food(p) { const n = fan.length, o = out(clamp(p * 1.45)); fan.forEach((b, i) => { const k = i - (n - 1) / 2, sp = mix(.5, 7.1, o), lift = b.matches(':hover') ? -34 : 0; b.style.transform = `translateX(-50%) translateY(${mix(vh * .5, vh * .06, o)}px) rotate(${k * sp + (1 - p) * -6 + 3}deg) translateY(${lift}px)`; }); },
  travel(p) { track.style.transform = `translate3d(${-run * p}px,0,0)`; if (plen) { const at = plen * clamp((run * p + vw * .52) / track.scrollWidth), a = path.getPointAtLength(at), b = path.getPointAtLength(Math.min(plen, at + 4)); plane.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 57.3}) scale(1.5)`); } },
  estate(p) { sky.forEach(b => { const t = out(clamp((p * 1.7 - b._d) / .75)); b.style.transform = `translate3d(0,${mix(vh * .95, -b._h, t)}px,0)`; }); },
  clinic(p) { const n = smile.length, o = out(clamp(p * 1.5)); smile.forEach((b, i) => { const k = (i - (n - 1) / 2) / ((n - 1) / 2), c = 1 - Math.abs(k), w = mix(vw * .105, vw * .152, c); b.style.width = w + 'px'; b.style.zIndex = Math.round(c * 20); const x = k * vw * .435 * o, y = mix(vh * .7, -Math.pow(k, 2) * vh * .2 + vh * .17, o); b.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,0) rotate(${-k * 20 * o}deg)`; }); },
  strategy() { vols.forEach(v => { const r = v.parentNode.getBoundingClientRect(); v.style.setProperty('--t', clamp(1 - (r.top + r.height / 2) / vh, -.3, 1.2)); }); },
  talk(p, now) { const r = S.talk.el.getBoundingClientRect(), t = clamp(1 - r.top / vh); const b = $('#talk .big'); b.style.setProperty('--ty', mix(40, 0, t) + '%'); b.style.setProperty('--tr', mix(-16, 0, t) + 'deg'); },
};
let ly = 0;
function tick(now) {
  requestAnimationFrame(tick); if (document.hidden) return;
  const y = scrollY;
  for (const s of secs) {
    const on = y + vh > s.top - 200 && y < s.top + s.h + 200; if (!on) { s.p = y < s.top ? 0 : 1; if (s.id === 'videos' && vis) { vis = false; live(); } continue; }
    if (s.id === 'videos') { const v = y + vh * .6 > s.top && y + vh * .3 < s.top + s.h; if (v !== vis) { vis = v; pose(); } continue; }
    const pinned = ['services', 'edu', 'hero', 'food', 'travel', 'estate', 'clinic'].includes(s.id);
    const lead = ['food', 'estate', 'clinic'].includes(s.id) ? vh * .55 : 0;                       // these start moving while still sliding in
    const goal = s.id === 'hero' ? clamp(y / (s.h - vh * .6)) : clamp((y - s.top + lead) / Math.max(1, s.h - vh + lead));
    s.p += (goal - s.p) * (calm ? 1 : .13); if (Math.abs(goal - s.p) < .0002) s.p = goal;
    if (slim && ['food', 'travel', 'estate', 'clinic'].includes(s.id)) continue;
    draw[s.id]?.(s.p, now);
  }
  if (Math.abs(y - ly) > 6) { $('#nav').classList.toggle('away', y > ly && y > vh * .8 && !$('#nav').classList.contains('open')); ly = y; }
}
let atl = ''; addEventListener('scroll', () => { const m = ['services', 'videos', 'posters', 'strategy'].findLast(i => $('#' + i).getBoundingClientRect().top < vh * .5) || ''; const v = $('#talk').getBoundingClientRect().top < vh * .5 ? '' : m; if (v !== atl) { atl = v; $$('#links a').forEach(a => a.classList.toggle('at', a.hash === '#' + v)); } }, { passive: true });
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
$('#links').onclick = () => { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); };
let rw = 0; addEventListener('resize', () => { if (root.clientWidth !== rw || Math.abs(innerHeight - vh) > 140) { rw = root.clientWidth; measure(); center(cur, true); } });

/* ---------- pointer that names what a click does ---------- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calm) {
  const c = $('#cur'), b = $('b', c); let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; const h = $('dialog[open]') ? null : e.target.closest?.('[data-cur]'); c.classList.toggle('on', !!h); if (h) b.textContent = T[h.dataset.cur]; }, { passive: true });
  const f = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(f); }; f();
}

/* ---------- open the curtain ---------- */
write(); caption(); rw = root.clientWidth; requestAnimationFrame(tick);
const bar = $('#load b'); let k = .15; bar.style.setProperty('--p', k); const it = setInterval(() => bar.style.setProperty('--p', k = Math.min(.9, k + .07)), 160);
Promise.race([Promise.all([hero.ready, document.fonts?.ready]), new Promise(r => setTimeout(r, 7000))]).then(() => { clearInterval(it); bar.style.setProperty('--p', 1); setTimeout(() => { root.classList.add('on'); hero.start(); measure(); center(FIRST, true); }, 380); });
addEventListener('load', () => { const c = root.classList.contains('on') ? cur : FIRST; measure(); center(c, true); });
}
