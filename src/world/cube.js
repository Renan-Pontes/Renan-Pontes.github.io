/* N's puzzle: a Void Cube. A 3x3x3 sliding puzzle with no centre pieces, so it
   reads as the first step of a Menger sponge: yellow outside, the black mechanism
   showing through the hole in the middle of every face. It scrambles and solves
   itself; drag to turn it, click to slide a layer. Seven slides (a prime) solve it
   and reveal the little cube with the keyhole from N's concept art. */
import {
  Group, Mesh, MeshStandardMaterial, BufferGeometry, Vector3, Quaternion, Matrix4,
  CanvasTexture, BoxGeometry, SRGBColorSpace
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const AXES = ['x', 'y', 'z'];
const ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = (x) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

/* Re-order a box's six face groups into two: outside faces (yellow) then inside faces (black). */
function twoTone(src, outside) {
  const g = src.clone();
  if (!g.index) { const n = g.attributes.position.count, seq = new Array(n); for (let i = 0; i < n; i++) seq[i] = i; g.setIndex(seq); }
  const idx = g.index.array, yellow = [], black = [];
  g.groups.forEach((gr, face) => {
    const slice = Array.prototype.slice.call(idx, gr.start, gr.start + gr.count);
    (outside[face] ? yellow : black).push(...slice);
  });
  g.setIndex(yellow.concat(black));
  g.clearGroups();
  g.addGroup(0, yellow.length, 0);
  g.addGroup(yellow.length, black.length, 1);
  return g;
}

function keyholeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 128, 128); g.addColorStop(0, '#fff1b8'); g.addColorStop(0.5, '#e7b53a'); g.addColorStop(1, '#a8761c');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  x.strokeStyle = 'rgba(90,60,10,.55)'; x.lineWidth = 6; x.strokeRect(5, 5, 118, 118);
  x.fillStyle = '#16120a';
  x.beginPath(); x.arc(64, 52, 16, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.moveTo(56, 58); x.lineTo(72, 58); x.lineTo(78, 98); x.lineTo(50, 98); x.closePath(); x.fill();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

export function createVoidCube({ segments = 3 } = {}) {
  const root = new Group();          // positioned/scaled by the scene
  const spin = new Group();          // user rotation + idle drift
  const body = new Group();          // the 20 pieces
  const pivot = new Group();         // temporary parent while a layer slides
  root.add(spin); spin.add(body); body.add(pivot);

  const yellow = new MeshStandardMaterial({ color: '#f2b60c', roughness: 0.34, metalness: 0.05 });
  const black = new MeshStandardMaterial({ color: '#141619', roughness: 0.6, metalness: 0.1 });
  const base = new RoundedBoxGeometry(0.94, 0.94, 0.94, segments, 0.11);

  const pieces = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    if ((x === 0) + (y === 0) + (z === 0) > 1) continue;   // no centres, no core
    const outside = [x === 1, x === -1, y === 1, y === -1, z === 1, z === -1];
    const m = new Mesh(twoTone(base, outside), [yellow, black]);
    m.position.set(x, y, z);
    body.add(m); pieces.push(m);
  }
  base.dispose();

  // the hidden key: a small gold cube with a keyhole, sitting where the core would be
  const keyMat = new MeshStandardMaterial({ map: keyholeTexture(), roughness: 0.32, metalness: 0.6, emissive: '#ffcf55', emissiveIntensity: 0 });
  const key = new Mesh(new BoxGeometry(0.82, 0.82, 0.82), keyMat);
  key.scale.setScalar(0.001); key.visible = false;
  body.add(key);

  spin.quaternion.setFromAxisAngle(new Vector3(1, 0, 0), 0.52).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -0.72));

  const queue = [];       // moves waiting: {axis, layer, dir, dur, user}
  const history = [];     // moves done since solved
  let cur = null;         // move in progress
  let userMoves = 0, solved = false, keyAnim = 0, auto = 0, autoPhase = 'rest', autoWait = 1.6, pausedUntil = 0;
  const listeners = {};

  function push(m) { queue.push(m); }
  function randomMove(dur, user) {
    const last = history[history.length - 1];
    let axis, layer;
    do { axis = AXES[(Math.random() * 3) | 0]; layer = ((Math.random() * 3) | 0) - 1; } while (last && last.axis === axis && last.layer === layer);
    return { axis, layer, dir: Math.random() < 0.5 ? 1 : -1, dur, user };
  }

  function start(m) {
    cur = Object.assign({ t: 0 }, m);
    pivot.rotation.set(0, 0, 0); pivot.updateMatrixWorld();
    cur.sel = pieces.filter(p => Math.round(p.position[m.axis]) === m.layer);
    cur.sel.forEach(p => pivot.attach(p));
  }
  const _m = new Matrix4();
  function finish() {
    cur.sel.forEach(p => {
      body.attach(p);
      p.position.set(Math.round(p.position.x), Math.round(p.position.y), Math.round(p.position.z));
      // snap the rotation to the nearest right angle so errors never pile up
      _m.makeRotationFromQuaternion(p.quaternion);
      const e = _m.elements; for (let i = 0; i < 16; i++) e[i] = Math.round(e[i]);
      p.quaternion.setFromRotationMatrix(_m);
    });
    pivot.rotation.set(0, 0, 0);
    if (cur.undo) history.pop(); else history.push({ axis: cur.axis, layer: cur.layer, dir: cur.dir });
    const was = cur; cur = null;
    if (was.last) emit('solved');
    if (was.thenSolve) solveAll(was.thenSolve[0], was.thenSolve[1]);
  }

  function solveAll(dur, reveal) {
    if (cur && !cur.undo) { cur.thenSolve = [dur, reveal]; queue.length = 0; return; }
    queue.length = 0;
    for (let i = history.length - 1; i >= 0; i--) {
      const h = history[i];
      queue.push({ axis: h.axis, layer: h.layer, dir: -h.dir, dur, undo: true, last: i === 0 && reveal });
    }
    if (reveal && !queue.length && !cur) emit('solved');
  }

  function on(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); }
  function emit(ev) {
    if (ev === 'solved') { solved = true; key.visible = true; keyAnim = 0.0001; }
    (listeners[ev] || []).forEach(f => f());
  }

  /* public: a click slides a layer; the seventh solves it */
  function userTwist() {
    if (solved) { solved = false; keyAnim = -1; }
    pausedUntil = performance.now() + 7000;
    if (autoPhase !== 'rest') { autoPhase = 'rest'; }
    userMoves++;
    const m = randomMove(0.3, true);
    // the auto-scramble may have queued moves; the user's move goes first
    queue.length = 0;
    push(m);
    if (userMoves % 7 === 0) setTimeout(() => solveAll(0.16, true), 380);
    return userMoves;
  }

  /* idle choreography: scramble a few moves, hold, solve, rest */
  function autoplay(dt, now) {
    if (now < pausedUntil || cur || queue.length) return;
    autoWait -= dt;
    if (autoWait > 0) return;
    if (autoPhase === 'rest' && history.length === 0) {
      if (keyAnim > 0) keyAnim = -1;       // tuck the key away before scrambling again
      for (let i = 0; i < 5; i++) push(randomMove(0.42, false));
      autoPhase = 'scrambled'; autoWait = 2.2;
    } else if (autoPhase === 'scrambled' || history.length) {
      solveAll(0.34, false); autoPhase = 'rest'; autoWait = 3.2;
    }
  }

  function update(dt, now, motion) {
    if (motion) autoplay(dt, now);
    if (!cur && queue.length) start(queue.shift());
    if (cur) {
      cur.t += dt / cur.dur;
      const k = Math.min(1, cur.t);
      pivot.rotation[cur.axis] = cur.dir * (Math.PI / 2) * (cur.user ? back(k) : ease(k));
      if (k >= 1) finish();
    }
    // the key grows in with a bounce, glows, and hides again when scrambling resumes
    if (keyAnim > 0) {
      keyAnim = Math.min(1, keyAnim + dt * 1.6);
      key.scale.setScalar(Math.max(0.001, back(keyAnim)));
      keyMat.emissiveIntensity = 0.35 + 0.25 * Math.sin(now * 0.004);
      key.rotation.y += dt * 0.8;
    } else if (keyAnim < 0) {
      const s = key.scale.x - dt * 3;
      key.scale.setScalar(Math.max(0.001, s));
      if (s <= 0.002) { keyAnim = 0; key.visible = false; }
    }
  }

  return { root, spin, update, userTwist, solve: () => solveAll(0.2, true), on, get moving() { return !!cur || queue.length > 0; }, get state() { return { history: history.length, queue: queue.length, cur: !!cur, phase: autoPhase, userMoves, solved }; } };
}
