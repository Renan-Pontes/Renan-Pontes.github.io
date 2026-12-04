/* Sky: the three paintings (morning, sunset, night: same scene, same framing)
   blended by the time of day, with motion added in the shader: clouds breathing,
   grass and pampas in the wind, cloud shadows on the hill, a sun (or moon) glow
   with slow rays, twinkling stars, and the veil that keeps text readable. */
import { Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector3, Color } from 'three';

// Where the light source sits in each painting (image uv, y up).
export const PAINT = {
  aspect: 1536 / 1024,
  sun: { day: [0.05, 0.95], dusk: [0.18, 0.497], night: [0.0625, 0.916] }
};

const vert = /* glsl */`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`;

const frag = /* glsl */`
precision highp float;
uniform sampler2D tDay, tDusk, tNight;
uniform float uHasDusk, uHasNight;
uniform vec2 uRes, uFocus, uPar, uSun;
uniform float uImgAspect, uZoom, uTod, uTime, uVeil, uSide, uMobile, uSunAmt, uDetail;
uniform vec3 uVeilCol, uSunCol;
varying vec2 vUv;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.55; for (int i = 0; i < 3; i++){ v += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return v; }
float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }

vec2 cover(vec2 uv){
  float sa = uRes.x / uRes.y;
  vec2 s = sa > uImgAspect ? vec2(1.0, uImgAspect / sa) : vec2(sa / uImgAspect, 1.0);
  s /= uZoom;
  vec2 c = clamp(uFocus, s * 0.5, 1.0 - s * 0.5);
  return c + (uv - 0.5) * s;
}

void main(){
  vec2 uv = cover(vUv) + uPar;
  float t = uTime;
  float a = uTod;

  // regions of the painting: hill and grass at the bottom right, open sky above
  float ground = smoothstep(0.52, 0.18, uv.y - (uv.x - 0.5) * 0.35);
  float skyM = smoothstep(0.5, 0.72, uv.y);

  // wind in the grass (stronger toward the front of the hill), clouds breathing
  vec2 sway = vec2(
    sin(uv.y * 46.0 + t * 1.9 + uv.x * 11.0) * 0.0014 + sin(uv.y * 97.0 - t * 3.1 + uv.x * 5.0) * 0.0006,
    sin(uv.x * 31.0 + t * 1.3) * 0.0004) * ground * uDetail;
  vec2 drift = (vec2(noise(uv * 3.5 + vec2(t * 0.025, 0.0)), noise(uv * 3.5 + vec2(4.7, t * 0.02))) - 0.5) * 0.007 * skyM * uDetail;
  vec2 suv = uv + sway + drift;

  vec3 day = texture2D(tDay, suv).rgb;
  vec3 dusk = uHasDusk > 0.5 ? texture2D(tDusk, suv).rgb : day * vec3(1.12, 0.8, 0.66);
  vec3 col;

  // morning -> afternoon (warmer, lower contrast) -> sunset painting
  float warm = smoothstep(0.0, 0.85, a);
  vec3 dayG = day * mix(vec3(1.0), vec3(1.07, 0.97, 0.84), warm);
  dayG = mix(dayG, vec3(luma(dayG)) * vec3(1.1, 0.95, 0.8), warm * 0.18);
  col = mix(dayG, dusk, smoothstep(0.55, 1.0, a));

  // sunset -> blue hour -> night painting
  if (a > 1.0) {
    vec3 night = uHasNight > 0.5 ? texture2D(tNight, suv).rgb : dusk * vec3(0.22, 0.26, 0.45);
    vec3 blue = mix(dusk, vec3(luma(dusk)) * vec3(0.55, 0.52, 0.95), 0.55) * 0.72;
    col = mix(dusk, blue, smoothstep(1.0, 1.35, a));
    col = mix(col, night, smoothstep(1.25, 1.8, a));
    // stars twinkle where the night sky is dark
    float nightAmt = smoothstep(1.45, 1.9, a);
    vec2 g = floor(uv * vec2(uImgAspect, 1.0) * 330.0);
    float h = hash(g);
    float tw = step(0.9962, h) * (0.45 + 0.55 * sin(t * (1.5 + h * 4.0) + h * 60.0));
    float dark = 1.0 - smoothstep(0.18, 0.4, luma(night));
    col += tw * nightAmt * skyM * dark * vec3(0.85, 0.92, 1.0) * 0.9;
  }

  // cloud shadows crossing the hill (daylight only)
  float sh = fbm(uv * vec2(2.6, 4.2) + vec2(t * 0.018, t * 0.004));
  col *= 1.0 - 0.16 * smoothstep(0.48, 0.78, sh) * ground * (1.0 - smoothstep(0.7, 1.1, a)) * uDetail;

  // sun / moon glow and slowly turning rays
  vec2 dv = (uv - uSun) * vec2(uImgAspect, 1.0);
  float d = length(dv);
  float ang = atan(dv.y, dv.x);
  float rays = pow(0.5 + 0.5 * sin(ang * 14.0 + t * 0.12 + noise(vec2(ang * 2.0, t * 0.05)) * 5.0), 7.0) * exp(-d * 3.2);
  float glow = exp(-d * 7.0) * 0.45 + exp(-d * 24.0) * 0.35;
  col += uSunCol * (glow + rays * 0.28 * uDetail) * uSunAmt;

  // readability: a veil over the middle of the page, a side gradient behind the hero copy
  float side = uMobile > 0.5
    ? mix(0.42, 0.9, smoothstep(0.75, 0.1, vUv.y))
    : (1.0 - smoothstep(0.0, 0.6, vUv.x)) * 0.9;
  float v = max(uVeil, side * uSide);
  col = mix(col, uVeilCol, v);

  // a little grain so gradients never band
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 91.0) - 0.5) * 0.014;
  gl_FragColor = vec4(col, 1.0);
}`;

export function createSky() {
  const uniforms = {
    tDay: { value: null }, tDusk: { value: null }, tNight: { value: null },
    uHasDusk: { value: 0 }, uHasNight: { value: 0 },
    uRes: { value: new Vector2(1, 1) }, uFocus: { value: new Vector2(0.62, 0.5) }, uPar: { value: new Vector2() },
    uSun: { value: new Vector2(...PAINT.sun.day) },
    uImgAspect: { value: PAINT.aspect }, uZoom: { value: 1.05 },
    uTod: { value: 0 }, uTime: { value: 0 }, uVeil: { value: 0 }, uSide: { value: 1 }, uMobile: { value: 0 },
    uSunAmt: { value: 0.6 }, uDetail: { value: 1 },
    uVeilCol: { value: new Color(0.965, 0.973, 0.969) }, uSunCol: { value: new Color(1, 0.95, 0.8) }
  };
  const mat = new ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, depthWrite: false, depthTest: false, toneMapped: false });
  const mesh = new Mesh(new PlaneGeometry(2, 2), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

/* Light for the 3D objects, matched to the painting at each time of day. */
const K = [
  { t: 0,   sun: '#fff4dc', si: 1.7, dir: [-1.2, 1.3, 1.5],  sky: '#d4e8ff', gnd: '#9cc77a', hi: 1.0,  env: 0.9,  veil: [0.965, 0.973, 0.969], sc: '#fff1c9', sa: 0.55 },
  { t: 0.5, sun: '#ffe2b0', si: 1.6, dir: [-1.4, 0.8, 1.3],  sky: '#ffe3c4', gnd: '#a7b878', hi: 0.9,  env: 0.85, veil: [0.98, 0.962, 0.935],  sc: '#ffd9a0', sa: 0.5 },
  { t: 1,   sun: '#ffab73', si: 1.7, dir: [-1.8, 0.25, 1.0], sky: '#ffc2a6', gnd: '#7a6252', hi: 0.75, env: 0.65, veil: [1.0, 0.95, 0.9],      sc: '#ffb070', sa: 0.85 },
  { t: 1.4, sun: '#b9a6ff', si: 1.1, dir: [-1.2, 0.7, 1.2],  sky: '#7d79c4', gnd: '#2f3048', hi: 0.6,  env: 0.4,  veil: [0.2, 0.2, 0.3],       sc: '#c8b8ff', sa: 0.25 },
  { t: 2,   sun: '#a9c2ff', si: 0.9, dir: [-1.0, 1.1, 1.2],  sky: '#3a4a86', gnd: '#141c2c', hi: 0.55, env: 0.3,  veil: [0.06, 0.09, 0.13],    sc: '#dfe8ff', sa: 0.3 }
];
const _a = new Color(), _b = new Color();
export function lightAt(tod, out) {
  let i = 0;
  while (i < K.length - 2 && tod > K[i + 1].t) i++;
  const A = K[i], B = K[i + 1], f = Math.min(1, Math.max(0, (tod - A.t) / (B.t - A.t)));
  const lerp = (x, y) => x + (y - x) * f;
  out.sun.copy(_a.set(A.sun)).lerp(_b.set(B.sun), f);
  out.sky.copy(_a.set(A.sky)).lerp(_b.set(B.sky), f);
  out.gnd.copy(_a.set(A.gnd)).lerp(_b.set(B.gnd), f);
  out.sunCol.copy(_a.set(A.sc)).lerp(_b.set(B.sc), f);
  out.si = lerp(A.si, B.si); out.hi = lerp(A.hi, B.hi); out.env = lerp(A.env, B.env); out.sa = lerp(A.sa, B.sa);
  out.dir.set(lerp(A.dir[0], B.dir[0]), lerp(A.dir[1], B.dir[1]), lerp(A.dir[2], B.dir[2])).normalize();
  out.veil.setRGB(lerp(A.veil[0], B.veil[0]), lerp(A.veil[1], B.veil[1]), lerp(A.veil[2], B.veil[2]));
  // the light source in the painting travels from the morning sun to the setting sun, then the moon
  const s = PAINT.sun;
  if (tod <= 1) { const g = tod * tod; out.sunPos.set(s.day[0] + (s.dusk[0] - s.day[0]) * g, s.day[1] + (s.dusk[1] - s.day[1]) * g); }
  else { const g = Math.min(1, Math.max(0, (tod - 1.3) / 0.5)); out.sunPos.set(s.dusk[0] + (s.night[0] - s.dusk[0]) * g, s.dusk[1] + (s.night[1] - s.dusk[1]) * g); }
  return out;
}
export function makeLightState() {
  return { sun: new Color(), sky: new Color(), gnd: new Color(), sunCol: new Color(), veil: new Color(), dir: new Vector3(), sunPos: new Vector2(), si: 1, hi: 1, env: 1, sa: 0.5 };
}
