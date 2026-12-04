// Isometric Void Cube (yellow pieces, black hollow centres) as SVG paths.
// node src/tools/void-cube-icon.js -> writes favicon.svg and prints the <symbol> for index.html
const fs = require('fs');
const C = [32, 32], s = 27, c30 = Math.cos(Math.PI / 6) * s, s30 = 0.5 * s;
const T = [C[0], C[1] - s];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const r = [c30, s30], l = [-c30, s30], dn = [0, s], ur = [c30, -s30];
const faces = [
  { O: T, u: r, v: l, fill: '#ffd94f' },              // top
  { O: add(T, l), u: r, v: dn, fill: '#f2b81a' },     // left
  { O: C, u: ur, v: dn, fill: '#d6960b' }             // right
];
const f = (n) => +n.toFixed(2);
const poly = (pts) => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
let out = '';
for (const F of faces) {
  const corner = (i, j) => add(add(F.O, F.u, i / 3), F.v, j / 3);
  out += `<path fill="#15171a" d="${poly([corner(0, 0), corner(3, 0), corner(3, 3), corner(0, 3)])}"/>`;
  let tiles = '';
  const g = 0.09;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) continue;  // the hollow centre
    tiles += poly([corner(i + g, j + g), corner(i + 1 - g, j + g), corner(i + 1 - g, j + 1 - g), corner(i + g, j + 1 - g)]);
  }
  out += `<path fill="${F.fill}" d="${tiles}"/>`;
}
const symbol = `<symbol id="vcube" viewBox="0 0 64 64">${out}</symbol>`;
fs.writeFileSync('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${out}</svg>\n`);
console.log(symbol);
