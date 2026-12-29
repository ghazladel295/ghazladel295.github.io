// First screen: a round wall of posters with the LENOR mark standing in the middle.
// Drag turns the wall, scroll walks the camera through it, a click opens the poster.
const HERO_WALL = [16,97,71,27,30,12,109,68,2,99,51,118,49,20,106,14,38,127,31,83,53,125,9,60,103,44,124,24,67,6,93,85,63,75,122,43,8,72,121,39,113,5,111,47,86,90,65,42];
window.hero = (() => {
  const el = document.getElementById('gl'), sec = document.getElementById('hero');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ROWS = 3, COLS = 22, R = 10, W = 2.42, H = 3.02, GAP = 3.3, FLOOR = -4.55;
  let gl;
  try { gl = new THREE.WebGLRenderer({ canvas: el, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { sec.classList.add('flat'); return { ready: Promise.resolve(), start() {}, frame() {}, size() {} }; }
  gl.setClearColor(0x050507, 1);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 80);

  const mgr = new THREE.TextureLoader();
  const load = (u) => new Promise(ok => mgr.load(u, t => { t.anisotropy = 8; ok(t); }, undefined, () => ok(null)));

  const U = { map: { value: null }, uSpin: { value: 0 }, uIn: { value: 0 }, uOut: { value: 0 }, uTime: { value: 0 }, uHot: { value: -1 }, uFloor: { value: FLOOR } };
  const vert = `
    attribute vec4 slot; attribute vec2 cell; attribute vec3 rnd;
    uniform float uSpin,uIn,uOut,uTime,uHot,uFloor; uniform float uFlip;
    varying vec2 vUv,vQ; varying float vA,vDim,vHot,vY;
    void main(){
      float dir = mod(slot.y,2.)<.5?1.:-1.;
      float a = slot.x + uSpin*dir*(1.-.22*slot.y);
      a = mod(a+3.14159265,6.2831853)-3.14159265;
      vHot = abs(slot.z-uHot)<.5?1.:0.;
      float e = clamp(uIn*1.9-rnd.x*.9,0.,1.); e = 1.-pow(1.-e,4.);
      vec3 q = position; float r = ${R.toFixed(1)} - vHot*.7;
      q.xy *= 1.+vHot*.05;
      float b = a + q.x/r;
      vec3 p = vec3(sin(b)*r, q.y+slot.w, -cos(b)*r);
      p.y += sin(uTime*.5+rnd.y*6.28)*.05;
      vec3 far = vec3(p.x*2.6+(rnd.y-.5)*16., p.y*3.+(rnd.z-.5)*14., p.z-14.-rnd.x*18.);
      p = mix(far,p,e);
      float o = uOut*uOut*(.6+rnd.x);
      p.xy += normalize(p.xy+.001)*o*9.; p.z += o*7.*(rnd.y+.35);
      if(uFlip>.5) p.y = 2.*uFloor-p.y;
      vUv = (cell + vec2(uv.x,1.-uv.y))/vec2(8.,6.); vUv.y = 1.-vUv.y; vQ = uv; vA = a; vDim = e; vY = p.y;
      gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    }`;
  const frag = `
    precision highp float; uniform sampler2D map; uniform float uTime,uFlip,uFloor,uOut;
    varying vec2 vUv,vQ; varying float vA,vDim,vHot,vY;
    void main(){
      vec2 s = vec2(${W},${H}), d = abs(vQ-.5)*s-(s*.5-.12); float c = length(max(d,0.))-.12;
      float al = 1.-smoothstep(-.012,.012,c); if(al<.02) discard;
      vec3 t = texture2D(map,vUv).rgb;
      float g = exp(-vA*vA*.62);
      float sw = sin(uTime*.32)*1.5, red = exp(-pow((vA-sw)*2.1,2.));
      float bl = exp(-pow((vA+sw*.8+.5)*1.7,2.));
      vec3 col = t*(.13+.62*g) + t*vec3(.86,.1,.12)*red*.7 + t*vec3(.24,.42,1.)*bl*.5;
      col += vec3(.5,.02,.05)*red*.06 + vec3(.1,.2,.9)*bl*.04;
      col = mix(col,t*1.12,vHot);
      if(uFlip>.5){ col *= .34*exp((vY-uFloor)*.62); }
      col *= vDim*(1.-uOut*.75);
      gl_FragColor = vec4(col,al);
    }`;
  const n = ROWS * COLS, plane = new THREE.PlaneGeometry(W, H, 8, 1), g = new THREE.InstancedBufferGeometry();
  g.index = plane.index; g.attributes.position = plane.attributes.position; g.attributes.uv = plane.attributes.uv; g.instanceCount = n;
  const slot = new Float32Array(n * 4), cell = new Float32Array(n * 2), rnd = new Float32Array(n * 3), who = [];
  for (let i = 0; i < n; i++) {
    const row = i / COLS | 0, c = i % COLS, k = (c + row * 17) % HERO_WALL.length;
    slot.set([c / COLS * Math.PI * 2 + row * .14, row, i, (row - 1) * GAP + .2], i * 4); cell.set([k % 8, k / 8 | 0], i * 2);
    rnd.set([Math.random(), Math.random(), Math.random()], i * 3); who.push(HERO_WALL[k]);
  }
  g.setAttribute('slot', new THREE.InstancedBufferAttribute(slot, 4)); g.setAttribute('cell', new THREE.InstancedBufferAttribute(cell, 2)); g.setAttribute('rnd', new THREE.InstancedBufferAttribute(rnd, 3));
  for (const flip of [1, 0]) {
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: { ...U, uFlip: { value: flip } }, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    m.frustumCulled = false; scene.add(m);
  }

  // the mark: many thin slices behind the front face give it a solid red and violet edge
  const mark = new THREE.Group(); scene.add(mark);
  const glow = (c, s, x, y, z, o) => {
    const k = document.createElement('canvas'); k.width = k.height = 128; const x2 = k.getContext('2d'), gr = x2.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, c); gr.addColorStop(1, 'transparent'); x2.fillStyle = gr; x2.fillRect(0, 0, 128, 128);
    const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(k), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, opacity: o, transparent: true }));
    p.scale.set(s, s, 1); p.position.set(x, y, z); scene.add(p); return p;
  };
  const g1 = glow('#2440ff', 15, -2, 1, -5, .5), g2 = glow('#a00b17', 13, 3, -1.6, -5, .5);

  const dn = 260, dp = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) dp.set([(Math.random() - .5) * 20, (Math.random() - .4) * 10, -Math.random() * 11 + 2], i * 3);
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x9db4ff, size: .028, transparent: true, opacity: .55, depthWrite: false })); scene.add(dust);

  const ready = Promise.all([load('atlas/wall.jpg'), load('brand/mark.webp')]).then(([a, m]) => {
    if (a) { a.generateMipmaps = true; U.map.value = a; } else sec.classList.add('flat');
    if (!m) return;
    const asp = 979 / 806, q = new THREE.PlaneGeometry(4.1 * asp, 4.1), N = 30, back = new THREE.Color('#b30d1b'), mid = new THREE.Color('#1a0838');
    for (let i = 0; i < N; i++) {
      const f = i / (N - 1), top = i === N - 1;
      const col = top ? new THREE.Color('#fff') : mid.clone().lerp(back, Math.pow(1 - f, 1.4));
      const mt = top ? new THREE.MeshBasicMaterial({ map: m, transparent: true, depthWrite: false })
        : new THREE.ShaderMaterial({ uniforms: { map: { value: m }, c: { value: col } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D map;uniform vec3 c;varying vec2 v;void main(){if(texture2D(map,v).a<.55)discard;gl_FragColor=vec4(c,1.);}', transparent: true });
      const s = new THREE.Mesh(q, mt); s.position.z = (f - 1) * .62; s.renderOrder = 10 + i; mark.add(s);
    }
  });

  let w = 1, h = 1, spin = .2, vel = .0011, drag = null, mx = 0, my = 0, sx = 0, sy = 0, t0 = 0, began = 0, hot = -1, moved = 0;
  const size = () => {
    w = el.clientWidth; h = el.clientHeight; if (!w) return;
    gl.setPixelRatio(Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.6)); gl.setSize(w, h, false);
    cam.aspect = w / h; cam.fov = w / h < .8 ? 66 : w / h < 1.25 ? 58 : 48; cam.updateProjectionMatrix();
  };
  const V = new THREE.Vector3();
  const pick = (x, y) => {            // where the pointer meets the round wall
    const r = el.getBoundingClientRect(); V.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1, .5).unproject(cam).sub(cam.position).normalize();
    const o = cam.position, a = V.x * V.x + V.z * V.z, b = 2 * (o.x * V.x + o.z * V.z), c = o.x * o.x + o.z * o.z - R * R, k = (-b + Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a);
    const px = o.x + V.x * k, py = o.y + V.y * k, pz = o.z + V.z * k, ang = Math.atan2(px, -pz);
    for (let i = 0; i < n; i++) {
      const row = slot[i * 4 + 1]; if (Math.abs(py - slot[i * 4 + 3]) > H / 2) continue;
      let d = slot[i * 4] + spin * (row % 2 ? -1 : 1) * (1 - .22 * row) - ang; d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      if (Math.abs(d) < W / 2 / R) return i;
    }
    return -1;
  };
  el.addEventListener('pointerdown', e => { drag = e.clientX; moved = 0; });
  addEventListener('pointerup', e => { if (drag === null) return; drag = null; if (moved < 8 && e.target === el) { const i = pick(e.clientX, e.clientY); if (i >= 0) window.openPosters([...new Set(HERO_WALL)], who[i]); } });
  addEventListener('pointercancel', () => drag = null);
  addEventListener('pointermove', e => {
    mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1;
    if (drag !== null) { const d = e.clientX - drag; drag = e.clientX; moved += Math.abs(d); vel = d * .0011; }
    else if (e.pointerType === 'mouse' && e.target === el && began) hot = pick(e.clientX, e.clientY);
    else hot = -1;
  }, { passive: true });

  const frame = (now, p) => {         // p: 0 at the top, 1 when the first screen is gone
    if (!began) return;
    const t = (now - began) / 1000, dt = Math.min(.05, (now - (t0 || now)) / 1000); t0 = now;
    const idle = calm ? 0 : .0011; vel += ((drag === null ? idle * Math.sign(vel || 1) : 0) - vel) * .045; spin += vel * (dt * 60);
    sx += (mx - sx) * .05; sy += (my - sy) * .05;
    U.uTime.value = calm ? 2 : t; U.uSpin.value = spin; U.uIn.value = calm ? 1 : Math.min(1, t / 2.6); U.uHot.value = p < .05 ? hot : -1; U.uOut.value = Math.max(0, (p - .35) / .65);
    const pull = calm ? 0 : Math.pow(1 - Math.min(1, t / 2.6), 3) * 7, narrow = w / h < .8;
    cam.position.set(sx * .9, .35 - sy * .35, 3.6 + pull - p * 10.5); cam.lookAt(sx * .25, .1, cam.position.z - 10);
    const k = Math.min(1, t / 1.8), ease = 1 - Math.pow(1 - (calm ? 1 : k), 4), sc = (narrow ? .6 : .8) * ease * (1 + p * .5);
    mark.scale.setScalar(Math.max(.001, sc)); mark.position.set(narrow ? 0 : .95 * (1 - p), (narrow ? 1.55 : .85) + (calm ? 0 : Math.sin(t * .8) * .09), -3.6 + p * 1.5);
    mark.rotation.set(sy * .16, (calm ? -.35 : Math.sin(t * .55) * .42) + sx * .3 + (1 - ease) * 2.4 + p * 2.6, 0);
    mark.visible = p < .62;
    g1.material.opacity = .5 * ease * (1 - p); g2.material.opacity = .46 * ease * (1 - p); g1.position.x = -2 + Math.sin(t * .4); g2.position.x = 3 + Math.cos(t * .35);
    dust.rotation.y = t * .01;
    el.style.cursor = hot >= 0 ? 'pointer' : 'grab';
    gl.render(scene, cam);
  };
  return { ready, start() { began = performance.now(); size(); }, frame, size };
})();
