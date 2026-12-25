// Glowing road that the camera follows while the stages come and go, and the portrait made of dots
{
const $ = s => document.querySelector(s), sec = $('#about'), cv = $('#roadc'), g = cv.getContext('2d'), st = [...document.querySelectorAll('.st')], n = st.length, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
let W, H, D, mob, vis = false, c = 0, last = -1;
$('#stl').innerHTML = st.map((s, i) => `<li><button data-i="${i}">${s.dataset.n}</button></li>`).join(''); const bt = [...document.querySelectorAll('#stl button')];
const top = i => sec.offsetTop + (sec.offsetHeight - innerHeight) * ((i + .25) / (n - .5)) ;
bt.forEach((b, i) => b.onclick = () => scrollTo({ top: i ? top(i) : sec.offsetTop + 2, behavior: 'smooth' }));
function size() { W = cv.clientWidth; H = cv.clientHeight; mob = innerWidth < 821; D = Math.min(devicePixelRatio || 1, 1.6); cv.width = W * D; cv.height = H * D; portrait(); }
const SP = 5, X = z => Math.sin(z * Math.PI / SP + .35) * 1.55 + Math.sin(z * .37) * .35;
function road(now) {
  const cz = c * SP, hz = H * (mob ? .68 : .47), F = H * (mob ? .62 : .92), camX = X(cz + 1.2) * .55, side = mob ? 0 : (Math.cos(c * Math.PI)) * W * .1, h = mob ? .62 : .74; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
  const pr = (x, z, y = 0) => { const d = z - cz, s = F / d; return [W / 2 + side + (x - camX) * s * .62, hz + (h - y) * s, s]; };
  let q = g.createRadialGradient(W / 2, hz, 0, W / 2, hz, W * .55); q.addColorStop(0, '#5a0f1a'); q.addColorStop(.45, '#25090d'); q.addColorStop(1, '#0b080800'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.lineWidth = 1; for (let k = 0; k < 4; k++) { g.beginPath(); for (let x = 0; x <= W; x += 14) { const y = hz + 4 + k * 9 - Math.abs(Math.sin(x * .0042 + k * 1.3 + c * .35)) * (34 - k * 7) - Math.sin(x * .013 + k) * 6; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = `rgba(255,120,125,${.16 - k * .03})`; g.stroke(); }
  g.fillStyle = '#ff9a9e'; for (let i = 0; i < 130; i++) { const z = ((i * 1.37 - cz * 1.0) % 14 + 14) % 14 + .7 + cz, x = Math.sin(i * 91.7) * 9, [a, b, s] = pr(x + camX, z); g.globalAlpha = clamp(.05 + s / H * .12, 0, .4) * (z - cz > 11 ? .3 : 1); g.fillRect(a, b, s * .012 + 2, 1); } g.globalAlpha = 1;
  const pts = []; for (let i = 0; i <= 150; i++) { const d = .62 + Math.pow(i / 150, 2.1) * 15; pts.push([...pr(X(cz + d), cz + d), d]); }
  for (const o of [-.62, .62]) { g.beginPath(); pts.forEach((p, i) => { const x = p[0] + o * p[2] * .62; i ? g.lineTo(x, p[1]) : g.moveTo(x, p[1]); }); g.setLineDash([2, 9]); g.strokeStyle = 'rgba(255,160,165,.4)'; g.stroke(); } g.setLineDash([]);
  const band = (w, col) => { g.beginPath(); pts.forEach((p, i) => { const x = p[0] - w * p[2]; i ? g.lineTo(x, p[1]) : g.moveTo(x, p[1]); }); for (let i = pts.length; i--;) g.lineTo(pts[i][0] + w * pts[i][2], pts[i][1]); g.closePath(); g.fillStyle = col; g.fill(); };
  g.globalCompositeOperation = 'lighter'; band(.085, 'rgba(255,20,40,.10)'); band(.05, 'rgba(255,24,44,.16)'); band(.026, 'rgba(255,36,54,.42)'); band(.0085, 'rgba(255,120,128,1)');
  const tt = now / 1000; for (let k = 0; k < 3; k++) { const d = 1 + ((k * 4 - tt * 1.6) % 12 + 12) % 12, p = pr(X(cz + d), cz + d); g.beginPath(); g.arc(p[0], p[1], clamp(p[2] * .012, 1, 6), 0, 7); g.fillStyle = '#fff'; g.fill(); }
  for (let i = 0; i < n + 1; i++) { const z = i * SP + 3.1, d = z - cz; if (d < .5 || d > 12) continue; const [x, y, s] = pr(X(z), z, .95), r = s * .62, al = clamp((d - .5) / .8, 0, 1) * clamp((12 - d) / 3, 0, 1); g.globalAlpha = al * .5; g.strokeStyle = '#ff5b66'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); const a = tt * .5 + i; g.globalAlpha = al; g.fillStyle = '#fff'; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 2.4, 0, 7); g.fill(); if (!mob && st[i + 1] && d > 1.4 && d < 6) { g.font = '11px Sm'; g.textAlign = 'center'; g.fillStyle = '#ff8b92'; g.globalAlpha = al * .8; g.fillText(st[i + 1].dataset.n, x, y - r - 9); } }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  q = g.createLinearGradient(0, H * .82, 0, H); q.addColorStop(0, '#0b080800'); q.addColorStop(1, '#0b0808'); g.fillStyle = q; g.fillRect(0, H * .82, W, H * .18);
}
/* portrait */
const dc = $('#dots'), dg = dc.getContext('2d'); let P = null, pw, ph, born = 0, mx = -999, my = -999, img = new Image, drawn = 0; img.onload = () => portrait(); img.src = 'img/me_dots.webp';
function portrait() {
  if (!img.width || !dc.clientWidth) return; pw = dc.clientWidth; ph = dc.clientHeight; const r = Math.min(devicePixelRatio || 1, 2); dc.width = pw * r; dc.height = ph * r; dg.setTransform(r, 0, 0, r, 0, 0);
  const k = Math.min(ph / img.height, pw / img.width), w = Math.round(img.width * k), h = Math.round(img.height * k), o = document.createElement('canvas'); o.width = w; o.height = h; const x = o.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, ox = (pw - w) / 2, oy = ph - h, step = mob ? 1.9 : 2.25, a = [];
  for (let yy = 1; yy < h; yy += step) for (let xx = 1; xx < w; xx += step) { const i = ((yy | 0) * w + (xx | 0)) * 4, al = d[i + 3] / 255; if (al < .3) continue; let l = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; const fade = clamp((h - yy) / (h * .2), 0, 1), edge = clamp(Math.min(xx, w - xx) / (w * .07), 0, 1); const v = clamp((l - .05) * 1.35, 0, 1), den = (.20 + v * 1.05) * al * Math.min(1, fade + .1) * Math.min(1, edge + .15); if (Math.random() > den) continue;
    const R = Math.random() * 6.28, q = 80 + Math.random() * pw * .6; a.push(ox + xx + Math.random() * .8, oy + yy + Math.random() * .8, ox + xx + Math.cos(R) * q, oy + yy + Math.sin(R) * q, 0, 0, .22 + v * .78, Math.random()); }
  P = new Float32Array(a); drawn = 0;
}
dc.addEventListener('pointermove', e => { const r = dc.getBoundingClientRect(), s = pw / r.width; mx = (e.clientX - r.left) * s; my = (e.clientY - r.top) * s; }); dc.addEventListener('pointerleave', () => { mx = -999; });
function dots(now) {
  if (!P) return; if (!born) born = now; const t = (now - born) / 1000; let ax = mx, ay = my; if (mx < -900 && t > 3 && (now / 1000 % 9) < 4.5) { const a = now / 1000 % 9 / 4.5 * 6.28; ax = pw * .56 + Math.cos(a) * pw * .2; ay = ph * .55 + Math.sin(a) * ph * .22; }
  const RR = pw * .13, B = [[], [], [], []]; dg.clearRect(0, 0, pw, ph);
  for (let i = 0; i < P.length; i += 8) { const k = clamp((t - P[i + 7] * .8) / 1.5, 0, 1), e = 1 - Math.pow(1 - k, 3); let hx = P[i], hy = P[i + 1], x = P[i + 2], y = P[i + 3], red = 0; if (e > 0) { let tx = hx, ty = hy; const dx = hx - ax, dy = hy - ay, d = Math.hypot(dx, dy); if (d < RR) { red = 1; const f = (1 - d / RR) * 20; const an = Math.atan2(dy, dx) + .9; tx += Math.cos(an) * f + Math.sin(now / 200 + i) * 1.6; ty += Math.sin(an) * f + Math.cos(now / 230 + i) * 1.6; } const v = .02 + e * .12; x += (tx - x) * v; y += (ty - y) * v; P[i + 2] = x; P[i + 3] = y; } B[red ? 3 : P[i + 6] > .72 ? 2 : P[i + 6] > .42 ? 1 : 0].push(x, y); }
  const S = mob ? 1.25 : 1.5; ['rgba(255,240,238,.34)', 'rgba(255,244,242,.68)', '#fff', '#ff2f3f'].forEach((c, j) => { dg.fillStyle = c; const b = B[j]; for (let i = 0; i < b.length; i += 2) dg.fillRect(b[i], b[i + 1], S, S); });
}
function tick(now) {
  if (!vis) return; const r = sec.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1) * (n - .5) - .25, i0 = clamp(Math.floor(p), 0, n - 1), f = p - i0, want = p <= 0 ? 0 : Math.min(n - 1, i0 + sm((f - .42) / .58)); c += (want - c) * .11;
  road(now); const k = Math.round(c);
  st.forEach((s, i) => { const d = i - c, a = Math.abs(d); s.classList.toggle('on', i === k); if (a > .85) { s.style.opacity = 0; s.style.visibility = 'hidden'; return; } s.style.visibility = 'visible'; const dir = s.classList.contains('L') ? -1 : 1;
    if (d > 0) { const z = 1 / (1 + d * 2.1); s.style.opacity = clamp(1 - d * 1.5, 0, 1); s.style.transform = `translate(0,${-d * H * .05}px) scale(${z})`; } else { s.style.opacity = clamp(1 - a * 2.1, 0, 1); s.style.transform = `translate(${mob ? 0 : dir * a * W * .5}px,${a * H * .12}px) scale(${1 + a * 1.3})`; } });
  if (c < .8) dots(now);
  if (k !== last) { last = k; bt.forEach((b, i) => b.classList.toggle('on', i === k)); $('#stn').textContent = String(k + 1).padStart(2, 0); st.forEach((s, i) => { const v = s.querySelector('video'); if (v) k === i ? v.play().catch(() => { }) : v.pause(); }); } $('#stl').style.setProperty('--p', c / (n - 1) * 100 + '%');
  requestAnimationFrame(tick);
}
size(); addEventListener('resize', size); new IntersectionObserver(e => { const w = vis; vis = e[0].isIntersecting; if (vis && !w) requestAnimationFrame(tick); }).observe(sec);
}
