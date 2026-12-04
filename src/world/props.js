/* The rest of N's things, kept to geometry (Gropius -> Bauhaus: square, circle,
   triangle): the ringed-planet pendant, a triangle ring, chalk formulas floating
   in the sky, petals that turn into fireflies at night, and lime ribbons of wind. */
import {
  Group, Mesh, ShaderMaterial, MeshStandardMaterial, SphereGeometry, TorusGeometry, CylinderGeometry,
  PlaneGeometry, InstancedBufferGeometry, InstancedBufferAttribute, CanvasTexture, MeshBasicMaterial,
  SRGBColorSpace, DoubleSide, Vector2, Vector3, Color, AdditiveBlending
} from 'three';

/* ── pendant: an opal planet in a gold ring ── */
const planetVert = /* glsl */`
varying vec3 vN, vV, vO;
void main(){
  vO = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = -mv.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}`;
const planetFrag = /* glsl */`
precision highp float;
uniform float uTime, uLight;
uniform vec3 uDir, uSun;
varying vec3 vN, vV, vO;
float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
void main(){
  vec3 N = normalize(vN), V = normalize(vV);
  vec3 p = vO * 2.2;
  float sw = n3(p + vec3(0.0, uTime * 0.08, 0.0));
  float band = sin(vO.y * 7.0 + sw * 5.0 + uTime * 0.15) * 0.5 + 0.5;
  vec3 col = mix(vec3(0.42, 0.52, 0.95), vec3(0.72, 0.6, 0.97), band);
  col = mix(col, vec3(0.93, 0.92, 1.0), smoothstep(0.62, 0.95, n3(p * 2.3 - uTime * 0.05)) * 0.55);
  float diff = max(dot(N, normalize(uDir)), 0.0) * 0.6 + 0.55;
  vec3 H = normalize(normalize(uDir) + V);
  float spec = pow(max(dot(N, H), 0.0), 60.0) * 0.9;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.5);
  float sparkle = step(0.985, h(floor(vO * 40.0))) * (0.5 + 0.5 * sin(uTime * 3.0 + h(floor(vO * 40.0)) * 30.0));
  vec3 c = col * diff * mix(vec3(1.0), uSun, 0.35) * uLight + spec * uSun + rim * vec3(0.8, 0.85, 1.0) * 0.6 + sparkle * 0.6;
  gl_FragColor = vec4(c, 1.0);
}`;

export function createPendant(gold) {
  const root = new Group(), swing = new Group();
  root.add(swing);
  const uniforms = { uTime: { value: 0 }, uLight: { value: 1 }, uDir: { value: new Vector3(-1, 1, 1) }, uSun: { value: new Color(1, 1, 1) } };
  const planet = new Mesh(new SphereGeometry(1, 48, 32), new ShaderMaterial({ uniforms, vertexShader: planetVert, fragmentShader: planetFrag }));
  const ring = new Mesh(new TorusGeometry(1.55, 0.085, 14, 96), gold);
  ring.scale.set(1, 1, 0.55);
  ring.rotation.set(1.28, 0.18, -0.32);
  const bail = new Mesh(new TorusGeometry(0.24, 0.07, 10, 32), gold);
  bail.position.y = 1.32;
  const cap = new Mesh(new CylinderGeometry(0.12, 0.2, 0.16, 20), gold);
  cap.position.y = 1.02;
  swing.add(planet, ring, bail, cap);
  swing.position.y = -0.6;  // hang from the bail
  return {
    root, uniforms,
    update(t) {
      uniforms.uTime.value = t;
      swing.rotation.z = Math.sin(t * 0.7) * 0.09;
      swing.rotation.x = Math.sin(t * 0.5 + 1.0) * 0.06;
      planet.rotation.y = t * 0.12;
      ring.rotation.z = -0.32 + Math.sin(t * 0.4) * 0.05;
    }
  };
}

/* ── triangle ring ── */
export function createTriangle(mat) {
  const root = new Group();
  const tri = new Mesh(new TorusGeometry(1, 0.15, 10, 3), mat);
  root.add(tri);
  return { root, update(t) { tri.rotation.set(0.5 + Math.sin(t * 0.3) * 0.4, t * 0.35, Math.PI / 2 + Math.sin(t * 0.21) * 0.2); } };
}

/* ── chalk formulas ── */
export const FORMULAS = [
  '2 · 3 · 5 · 7 · 11 · 13 · 17 · 19',
  'ℕ = {1, 2, 3, …}',
  'e^iπ + 1 = 0',
  'c ≡ mᵉ (mod n)',
  'A → ∞,  V → 0',
  'φ = (1 + √5) / 2',
  'H(X) = −Σ p log p',
  'lim (1 + 1/n)ⁿ = e',
  'P ≟ NP',
  'verdade ∨ ideais'
];
function chalk(text, font) {
  const c = document.createElement('canvas'), x = c.getContext('2d');
  const px = 64;
  x.font = `500 ${px}px ${font}`;
  const w = Math.ceil(x.measureText(text).width) + 40;
  c.width = w; c.height = px + 40;
  x.font = `500 ${px}px ${font}`; x.textBaseline = 'middle';
  // a few offset passes at low alpha: chalk instead of a vector font
  // a soft dark halo first, so white chalk still reads over white clouds
  x.shadowColor = 'rgba(30,55,75,.55)'; x.shadowBlur = 14;
  x.globalAlpha = 0.5; x.fillStyle = 'rgba(30,55,75,.35)';
  x.fillText(text, 20, c.height / 2 + 2);
  x.shadowBlur = 0;
  for (let i = 0; i < 6; i++) {
    x.globalAlpha = i === 0 ? 0.95 : 0.18;
    x.fillStyle = '#fff';
    x.fillText(text, 20 + (Math.random() - 0.5) * 2.4, c.height / 2 + (Math.random() - 0.5) * 2.4);
  }
  // erase speckles so it looks dusty
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < w * 1.4; i++) { x.globalAlpha = Math.random() * 0.5; x.fillRect(Math.random() * w, Math.random() * c.height, 1.5, 1.5); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  return { tex: t, aspect: w / c.height };
}
export function createFormula(text, font) {
  const { tex, aspect } = chalk(text, font);
  const mat = new MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0, toneMapped: false });
  const mesh = new Mesh(new PlaneGeometry(aspect, 1), mat);
  mesh.renderOrder = 2;
  return mesh;
}

/* ── petals by day, fireflies by night: all motion on the GPU ── */
const petalVert = /* glsl */`
attribute vec4 aSeed;
uniform float uTime, uPhase, uNight;
uniform vec2 uVis;
varying vec2 vUv; varying vec4 vSeed; varying float vFly;
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
void main(){
  vUv = uv; vSeed = aSeed;
  float z = mix(-7.0, 6.0, aSeed.z);
  vec2 vis = uVis * (20.0 - z) / 20.0 + 3.0;
  float t = uTime * (0.7 + aSeed.y * 0.6);
  float x = mod(aSeed.x * vis.x + uPhase * (0.8 + aSeed.w * 0.9), vis.x) - vis.x * 0.5;
  float y = vis.y * 0.5 - mod(aSeed.w * vis.y + t * (0.32 + aSeed.y * 0.25), vis.y);
  // fireflies hover instead of falling
  float fy = sin(t * 0.9 + aSeed.x * 20.0) * 0.6 + (aSeed.w - 0.5) * vis.y * 0.8;
  float fx = (aSeed.x - 0.5) * vis.x + sin(t * 0.5 + aSeed.w * 9.0) * 1.2;
  x = mix(x + sin(t * 1.3 + aSeed.x * 30.0) * 0.45, fx, uNight);
  y = mix(y, fy, uNight);
  vec3 p = position * (0.11 + aSeed.y * 0.09);
  p.xy = rot(t * (1.0 + aSeed.z * 2.0) + aSeed.x * 6.28) * p.xy;
  p.yz = rot(t * 1.7 + aSeed.y * 6.28) * p.yz;
  p = mix(p, position * (0.07 + aSeed.y * 0.05), uNight);
  vFly = uNight;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p + vec3(x, y, z), 1.0);
}`;
const petalFrag = /* glsl */`
precision highp float;
uniform float uTime, uFade;
varying vec2 vUv; varying vec4 vSeed; varying float vFly;
void main(){
  vec2 q = vUv * 2.0 - 1.0;
  float petal = 1.0 - smoothstep(0.75, 1.0, length(q * vec2(1.0, 1.7)));
  float fly = exp(-dot(q, q) * 3.0);
  vec3 pc = vSeed.x < 0.4 ? vec3(0.91, 0.32, 0.18) : vSeed.x < 0.75 ? vec3(0.85, 0.2, 0.29) : vec3(0.95, 0.6, 0.23);
  vec3 fc = vec3(0.78, 1.0, 0.45) * (0.8 + 0.6 * sin(uTime * (1.0 + vSeed.y * 2.0) + vSeed.z * 20.0));
  vec3 c = mix(pc, fc, vFly);
  float a = mix(petal * 0.8, fly, vFly) * uFade;
  if (a < 0.01) discard;
  gl_FragColor = vec4(c, a);
}`;
export function createPetals(count) {
  const geo = new InstancedBufferGeometry();
  const quad = new PlaneGeometry(1, 0.6);
  geo.index = quad.index; geo.attributes.position = quad.attributes.position; geo.attributes.uv = quad.attributes.uv;
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  geo.setAttribute('aSeed', new InstancedBufferAttribute(seeds, 4));
  geo.instanceCount = count;
  const uniforms = { uTime: { value: 0 }, uPhase: { value: 0 }, uNight: { value: 0 }, uVis: { value: new Vector2(20, 11) }, uFade: { value: 1 } };
  const mat = new ShaderMaterial({ uniforms, vertexShader: petalVert, fragmentShader: petalFrag, transparent: true, depthWrite: false, side: DoubleSide });
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 5;
  return { mesh, uniforms };
}

/* ── wind ribbons: long lime strips waving and travelling across the sky ── */
const ribbonVert = /* glsl */`
uniform float uTime, uSpan, uBase, uAmp, uWidth, uPhase, uSpeed;
varying float vU, vSide, vTwist;
void main(){
  float u = position.x + 0.5;
  float X = (u - 0.5) * uSpan;
  float t = uTime * uSpeed + uPhase;
  float y = uBase + uAmp * sin(X * 0.32 + t * 0.9) + uAmp * 0.45 * sin(X * 0.71 - t * 1.3 + uPhase);
  float tw = cos(X * 0.55 + t * 1.6 + uPhase * 2.0);
  float w = uWidth * (0.25 + 0.75 * abs(tw));
  vec3 p = vec3(X, y + position.y * w, sin(X * 0.25 + t) * 1.2);
  vU = u; vSide = position.y; vTwist = tw;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
const ribbonFrag = /* glsl */`
precision highp float;
uniform float uTime, uSpeed, uPhase, uFade, uNight, uResX, uLeft;
varying float vU, vSide, vTwist;
void main(){
  // keep the wind off the column of text on the left
  float fx = gl_FragCoord.x / uResX;
  float keep = mix(1.0, smoothstep(0.3, 0.55, fx), uLeft);
  float head = fract(uTime * uSpeed * 0.06 + uPhase * 0.37) * 1.8 - 0.2;
  float a = smoothstep(head - 0.75, head - 0.25, vU) * (1.0 - smoothstep(head - 0.04, head, vU));
  a *= 1.0 - smoothstep(0.35, 0.5, abs(vSide));
  vec3 c = mix(vec3(0.84, 0.97, 0.6), vec3(0.56, 0.82, 0.31), vU);
  c *= 0.93 + 0.07 * sign(vTwist);
  c = mix(c, vec3(0.7, 1.0, 0.5), uNight * 0.5);
  float al = a * 0.8 * uFade * keep;
  if (al < 0.01) discard;
  gl_FragColor = vec4(c, al);
}`;
export function createRibbons(n) {
  const root = new Group(), list = [];
  const geo = new PlaneGeometry(1, 1, 140, 1);
  const cfg = [[2.2, 0.9, 0.16, 0, 1], [0.2, 1.3, 0.1, 2.1, 0.8], [3.4, 0.6, 0.07, 4.2, 1.2], [-1.6, 1.1, 0.06, 5.5, 0.9]];
  for (let i = 0; i < n; i++) {
    const [base, amp, width, phase, speed] = cfg[i];
    const uniforms = { uTime: { value: 0 }, uSpan: { value: 30 }, uBase: { value: base }, uAmp: { value: amp }, uWidth: { value: width }, uPhase: { value: phase }, uSpeed: { value: speed }, uFade: { value: 1 }, uNight: { value: 0 }, uResX: { value: 1 }, uLeft: { value: 1 } };
    const m = new Mesh(geo, new ShaderMaterial({ uniforms, vertexShader: ribbonVert, fragmentShader: ribbonFrag, transparent: true, depthWrite: false, side: DoubleSide }));
    m.frustumCulled = false; m.renderOrder = 3;
    root.add(m); list.push(uniforms);
  }
  return { root, list };
}

export function goldMaterial(env) {
  return new MeshStandardMaterial({ color: '#e2b24a', roughness: 0.28, metalness: env ? 0.95 : 0.45, emissive: '#3a2604', emissiveIntensity: env ? 0 : 0.6 });
}
export { AdditiveBlending };
