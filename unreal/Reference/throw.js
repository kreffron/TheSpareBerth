// The throw. Everything about one frame of it, from how long it's been going. No dependencies, so it can be copied
shape() {
if (this.ico) return this.ico;
const p = (1 + Math.sqrt(5)) / 2, V = [], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
for (const a of [-1, 1]) for (const b of [-p, p]) V.push([0, a, b], [a, b, 0], [b, 0, a]);
const near = (a, b) => Math.abs(Math.hypot(...sub(a, b)) - 2) < 0.01, F = [], R = Math.hypot(1, p);
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if (near(V[i], V[j]) && near(V[j], V[k]) && near(V[i], V[k])) {
const c = [0, 1, 2].map(q => (V[i][q] + V[j][q] + V[k][q]) / 3 / R), n = unit(c), up = unit(sub(V[i].map(v => v / R), c));
F.push({ v: [i, j, k].map(q => V[q].map(v => v / R)), c, n, up, right: cross(up, n) }); }
// opposite faces add up to 21, the way they do on a real one
const big = [20, 2, 18, 4, 16, 6, 14, 8, 12, 10]; let at = 0;
for (const f of F) if (!f.num) { f.num = big[at++]; F.find(g => dot(g.n, f.n) < -0.99).num = 21 - f.num; }
return this.ico = F;
}
// one die: which number ends up on top, where it is, how big, and how far it still has to roll (in radians)
die(num, x, y, r, left, spin) {
const F = this.shape(), top = F.find(f => f.num === num), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], L = [-0.42, 0.56, 0.71];
const cy = Math.cos(left), sy = Math.sin(left), cz = Math.cos(spin), sz = Math.sin(spin);
const turn = a => { const u = dot(a, top.right), v = dot(a, top.up), w = dot(a, top.n), q = u * cz - v * sz, s = u * sz + v * cz; return [q * cy + w * sy, s, -q * sy + w * cy]; };
const n1 = v => v.toFixed(1), out = [];
for (const f of F) { const n = turn(f.n); if (n[2] <= 0.02) continue;
const a = turn(f.right), b = turn(f.up), c = turn(f.c), k = Math.max(0, Math.min(1, 0.28 + 0.78 * dot(n, L))), mix = (p, q) => Math.round(p + (q - p) * k);
out.push({ p: f.v.map(v => { const s = turn(v); return n1(x + s[0] * r) + ',' + n1(y - s[1] * r); }).join(' '), fill: 'rgb(' + mix(120, 250) + ',' + mix(112, 243) + ',' + mix(94, 226) + ')',
t: String(f.num) + (f.num === 6 || f.num === 9 ? '.' : ''), m: 'matrix(' + [a[0], -a[1], -b[0], b[1]].map(v => (v * r / 100).toFixed(4)).join(' ') + ' ' + n1(x + c[0] * r) + ' ' + n1(y - c[1] * r) + ')', o: n[2] > 0.3 ? 1 : 0 }); }
while (out.length < 10) out.push({ p: '0,0', fill: 'none', t: '', m: 'matrix(1 0 0 1 0 0)', o: 0 });
return out.slice(0, 10);
}
// o: {dice:[11] or [11,4], keep:11, add:6, dc:14, skill:'Stealth'}; t: seconds since it was thrown, or under 0 while it waits; w: a clock for the waiting
frame(o, t, w) {
const two = o.dice.length > 1, ROLL = 0.95, L0 = two ? 1.13 : ROLL, PICK = L0 + 0.3, IN = two ? PICK + 0.25 : L0, ADD = IN + 0.3, SUM = ADD + 0.28, MARK = SUM + 0.3, END = MARK + 0.16;
const c01 = v => Math.max(0, Math.min(1, v)), total = o.keep + o.add, ok = total >= o.dc, out = { end: END, done: t >= MARK, ok, total };
const kept = o.dice.indexOf(o.keep);
const one = i => { if (i >= o.dice.length) return { f: this.die(20, 0, 0, 0, 0, 0), o: 0, x: 999 };
const s = t - i * 0.18, u = c01(s / ROLL), e = 1 - Math.pow(1 - u, 3), x0 = two ? 308 + i * 78 : 352, x1 = two ? 97 + i * 76 : 135, r0 = two ? 42 : 58, go = two && i === kept ? c01((t - PICK) / 0.25) : 0, g = go * go * (3 - 2 * go);
const x = x0 + (x1 - x0) * e + (135 - x1) * g, hop = u < 1 ? Math.abs(Math.sin(Math.PI * u * 3)) * (1 - u) * 30 : 0, r = (r0 + (58 - r0) * g) * (1 + hop / 160), rock = t < 0 ? Math.sin(w * 1.6 + i) * 0.16 : 0;
return { f: this.die(o.dice[i], x, 135 - hop, r, (x0 - x1) * (1 - e) / r0 * 1.35 + rock, (1 - e) * 0.9), x, o: two && i !== kept ? 1 - c01((t - PICK) / 0.2) : t >= SUM ? 0 : 1 }; };
const A = one(0), B = one(1), lead = Math.min(A.x, B.o || two ? Math.min(A.x, B.x) : A.x);
A.f.forEach((f, i) => { out['a' + i] = f; }); B.f.forEach((f, i) => { out['b' + i] = f; });
const ad = c01((t - ADD) / 0.28), ea = ad * ad, pop = c01((t - SUM) / 0.16), hit = c01((t - MARK) / 0.16), size = t >= MARK ? 1.3 - 0.3 * (1 - Math.pow(1 - hit, 3)) : 1, tilt = t >= MARK ? (ok ? -11 : 9) : 0;
out.da = A.o; out.db = B.o; out.ink = t >= MARK ? (ok ? '#8ff0e2' : '#ff8a6e') : '#ece3cf';
out.tilt = 'translate(135 135) rotate(' + tilt + ') scale(' + size.toFixed(3) + ') translate(-135 -135)';
out.wave = t < 0 ? -100 : -Math.round(100 * c01((lead - 262) / 116)); out.waveo = t < 0 ? 0 : 1;
out.foot = t >= MARK ? (ok ? 'DELIVERED' : 'RETURN TO SENDER') : 'NEEDS ' + o.dc; out.footsize = t >= MARK && !ok ? 19 : 23;
out.plus = (o.add < 0 ? '−' : '+') + Math.abs(o.add); out.plusat = 'translate(' + (318 - 183 * ea).toFixed(1) + ' ' + (232 - 97 * ea).toFixed(1) + ') scale(' + (1 - 0.35 * ea).toFixed(3) + ')'; out.pluso = t >= IN && t < SUM ? 1 : 0;
out.sumo = t >= SUM ? 1 : 0; out.sum = String(total); out.sumat = 'translate(135 135) scale(' + (1.3 - 0.3 * pop).toFixed(3) + ')';
return out;
}
