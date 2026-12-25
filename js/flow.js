// Curved 3D project carousel
{
const SEL = PROJECTS.filter(p => !p.only), $ = s => document.querySelector(s), box = $('#flow'), cv = $('#flowc'), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), n = SEL.length;
let R, scene, cam, cards = [], pos = 0, aim = 0, W, H, mob, vis = false, hov = 0;
try { R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch (e) { R = null; }
const load = s => new Promise(r => { const i = new Image; i.onload = () => r(i); i.onerror = () => r(null); i.src = `img/${s}.webp`; });
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const cover = (g, i, x, y, w, h, fy = .3) => { const s = Math.max(w / i.width, h / i.height), a = w / s, b = h / s; g.drawImage(i, (i.width - a) / 2, (i.height - b) * fy, a, b, x, y, w, h); };
async function paint(p, k, red) {
  const w = mob ? 860 : 1240, h = mob ? 1130 : 960, c = p.c || (p.c = document.createElement('canvas')), g = c.getContext('2d'); if (c.width !== w) { c.width = w; c.height = h; }
  p.im = p.im || await Promise.all(p.img.slice(0, 3).map(i => load(p.video ? i : i + '_s'))); if (!mob && !p.hi && !p.video) { p.hi = 1; load(p.img[0]).then(i => { if (i) { p.im[0] = i; paint(p, k, p.r); } }); }
  p.r = red; g.clearRect(0, 0, w, h); rr(g, 3, 3, w - 6, h - 6, 34); g.save(); g.clip(); const b = g.createLinearGradient(0, 0, w, h); b.addColorStop(0, '#1b1011'); b.addColorStop(1, '#0c0708'); g.fillStyle = b; g.fillRect(0, 0, w, h);
  const P = mob ? 40 : 52, top = mob ? 112 : 104, ih = mob ? 730 : 640; g.fillStyle = '#ff2334'; g.font = '26px Sm'; g.textBaseline = 'middle'; g.fillText('✦  ' + p.tag, P, 58);
  const ims = p.im.filter(Boolean), iw = w - P * 2; g.save(); rr(g, P, top, iw, ih, 20); g.clip();
  if (p.video && ims[0]) { g.filter = 'blur(24px) brightness(.6)'; cover(g, ims[0], P - 40, top - 40, iw + 80, ih + 80); g.filter = 'none'; const vw = ih * 9 / 16; cover(g, ims[0], P + (iw - vw) / 2, top, vw, ih); g.fillStyle = '#ff2334'; g.beginPath(); g.arc(w / 2, top + ih / 2, 54, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w / 2 - 15, top + ih / 2 - 24); g.lineTo(w / 2 + 27, top + ih / 2); g.lineTo(w / 2 - 15, top + ih / 2 + 24); g.fill(); }
  else if (mob || ims.length < 2) cover(g, ims[0], P, top, iw, ih, .25);
  else { const m = ims.length, G = 10, a = (iw - G * (m - 1)) / m; ims.forEach((i, j) => cover(g, i, P + j * (a + G), top, a, ih, .35)); }
  g.restore(); g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; g.font = `800 ${mob ? 58 : 62}px Po`; g.letterSpacing = '-2px'; let y = top + ih + (mob ? 84 : 92); g.fillText(p.title, P, y, iw); g.letterSpacing = '0px'; g.font = `${mob ? 32 : 32}px Sg`; g.fillStyle = '#b9afad';
  let l = ''; y += mob ? 54 : 54; for (const x of p.line.split(' ')) { if (g.measureText(l + x).width > iw) { g.fillText(l, P, y); l = ''; y += 42; } l += x + ' '; } g.fillText(l, P, y); g.restore();
  g.fillStyle = red ? '#ff2334' : '#fff'; g.beginPath(); g.arc(w - 78, 56, 34, 0, 7); g.fill(); g.strokeStyle = red ? '#fff' : '#0c0708'; g.lineWidth = 4; g.beginPath(); g.moveTo(w - 89, 67); g.lineTo(w - 67, 45); g.moveTo(w - 85, 45); g.lineTo(w - 67, 45); g.lineTo(w - 67, 63); g.stroke();
  rr(g, 3, 3, w - 6, h - 6, 34); g.lineWidth = 3; g.strokeStyle = red ? '#ff2334' : '#ffffff40'; g.stroke();
  if (cards[k]) { const u = cards[k].material.uniforms; if (!u.t.value) { u.t.value = new THREE.CanvasTexture(c); u.t.value.anisotropy = 8; u.t.value.minFilter = THREE.LinearFilter; u.t.value.generateMipmaps = false; } u.t.value.needsUpdate = true; u.o.value = 1; }
}
function size() {
  const was = mob; W = box.clientWidth; H = box.clientHeight; mob = innerWidth < 821; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(W, H, false); cam.aspect = W / H; const vh = mob ? 5.0 : 4.25; cam.fov = 28; cam.position.z = vh / 2 / Math.tan(14 * Math.PI / 180); if (mob) { const need = 3.05 / cam.aspect; if (need > vh) cam.position.z = need / 2 / Math.tan(14 * Math.PI / 180); } cam.updateProjectionMatrix();
  if (was !== mob) { const a = mob ? 860 / 1130 : 1240 / 960, h = mob ? 3.45 : 3.3; cards.forEach((c, i) => { c.geometry.dispose(); c.geometry = new THREE.PlaneGeometry(h * a, h, 40, 1); c.w = h * a; c.h = h; const u = c.material.uniforms; if (u.t.value) { u.t.value.dispose(); u.t.value = null; } paint(SEL[i], i, i === 0); }); }
}
const near = (i) => { let d = i - pos; d = ((d + n / 2) % n + n) % n - n / 2; return d; };
function tick(now) {
  if (!vis) return; pos += (aim - pos) * .085; if (Math.abs(aim - pos) < .0004) pos = aim;
  cards.forEach((c, i) => { const o = near(i), a = Math.abs(o); c.visible = a < 2.5; if (!c.visible) return; const rad = mob ? 5.2 : 6.6, th = o * (c.w / rad) * (mob ? 1.05 : 1.08), s = clamp(a, 0, 1), e = s * s * (3 - 2 * s);
    c.position.set(rad * Math.sin(th), Math.sin(now / 1400 + i) * .025, rad * (1 - Math.cos(th)) - e * .55); c.rotation.y = -th * .92; c.material.uniforms.b.value = e; c.material.uniforms.l.value = 1 - e * .42; c.renderOrder = 10 - Math.round(a * 3); });
  R.render(scene, cam); requestAnimationFrame(tick);
}
const cur = () => ((Math.round(aim) % n) + n) % n;
function ui() { const i = cur(); $('#cnt').innerHTML = `<b>${String(i + 1).padStart(2, 0)}</b> / ${n}`; [...$('#dash').children].forEach((d, k) => d.classList.toggle('on', k === i)); $('#openp').textContent = 'Open ' + SEL[i].title; SEL.forEach((p, k) => { if (p.c && p.r !== (k === i)) paint(p, k, k === i); }); }
const go = d => { aim = Math.round(aim) + d; ui(); window.sfx && sfx('swoosh'); };
window.flowRect = () => { const c = cards[cur()]; if (!c) return null; const v = new THREE.Vector3(-c.w / 2, c.h / 2, c.position.z).project(cam), b = box.getBoundingClientRect(), x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; return { left: b.left + x, top: b.top + y, width: W - 2 * x, height: H - 2 * y }; };
window.flowTo = i => { if (i >= n) return; let d = near(i) ; aim = Math.round(pos + d); ui(); };
$('#dash').innerHTML = '<i></i>'.repeat(n); $('#pv').onclick = () => go(-1); $('#nx').onclick = () => go(1); $('#openp').onclick = () => openProject(cur());
let s = null; box.addEventListener('pointerdown', e => { if (!R) return; s = { x: e.clientX, a: aim, m: 0, t: performance.now() }; });
addEventListener('pointermove', e => { if (!s) return; const d = e.clientX - s.x; if (Math.abs(d) > 6) s.m = 1; if (s.m) aim = s.a - d / (mob ? W * .62 : W * .36); });
addEventListener('pointerup', e => { if (!s) return; const d = e.clientX - s.x, q = Math.abs(d) / (performance.now() - s.t); if (s.m) { aim = q > .45 ? s.a - Math.sign(d) * Math.max(1, Math.round(Math.abs(s.a - aim))) : Math.round(aim); ui(); } else if (box.contains(e.target)) { const r = flowRect(); if (r && e.clientX < r.left) go(-1); else if (r && e.clientX > r.left + r.width) go(1); else openProject(cur()); } s = null; });
addEventListener('pointercancel', () => { if (s) { aim = Math.round(aim); s = null; ui(); } });
box.tabIndex = 0; box.setAttribute('aria-label', 'Projects carousel, use arrow keys'); box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'Enter' && e.target === box) openProject(cur()); });
if (R) document.fonts.ready.then(() => Promise.all(['800 60px Po', '30px Sg', '26px Sm'].map(f => document.fonts.load(f)))).then(() => {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(28, 1, .1, 60);
  cards = SEL.map(() => { const c = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: null }, b: { value: 0 }, l: { value: 1 }, o: { value: 0 } },
    vertexShader: 'uniform float b;varying vec2 u;void main(){u=uv;vec3 p=position;float R=3.4/max(b,.001),a=p.x/R;p.x=R*sin(a);p.z=R*(1.-cos(a));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform sampler2D t;uniform float l,o;varying vec2 u;void main(){vec4 c=texture2D(t,u);gl_FragColor=vec4(c.rgb*l,c.a*o);}' })); scene.add(c); return c; });
  size(); addEventListener('resize', size); ui(); new IntersectionObserver(e => { const w = vis; vis = e[0].isIntersecting; if (vis && !w) requestAnimationFrame(tick); }, { rootMargin: '100px' }).observe(box);
}); else {   // no 3D on this device: a plain swipe row
  box.innerHTML = SEL.map((p, i) => `<button data-i="${i}"><img src="img/${p.img[0]}${p.video ? '' : '_s'}.webp" alt="" loading="lazy"><b>${p.title}</b><span>${p.line}</span></button>`).join(''); box.classList.add('row2');
  const bs = [...box.children], step = d => box.scrollBy({ left: d * (bs[0].offsetWidth + 14), behavior: 'smooth' }); bs.forEach((b, i) => b.addEventListener('click', () => openProject(i))); $('#pv').onclick = () => step(-1); $('#nx').onclick = () => step(1);
  box.addEventListener('scroll', () => { const i = clamp(Math.round(box.scrollLeft / (bs[0].offsetWidth + 14)), 0, n - 1); $('#cnt').innerHTML = `<b>${String(i + 1).padStart(2, 0)}</b> / ${n}`; [...$('#dash').children].forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true }); $('#cnt').innerHTML = `<b>01</b> / ${n}`; $('#dash').firstChild.classList.add('on'); window.flowTo = () => { }; window.flowRect = () => null;
}
}
