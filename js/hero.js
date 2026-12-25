// The liquid "Portfolio" word with the chrome O and the grid sphere
{
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), out = t => 1 - Math.pow(1 - clamp(t, 0, 1), 4), io = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/* ---- floating tools ---- */
const I = { pen: 'M12 20l-3-7 9-10 3 3-7 10zM9 13l-6 8 8-5', play: 'M4 4h16v16H4zM10 8l6 4-6 4z', layers: 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5', type: 'M5 7V4h14v3M12 4v16M9 20h6', crop: 'M7 2v15h15M2 7h15v15', film: 'M3 5h18v14H3zM7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4', curve: 'M3 19C10 19 12 5 21 5M3 19h4M17 5h4', wave: 'M3 12h2M7 8v8M11 4v16M15 7v10M19 10v4', drop: 'M12 3c5 6 7 8 7 12a7 7 0 01-14 0c0-4 2-6 7-12z', star: 'M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z' };
const P = [['pen', 7, 14, 1], ['layers', 24, 17], ['type', 63, 13], ['star', 84, 16], ['play', 92, 38, 1], ['film', 4, 46], ['crop', 10, 75], ['curve', 27, 82], ['wave', 71, 77, 1], ['drop', 85, 84]];
const phone = innerWidth < 821, PM = [['pen', 8, 13, 1], ['layers', 40, 17], ['type', 80, 14], ['play', 86, 27, 1], ['film', 7, 56], ['star', 84, 58], ['crop', 10, 85], ['wave', 82, 83, 1]];
$('#icons').innerHTML = (phone ? PM : P).map(([n, x, y, r], i) => `<i class="${r ? 'r' : ''}" style="left:${x}%;top:${y}%;--d:${1 + i * .09}s"><svg viewBox="0 0 24 24"><path d="${I[n]}"/></svg></i>`).join('');
const ics = [...document.querySelectorAll('#icons i')];

/* ---- WebGL word ---- */
const hero = $('#hero'), frame = $('#frame'), sign = $('#sign'), drag = $('#drag');
let R, scene, cam, word, blob, ball, W, H, fw, scale = 1, start = 0, vis = false, m = { x: .5, y: .5, X: .5, Y: .5, on: 0, k: 0, idle: 1 };
try { R = new THREE.WebGLRenderer({ canvas: $('#gl'), alpha: true, antialias: true }); } catch (e) { R = null; }
const TW = 2048, TH = 960;
let gap = [.5, .5, .1];
function texture() {
  const c = document.createElement('canvas'); c.width = TW; c.height = TH; const g = c.getContext('2d');
  let s = 400; g.font = `800 ${s}px Po`; g.letterSpacing = '-14px';
  const o = s * .60, w = () => g.measureText('Portf').width + o + g.measureText('lio').width; s *= (TW - 90) / w(); g.font = `800 ${s}px Po`; g.letterSpacing = -s * .035 + 'px';
  const O = s * .60, a = g.measureText('Portf').width, x0 = (TW - (a + O + g.measureText('lio').width)) / 2 + 4, y = TH * .5 + s * .33;
  const gr = g.createLinearGradient(0, y - s * .75, TW, y); gr.addColorStop(0, '#fff'); gr.addColorStop(.18, '#a9a3a2'); gr.addColorStop(.36, '#f4f1f0'); gr.addColorStop(.52, '#8d8685'); gr.addColorStop(.7, '#fff'); gr.addColorStop(.86, '#b1aaa9'); gr.addColorStop(1, '#f7f4f3');
  g.fillStyle = gr; g.fillText('Portf', x0, y); g.fillText('lio', x0 + a + O, y);
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(20,8,9,.17)'; for (let i = 0; i < TW; i += 7) g.fillRect(i, 0, 2, TH);
  gap = [(x0 + a + O * .48) / TW, (y - s * .275) / TH, O * .60 / TW];
  const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t;
}
function build() {
  scene = new THREE.Scene(); cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  word = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { t: { value: texture() }, m: { value: new THREE.Vector2(.5, .5) }, k: { value: 0 }, r: { value: 0 }, a: { value: TW / TH }, T: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform sampler2D t;uniform vec2 m;uniform float k,r,a,T;
    vec4 s(vec2 p){return (p.x<0.||p.y<0.||p.x>1.||p.y>1.)?vec4(0.):texture2D(t,p);}
    void main(){vec2 d=(u-m)*vec2(a,1.);float l=length(d);float f=exp(-l*l*9.)*k;float an=f*2.6;float c=cos(an),n=sin(an);vec2 q=mat2(c,-n,n,c)*d*(1.-f*.34);
      q+=f*.05*vec2(sin(d.y*16.+T*1.5),cos(d.x*13.+T));vec2 p=m+q/vec2(a,1.);
      float e=smoothstep(r-.24,r,u.x),b=e*.045;vec4 o=vec4(0.);for(int i=-4;i<=4;i++)o+=s(p+vec2(float(i)*b*.3,0.));o/=9.;
      gl_FragColor=vec4(o.rgb/max(o.a,.001),o.a*(1.-e));}` }));
  word.renderOrder = 2; scene.add(word);
  const nz = `float N(vec3 p){return sin(p.x*2.1+T)*cos(p.y*1.7-T*.8)*.5+sin(p.z*2.6+p.x*1.3+T*.6)*.35+cos(p.y*3.1+T*.5)*.15;}
    vec3 P(vec2 a){float A=a.x*6.28318,B=a.y*6.28318;vec3 c=vec3(cos(A),sin(A),0.);vec3 n=c*cos(B)+vec3(0.,0.,sin(B));vec3 p=c*.64+n*.36;return p+n*N(p*1.9)*.17;}`;
  blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 150, 70), new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, uniforms: { T: { value: 0 }, o: { value: 0 } },
    vertexShader: `uniform float T;varying vec3 n,v;${nz}void main(){vec3 p=P(uv),x=P(uv+vec2(.004,0.))-p,y=P(uv+vec2(0.,.006))-p;n=normalize(normalMatrix*cross(x,y));vec4 e=modelViewMatrix*vec4(p,1.);v=p;gl_Position=projectionMatrix*e;}`,
    fragmentShader: `varying vec3 n,v;uniform float T,o;void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 r=reflect(vec3(0.,0.,-1.),N);
      float b=sin(r.y*7.5+r.x*3.+sin(r.x*4.+T*.5)*1.1),c=smoothstep(-.15,.35,b);float h=smoothstep(.55,.98,sin(r.x*5.-r.y*6.+1.));vec3 C=mix(vec3(.035,.03,.032),vec3(.96),c*.93);
      C=mix(C,vec3(1.),h*.6);float R=smoothstep(.15,.95,-r.y*.75+r.x*.25+.25*sin(T+v.x*3.));C=mix(C,vec3(1.,.10,.16)*(.35+c*.9),R*.85);float f=pow(1.-abs(N.z),2.5);C+=f*vec3(.6,.45,.45);gl_FragColor=vec4(C,o);}` }));
  blob.renderOrder = 3; scene.add(blob);
  const v = []; for (let i = 1; i < 30; i++) { const a = i / 30 * Math.PI, r = Math.sin(a), y = Math.cos(a); for (let j = 0; j < 72; j++) for (const q of [j, j + 1]) { const b = q / 72 * 6.28318; v.push(Math.cos(b) * r, y, Math.sin(b) * r); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  ball = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xff4a55, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthTest: false })); ball.renderOrder = 1; scene.add(ball);
  size();
}
function size() {
  W = hero.clientWidth; H = hero.clientHeight; const mob = W < 821; fw = Math.min(W * (mob ? .9 : .77), H * 1.75);
  R.setPixelRatio(Math.min(devicePixelRatio || 1, mob ? 2 : 1.75)); R.setSize(W, H, false); Object.assign(cam, { left: -W / 2, right: W / 2, top: H / 2, bottom: -H / 2 }); cam.updateProjectionMatrix(); lay();
}
function lay() {
  const w = fw * scale, h = w * .34, mob = W < 821; frame.style.width = w + 'px'; frame.style.height = h + 'px';
  if (sign.dataset.d) { const s = w / (mob ? 980 : 1450) * (mob ? 1.5 : 1); sign.style.transform = `translate(-50%,-50%) translate(${w * .22}px,${h * .37}px) rotate(-8deg) scale(${clamp(w * .42 / sign.offsetWidth, .1, 1)})`; }
}
const cy = () => H * (.5 - (W < 821 ? .40 : .47));
function begin() { if (start) return; hero.classList.add('on'); start = performance.now(); setTimeout(() => { sign.dataset.d = 1; lay(); }, calm ? 0 : 1650); }
function tick(now) {
  if (!vis) return; const t = (now - start) / 1000, T = now / 1000, cyv = cy(), w = fw * scale * .93, h = w * TH / TW;
  if (m.idle > .5 && !calm) { m.X = .5 + Math.sin(T * .55) * .4; m.Y = .47 + Math.sin(T * .9) * .17; m.on = t > 3.4 ? .85 : 0; }
  m.x += (m.X - m.x) * .07; m.y += (m.Y - m.y) * .07; m.k += (m.on - m.k) * .05;
  const px = (m.x - .5) * W, py = (.5 - m.y) * H, oy = cyv - h * .06;
  word.scale.set(w, h, 1); word.position.set(0, oy, 0); const U = word.material.uniforms; U.m.value.set((px) / w + .5, (py - oy) / h + .5); U.k.value = m.k * .95; U.T.value = T; U.r.value = calm ? 1.4 : io((t - 1.75) / 1.5) * 1.3;
  const s = w * gap[2] * 1.02; blob.scale.setScalar(s * out((t - 2.1) / 1)); blob.position.set((gap[0] - .5) * w, oy + (.5 - gap[1]) * h, 200); blob.rotation.set(Math.sin(T * .7) * .35 + m.y * .5 - .2, Math.sin(T * .5) * .5 + (m.x - .5), T * .35); blob.material.uniforms.T.value = T * 1.1; blob.material.uniforms.o.value = io((t - 2.1) / .5);
  ball.scale.setScalar(Math.min(W, H) * .29); ball.position.set(px, py, -300); ball.rotation.set(T * .13 + .5, T * .2, .45 + Math.sin(T * .3) * .2); ball.material.opacity = m.k * .30;
  ics.forEach((e, i) => { const k = (i % 3 + 1) * 9; e.style.transform = `translate(${(.5 - m.x) * k}px,${(.5 - m.y) * k}px)`; });
  R.render(scene, cam); requestAnimationFrame(tick);
}
hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); m.X = (e.clientX - r.left) / W; m.Y = (e.clientY - r.top) / H; m.on = 1; m.idle = 0; clearTimeout(m.t); m.t = setTimeout(() => m.idle = 1, 2600); });
/* resize handle */
let d0; drag.addEventListener('pointerdown', e => { drag.setPointerCapture(e.pointerId); d0 = [e.clientX, scale]; frame.classList.add('drag'); window.sfx && sfx('ui'); });
drag.addEventListener('pointermove', e => { if (!d0) return; scale = clamp(d0[1] + (e.clientX - d0[0]) * 2 / fw, .5, W < 821 ? 1 : 1.12); drag.lastElementChild.textContent = Math.round(scale * 100) + '%'; sign.style.transitionDuration = '0s'; lay(); });
const up = () => { if (!d0) return; d0 = 0; frame.classList.remove('drag'); drag.lastElementChild.textContent = 'Drag me'; sign.style.transitionDuration = ''; }; drag.addEventListener('pointerup', up); drag.addEventListener('pointercancel', up);
drag.addEventListener('keydown', e => { const s = { ArrowLeft: -.05, ArrowRight: .05 }[e.key]; if (s) { scale = clamp(scale + s, .5, 1.1); lay(); } });
Promise.all([document.fonts.load('800 80px Po'), document.fonts.load('80px Sc')]).finally(() => {
  if (R) { build(); addEventListener('resize', size); } else { frame.style.cssText += 'width:80vw;height:27vw'; const f = $('#hero .sr'); f.className = 'flat'; const fit = () => { fw = Math.min(hero.clientWidth * (innerWidth < 821 ? .9 : .77), hero.clientHeight * 1.75); W = hero.clientWidth; lay(); f.style.fontSize = fw * .205 + 'px'; }; fit(); addEventListener('resize', fit); }
  new IntersectionObserver(e => { const x = e[0]; if (x.intersectionRatio > .3) begin(); const was = vis; vis = x.isIntersecting && !!R; if (vis && !was) requestAnimationFrame(tick); }, { threshold: [0, .35] }).observe(hero);
});
}
