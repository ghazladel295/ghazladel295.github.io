// Name card on a lanyard: a small rope simulation, drag it, throw it, tap it to spin
{
const $ = s => document.querySelector(s), cv = $('#badge'), sec = $('#home'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
let R; try { R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch (e) { R = null; }
const CW = 1, CH = 1.46, rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const TX = 1000, TY = 1460, sheet = () => { const c = document.createElement('canvas'); c.width = TX; c.height = TY; return [c, c.getContext('2d')]; };
function front(photo) {
  const [c, g] = sheet(); let q = g.createLinearGradient(0, 0, TX, TY); q.addColorStop(0, '#ff4a55'); q.addColorStop(.35, '#e01226'); q.addColorStop(.7, '#a90a1b'); q.addColorStop(1, '#ff3242'); g.fillStyle = q; g.fillRect(0, 0, TX, TY);
  g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 2; for (let i = -TY; i < TX; i += 13) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + TY * .5, TY); g.stroke(); }
  g.fillStyle = '#12090b'; rr(g, 400, 42, 200, 44, 22); g.fill();
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.font = '30px Sm'; g.fillText('Portfolio', 64, 126); g.textAlign = 'right'; g.fillText('2026', TX - 64, 126); g.textAlign = 'left';
  g.fillStyle = '#fff'; rr(g, 52, 166, TX - 104, 906, 26); g.fill(); g.save(); rr(g, 62, 176, TX - 124, 886, 18); g.clip(); if (photo) { const w = TX - 124, s = w / photo.width; g.drawImage(photo, 62, 176 + Math.min(0, (886 - photo.height * s) * .35), w, photo.height * s); } else { g.fillStyle = '#2a0a0e'; g.fillRect(62, 176, 876, 886); } g.restore();
  g.fillStyle = '#f7f0e8'; rr(g, 52, 1100, TX - 104, 306, 26); g.fill(); g.fillStyle = '#16090b'; g.textBaseline = 'alphabetic'; g.font = '800 124px Po'; g.letterSpacing = '-6px'; g.fillText('Ghazl Adel', 88, 1244, TX - 176); g.letterSpacing = '0px'; g.font = '500 37px Sg'; g.fillStyle = '#c10e20'; g.fillText('Motion Designer, Graphic Designer', 92, 1310); g.fillText('and Video Editor', 92, 1358); return c;
}
function rear() {
  const [c, g] = sheet(); g.fillStyle = '#c90f22'; g.fillRect(0, 0, TX, TY); g.fillStyle = '#1a0508'; rr(g, 46, 46, TX - 92, TY - 92, 34); g.fill(); g.save(); g.clip();
  for (let k = 0; k < 46; k++) { const r = 150 + k * 17; g.beginPath(); for (let a = 0; a <= 360; a += 2) { const t = a * Math.PI / 180, e = r + Math.sin(t * 9 + k * .42) * (6 + k * .75); const x = TX / 2 + Math.cos(t) * e * .82, y = TY / 2 + Math.sin(t) * e * 1.08; a ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.lineWidth = k % 4 ? 2 : 6; g.strokeStyle = `rgba(255,${38 + k * 2},${52 + k},${.95 - k * .012})`; g.stroke(); }
  g.restore(); g.fillStyle = '#ff2334'; g.beginPath(); g.ellipse(TX / 2, TY / 2, 118, 152, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 170px Po'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('G.', TX / 2 + 4, TY / 2 + 12); g.fillStyle = '#c90f22'; rr(g, 400, 42, 200, 44, 22); g.fill(); return c;
}
function strap() { const c = document.createElement('canvas'); c.width = 1024; c.height = 72; const g = c.getContext('2d'); g.fillStyle = '#e2142a'; g.fillRect(0, 0, 1024, 72); g.fillStyle = '#ffffff40'; g.fillRect(0, 3, 1024, 3); g.fillRect(0, 66, 1024, 3); g.fillStyle = '#fff'; g.font = '800 38px Po'; g.textBaseline = 'middle'; g.fillText('Ghazl Adel', 40, 39); g.font = '500 32px Sg'; g.fillText('Motion', 330, 38); g.fillText('Graphic', 540, 38); g.fillText('Editing', 760, 38); g.fillRect(480, 34, 9, 9); g.fillRect(695, 34, 9, 9); g.fillRect(910, 34, 9, 9); return c; }
let scene, cam, card, clip, band, W, H, vw, vh = 10, S = 3, mob, vis = false, last = 0, hold = null, th = 0, om = 0, px = 0, still = 0;
const N = 7, P = [], O = [], C = V(), Co = V(); let seg = .5, cd = 2.6, top = 5.6;
const tex = c => { const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t; };
function build(photo) {
  R.outputEncoding = THREE.sRGBEncoding; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(24, 1, .1, 100);
  const es = new THREE.Scene(); es.background = new THREE.Color(0x050303); const L = (x, y, z, w, h, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); };
  L(-9, 3, 9, 5, 12, 0xffffff, 9); L(11, 5, 5, 3, 12, 0xffffff, 7); L(0, 12, 3, 12, 3, 0xffffff, 4); L(9, -5, 8, 4, 4, 0xff3040, 4); L(-8, 0, -9, 6, 10, 0xffffff, 6); L(8, 3, -9, 4, 10, 0xff5060, 4);
  const pm = new THREE.PMREMGenerator(R), env = pm.fromScene(es, .03).texture;
  scene.add(new THREE.AmbientLight(0xffffff, .82)); const d = new THREE.DirectionalLight(0xffffff, .42); d.position.set(2, 4, 8); scene.add(d);
  const sh = new THREE.Shape(), w = CW / 2, h = CH / 2, r = .06; sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
  const face = new THREE.ShapeGeometry(sh, 10), uv = face.attributes.uv, po = face.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, po.getX(i) / CW + .5, po.getY(i) / CH + .5);
  const mat = t => new THREE.MeshBasicMaterial({ map: tex(t) }), gloss = new THREE.ShaderMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 r;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal);r=reflect(normalize(w.xyz-cameraPosition),n);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec3 r;void main(){vec3 q=normalize(r);float x=q.x+q.y*.35,k=step(0.,q.z);float a=smoothstep(.20,.40,x)*(1.-smoothstep(.62,.80,x))*.78,b=smoothstep(-.74,-.62,x)*(1.-smoothstep(-.52,-.40,x))*.42,c=smoothstep(.42,.6,q.y)*.30;gl_FragColor=vec4(vec3(1.,.97,.95),(a+b+c)*k);}' }); card = new THREE.Group(); const T = .012, f = new THREE.Mesh(face, mat(front(photo))); f.position.z = T + .001; const b = new THREE.Mesh(face, mat(rear())); b.rotation.y = Math.PI; b.position.z = -T - .001; for (const s of [1, -1]) { const m = new THREE.Mesh(face, gloss); m.position.z = s * (T + .002); if (s < 0) m.rotation.y = Math.PI; card.add(m); }
  const ed = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: T * 2, bevelEnabled: false, curveSegments: 10 }), new THREE.MeshStandardMaterial({ color: 0xff6a74, roughness: .3, metalness: .3, envMap: env })); ed.position.z = -T; card.add(f, b, ed); scene.add(card);
  const me = new THREE.MeshStandardMaterial({ color: 0xe9e4e2, metalness: 1, roughness: .2, envMap: env, envMapIntensity: .55 }); clip = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(.052, .011, 12, 32), me); ring.position.y = -.075; ring.rotation.y = .5; const cy = new THREE.Mesh(new THREE.CylinderGeometry(.022, .03, .075, 20), me); cy.position.y = .005; const bx = new THREE.Mesh(new THREE.BoxGeometry(.125, .04, .03), me); bx.position.y = .055; clip.add(ring, cy, bx); scene.add(clip);
  const bt = tex(strap()); bt.wrapS = THREE.RepeatWrapping; const n = 48, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 4), 2)); const ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix); band = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: bt, side: THREE.DoubleSide })); band.n = n; band.frustumCulled = false; scene.add(band);
  for (let i = 0; i <= N; i++) { P.push(V()); O.push(V()); } size(); reset();
}
function size() {
  W = cv.clientWidth; H = cv.clientHeight; mob = innerWidth < 821; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(W, H, false); cam.aspect = W / H; vw = vh * cam.aspect; cam.position.z = vh / 2 / Math.tan(12 * Math.PI / 180); cam.updateProjectionMatrix();
  const cH = Math.min(mob ? vh * .455 : vh * .565, vw * (mob ? .60 : .235) * CH); S = cH / CH; card.scale.setScalar(S); clip.scale.setScalar(S); cd = cH / 2 + S * .075; top = vh / 2 + 1.2; const cen = mob ? .15 : -.62; seg = (top - (cen + cd)) / N;
}
function reset() { th = calm ? 0 : -2.4; om = calm ? 0 : 7.5; for (let i = 0; i <= N; i++) { const k = i / N; calm ? P[i].set(0, top - seg * i, 0) : P[i].set(-k * vw * .22, top + Math.sin(k * 3.1) * 1.1 + k * 1.2, k * .5); O[i].copy(P[i]); } if (calm) C.set(0, P[N].y - cd, 0); else C.set(P[N].x - cd * .8, P[N].y + cd * .7, .5); Co.copy(C); if (!calm) Co.x -= .02; still = 0; }
const D = V(), fix = (a, b, l, wa, wb, k = 1) => { D.subVectors(b, a); const d = D.length() || 1e-5, f = (d - l) / d * k / (wa + wb); a.addScaledVector(D, f * wa); b.addScaledVector(D, -f * wb); };
function step(dt) {
  const G = -34 * dt * dt, dm = Math.pow(.42, dt), mv = (p, o) => { D.subVectors(p, o).multiplyScalar(dm); if (D.length() > .16) D.setLength(.16); o.copy(p); p.add(D); p.y += G; }; for (let i = 1; i <= N; i++) mv(P[i], O[i]);
  if (hold) { Co.copy(C); D.set(hold.x + hold.dx - C.x, hold.y + hold.dy - C.y, .7 - C.z).multiplyScalar(.16); C.add(D); om += D.x * 1.1; } else mv(C, Co); C.z *= .996;
  for (let k = 0; k < 14; k++) { P[0].set(0, top, 0); for (let i = 0; i < N; i++) fix(P[i], P[i + 1], seg, i ? 1 : 0, 1, hold ? .8 : 1); fix(P[N], C, cd, 1, hold ? 0 : .22); }
  om += (-Math.sin(th - px) * 13 - om * 1.15) * dt; th += om * dt;
}
const U = V(), Q = new THREE.Quaternion(), Y = V(0, 1, 0), A = V(), T2 = V();
function draw() {
  U.subVectors(P[N], C).normalize(); card.quaternion.setFromUnitVectors(Y, U).multiply(Q.setFromAxisAngle(Y, th)); card.position.copy(P[N]).addScaledVector(U, -cd); clip.quaternion.copy(card.quaternion); clip.position.copy(P[N]).addScaledVector(U, S * .06);
  const cu = new THREE.CatmullRomCurve3(P), n = band.n, pa = band.geometry.attributes.position, ua = band.geometry.attributes.uv, w = S * .052, end = V().copy(clip.position).addScaledVector(U, S * .06); let len = 0; for (let i = 0; i < n; i++) { const t = i / (n - 1); cu.getPoint(t, A); if (i > n - 4) A.lerp(end, (i - n + 4) / 3); if (i) len += A.distanceTo(T2); const tx = i ? A.x - T2.x : 0, ty = i ? A.y - T2.y : -1, l = Math.hypot(tx, ty) || 1, nx = -ty / l * w, ny = tx / l * w; pa.setXYZ(i * 2, A.x + nx, A.y + ny, A.z); pa.setXYZ(i * 2 + 1, A.x - nx, A.y - ny, A.z); const u = len / (w * 2 * 1024 / 72); ua.setXY(i * 2, u, 1); ua.setXY(i * 2 + 1, u, 0); T2.copy(A); } pa.needsUpdate = ua.needsUpdate = true; R.render(scene, cam);
}
function tick(now) { if (!vis) return; let dt = Math.min(.12, (now - last) / 1000 || .016); last = now; const h = 1 / 120; if (!hold && !calm) P[3].x += Math.sin(now / 1700) * .0007; for (acc += dt; acc >= h; acc -= h) step(h); draw(); requestAnimationFrame(tick); } let acc = 0;
const at = e => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / W - .5) * vw, y: (.5 - (e.clientY - r.top) / H) * vh }; }, hit = p => Math.abs(p.x - card.position.x) < S * .56 && Math.abs(p.y - card.position.y) < S * CH * .54; let dn = null;
cv.addEventListener('pointerdown', e => { if (!card) return; const p = at(e); if (!hit(p)) return; cv.setPointerCapture(e.pointerId); hold = { x: p.x, y: p.y, dx: C.x - p.x, dy: C.y - p.y }; dn = [e.clientX, e.clientY, 0]; cv.style.cursor = 'grabbing'; });
cv.addEventListener('pointermove', e => { if (!card) return; const p = at(e); if (hold) { hold.x = p.x; hold.y = p.y; if (Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 6) dn[2] = 1; } else { cv.style.cursor = hit(p) ? 'grab' : ''; px = p.x / vw * .9; } });
const rel = e => { if (!hold) return; hold = null; cv.style.cursor = ''; if (dn && !dn[2] && e.type === 'pointerup') { om += 15; Co.y -= .05; } window.sfx && sfx('swoosh'); }; cv.addEventListener('pointerup', rel); cv.addEventListener('pointercancel', rel); cv.addEventListener('pointerleave', () => { px = 0; });
const im = new Image, got = new Promise(r => { im.onload = () => r(im); im.onerror = () => r(null); }); im.src = PHOTO;
if (R) Promise.all([got, ...['800 80px Po', '500 40px Sg', '30px Sm'].map(f => document.fonts.load(f))]).then(([p]) => { build(p); addEventListener('resize', size); new IntersectionObserver(e => { const w = vis; vis = e[0].isIntersecting; if (vis && !w) { last = performance.now(); requestAnimationFrame(tick); } }).observe(sec); });
else {   // no 3D on this device: the same card in plain CSS, tap to drop it again
  const el = document.createElement('div'); el.className = 'badge2'; el.innerHTML = `<i></i><div><small><span>Portfolio</span><span>2026</span></small><img src="${PHOTO}" alt="Ghazl Adel"><p><b>Ghazl Adel</b>Motion Designer, Graphic Designer and Video Editor</p></div>`; cv.replaceWith(el); el.onclick = () => { el.style.animation = 'none'; el.offsetWidth; el.style.animation = ''; };
  $('#home .ir').textContent = 'Tap the card';
}
}
