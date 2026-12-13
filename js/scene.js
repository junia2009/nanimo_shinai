// なにもしない ― 描画：景色といきもの

const cv = document.getElementById('cv'), g = cv.getContext('2d');
let W = 0, H = 0, S = 1, DPR = 1;

// ---- 小さな道具 ----
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; };
const rgba = (c, a) => { const [r, gg, b] = hex(c); return `rgba(${r},${gg},${b},${a})`; };
const ramp = (keys, v) => {
  if (v <= keys[0][0]) return mix(keys[0][1], keys[0][1], 0);
  for (let i = 1; i < keys.length; i++) if (v <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], (v - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  return mix(keys.at(-1)[1], keys.at(-1)[1], 0);
};
const r4 = c => ramp([[0, c[0]], [100, c[1]], [160, c[2]], [230, c[3]]], ph); // 午後・夕方・宵・夜
const pc = k => r4(P[k]);
function circ(x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
function ell(x, y, rx, ry, c, rot = 0) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); }
function line(x1, y1, x2, y2) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }

// ---- 景色の部品 ----
let stars = [], milky = [], clouds = [], grass = [], uroko = [], shimmer = [];
let fluff = [], flies = [], crows = [], geese = [], gulls = [], shoot = [], fall = [], puffs = [], bursts = [], tonbo = [];
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight; S = Math.min(W * 1.4, H) / 900;
  cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0);
  stars = Array.from({length: Math.round(W * H / 3500)}, () => ({x: Math.random() * W, y: Math.random() * H * .7, r: rnd(.4, 1.5), k: Math.random(), tw: rnd(1, 4)}));
  milky = Array.from({length: Math.round(W * 1.2)}, () => { const u = Math.random(), d = (Math.random() + Math.random() + Math.random() - 1.5) * H * .09;
    return {x: u * W + d * .4, y: H * (.08 + u * .42) + d, r: rnd(.3, 1.1), a: rnd(.2, .8)}; });
  uroko = Array.from({length: 120}, () => { const a = Math.random(); return {x: rnd(.25, 1.05) - a * .2, y: .08 + a * .22 + rnd(-.03, .03), rx: rnd(9, 20) * (1 - a * .4), ry: rnd(4, 7) * (1 - a * .3), rot: rnd(-.25, .1)}; });
  shimmer = Array.from({length: 60}, () => ({x: Math.random(), y: Math.random() ** 1.6, w: rnd(6, 22), v: rnd(-6, 6), a: rnd(.15, .45)}));
  grass = Array.from({length: Math.round(W / 6)}, () => ({x: Math.random() * W, h: rnd(8, 22), p: Math.random() * 6, d: Math.random()}));
}
const makeClouds = n => { clouds = Array.from({length: n}, () => ({x: rnd(-.2, 1.1), y: rnd(.06, .4), s: rnd(.7, 1.4), v: rnd(.004, .009)})); };
const hill = x => H * (.70 + .25 * (x / W - .62) ** 2);

// ---- いきもの ----
const cat = {st: 'away', x: 0, v: 0, stir: 0}, bird = {st: 'away', t: 0, stir: 0}, bfly = {st: 'away', t: 0, x: 0, y: 0, a: 0, stir: 0};
const crab = {st: 'away', x: 0, stir: 0}, frog = {st: 'away', hop: 0, next: 0}, snail = {stir: 0}, rabbit = {st: 'away', x: 0, t: 0, stir: 0}, tanu = {peek: 1, stir: 0};
let flyGlow = 0, tonboStir = 0, puffAt = 0, seaGlow = 0, furinStir = 0, akariGlow = 0;
function resetScene() {
  nextMoonCheck = nextStarCheck = 0;
  showerCount = 0;
  breeze.reset();
  // 画面が描き直される前に次の場所へ移っても、前の庭の石などを参照しない。
  cat.stir = bird.stir = frog.hop = crab.stir = 0;
  dog.gesture = null; dog.stir = 0; dog.face = -1;
  dog.x = null; dog.task = null; dog.mode = "home"; dog.cool = {}; dog.sitUntil = 0;
  cat.st = bird.st = bfly.st = crab.st = frog.st = rabbit.st = 'away'; tanu.peek = 1; akariGlow = 0; flyGlow = 0; seaGlow = 0;
  fluff = []; crows = []; geese = []; gulls = []; shoot = []; fall = []; puffs = []; bursts = []; tonbo = []; flies = [];
  resetMore();
}
function stirScene() { // さわったとき：みんな、ちょっとだけ反応する
  if (cat.st === 'sleep') { cat.stir = 2.2; purr(); }
  stirDog();
  if (bird.st === 'perch') { bird.stir = 1; sfx.chirp(); }
  if (bfly.st === 'come') bfly.stir = 1.5;
  if (crab.st === 'here') crab.stir = 1.6;
  if (frog.st === 'here') { frog.hop = 1; sfx.frog(); }
  if (rabbit.st === 'sit') rabbit.stir = 2;
  snail.stir = 2.5; tanu.stir = 2.5; tonboStir = 1.2; furinStir = 1.5;
  if (amb('furin')) sfx.furin();
  for (const f of fluff) { f.vx += rnd(20, 60) * S; f.vy -= rnd(10, 30) * S; }
  for (const f of fall) f.vx += rnd(15, 45) * S;
  stirMore();
}

// ---- 場所ごとの配置 ----
let L = {};
function layout() {
  const narrow = W < 600;
  if (place === 'engawa') {
    const x0 = W * (narrow ? .34 : .44), fy = H * .76, gy = H * .66, ey = H * (narrow ? .13 : .16), k = .62;
    const tx = W * (narrow ? .14 : .2), ty = gy + 34 * S, px = x0 + 80 * S, gl = gy + 34 * S;
    L = {x0, fy, gy, ey, k, tx, ty, px, py: fy, ground: x => x >= x0 - 12 * S ? fy : gl, field: () => gl, ffMax: x0,
      perch: [tx - 104 * S * k, ty - 180 * S * k], bfly: [W * (narrow ? .2 : .28), gy - 6 * S], tonbo: [tx + 70 * S, gy - 70 * S],
      focus: [px - 130 * S, fy + 46 * S], sun: [.3, .1, H * .62], moon: [.04, .2, H * .6], cat: px + 52 * S, stone: [x0 - 40 * S, fy + 16 * S]};
  } else if (place === 'mori') {
    const gr = x => H * (.79 + .012 * Math.sin(x / W * 4 + 1)), px = W * (narrow ? .54 : .58), tr = W * (narrow ? .9 : .85), by = H * .37;
    L = {px, py: gr(px) - 24 * S, ground: gr, field: gr, ffMax: W, trunk: tr, back: H * .7, branchY: by,
      perch: [tr - 158 * S, by - 11 * S], owl: [tr - 60 * S, by - 7 * S], bfly: [W * .3, H * .66], tonbo: [W * .3, H * .5],
      focus: [px - 40 * S, gr(px) + 30 * S], sun: [.3, .16, H * .5], moon: [.1, .42, H * .48], cat: px + 54 * S,
      tx: W * .45, ty: H * .62, k: 2};
  } else if (place === 'umibe') {
    const hz = H * .58, gr = x => H * (.80 + .1 * (x / W - .62) ** 2), px = W * (narrow ? .58 : .62);
    L = {hz, px, py: gr(px), ground: gr, field: gr, ffMax: 0, shore: x => H * .705 + Math.sin(x / W * 5 + 1) * 5 * S,
      perch: [W * (narrow ? .86 : .8), H * .612], bfly: [px - 120 * S, gr(px) - 50 * S], tonbo: [px - 150 * S, H * .55],
      focus: [px - 90 * S, gr(px) + 50 * S], sun: [.3, .22, hz + 50 * S], moon: [.92, .74, hz], cat: px + 50 * S};
  } else {
    const tx = W * (narrow ? .64 : .66), ty = hill(tx) + 4 * S, px = tx - 46 * S;
    L = {tx, ty, k: 1, px, py: hill(px), ground: hill, field: hill, ffMax: W, perch: [tx - 104 * S, ty - 180 * S],
      bfly: [px - 120 * S, hill(px - 120 * S) - 46 * S], tonbo: [tx, ty], focus: [tx - 80 * S, hill(tx) + 40 * S],
      sun: [.3, .12, hill(W * .12) + 60 * S], moon: [.95, .8, hill(W) - 20 * S], cat: px + 46 * S};
  }
}
const treeKind = () => place === 'engawa' ? {haru: 'ume', natsu: 'leaf', aki: 'kaki', fuyu: 'bare'}[season] : P.tree;

// ---- 木 ----
function bareTree(x, y, len, a, d, w) { // 冬の、葉のない枝
  const bend = Math.sin(a*13+d*4)*.105;
  const x2 = x + Math.cos(a+bend) * len, y2 = y + Math.sin(a+bend) * len;
  g.lineWidth = w; line(x, y, x2, y2);
  if (d > 0) { bareTree(x2, y2, len * .74, a - .42 - d * .02, d - 1, w * .68); bareTree(x2, y2, len * .7, a + .38 + d * .03, d - 1, w * .68); }
}
function drawTree(tx, ty, k, kind, night) {
  const s = S * k;
  // 幹の根元を固定し、小鳥の止まり木も同じ角度で揺らす。
  const lean = breeze.at(tx, .34) * (kind === 'bare' ? .012 : .018);
  const sway = 180 * s * lean;
  g.save();
  g.transform(1, 0, -lean, 1, ty * lean, 0);
  const bark = ramp([[0, '#6b4a33'], [160, '#3a2a2a'], [230, '#120f17']], ph);
  g.fillStyle = bark; g.beginPath(); g.moveTo(tx - 16 * s, ty); g.quadraticCurveTo(tx - 6 * s, ty - 90 * s, tx - 10 * s, ty - 190 * s);
  g.lineTo(tx + 12 * s, ty - 190 * s); g.quadraticCurveTo(tx + 8 * s, ty - 90 * s, tx + 20 * s, ty); g.fill();
  landscape.bark(tx,ty,s);
  g.lineWidth = 9 * s; g.strokeStyle = bark; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx, ty - 140 * s); g.quadraticCurveTo(tx - 60 * s, ty - 160 * s, tx - 110 * s, ty - 175 * s); g.stroke();
  if (kind === 'bare') {
    const snowC = ramp([[0, '#ffffff'], [100, '#f6e4e2'], [160, '#a2a6c8'], [230, '#5a6288']], ph);
    g.strokeStyle = bark; bareTree(tx + 1 * s, ty - 186 * s, 72 * s, -Math.PI / 2 - .1, 6, 9 * s);
    bareTree(tx + 4 * s, ty - 120 * s, 50 * s, -.5, 5, 6 * s); bareTree(tx - 4 * s, ty - 165 * s, 46 * s, -2.4, 4, 5 * s);
    g.strokeStyle = snowC; g.save(); g.translate(0, -2.5 * s); g.globalAlpha = .9; bareTree(tx + 1 * s, ty - 186 * s, 72 * s, -Math.PI / 2 - .1, 3, 3.5 * s);
    g.lineWidth = 4 * s; g.beginPath(); g.moveTo(tx - 20 * s, ty - 150 * s); g.quadraticCurveTo(tx - 60 * s, ty - 162 * s, tx - 108 * s, ty - 176 * s); g.stroke();
    g.restore(); g.globalAlpha = 1; g.restore(); return sway;
  }
  const lf = kind === 'ume' ? UME.leaf : kind === 'kaki' ? ['#8a9a40', '#8a7a3a', '#3a3a2e', '#121418'] : P.leaf;
  const lf2 = kind === 'ume' ? UME.leaf2 : kind === 'kaki' ? ['#b4b04a', '#a89040', '#4a4634', '#1a1a1c'] : P.leaf2;
  const leaf = r4(lf), leaf2 = r4(lf2);
  landscape.crown(tx, ty, s, leaf, leaf2, night);
  if (kind === 'kaki') for (const [x, y] of KAKI) { circ(tx + x * s, ty + y * s, 7 * s, mix('#f0862a', '#2a1a20', night * .7)); circ(tx + x * s - 2 * s, ty + y * s - 2 * s, 2 * s, rgba('#ffd090', .6 * (1 - night))); }
  if (place === 'oka' && season === 'haru' && has('yozakura')) { const glow = ss(350, 380, ph); // 夜桜：月あかりで白く
    if (glow > 0) { g.globalAlpha = glow * .35; for (const [bx, by, r] of BLOBS) circ(tx + bx * s - r * .22 * s, ty + by * s - r * .25 * s, r * .62 * s, '#f4eaf4'); g.globalAlpha = 1; } }
  g.restore(); return sway;
}

// ---- 人（となりに座っている、だれか） ----
function drawPerson(px, py, sleep) {
  // 小さなしぐさ：いきをして、まばたきして、ときどき空を見あげたり、ねこを見たり
  const awake = 1 - sleep, br = Math.sin(now * (sleep > .5 ? .7 : 1.1)) * (sleep > .5 ? 1.2 : .8) * S;
  const pet = petPose(), affection = pet?.look || 0;
  const ku = (now + 7) % 23, lookUp = ss(0, 1.2, ku) * (1 - ss(3.5, 4.7, ku)) * awake * (1-affection);
  const kc = (now + 15) % 31, catLook = cat.st === 'sleep' && !affection ? ss(0, 1, kc) * (1 - ss(4.5, 5.5, kc)) * awake : 0;
  const nod = sleep * .35 + Math.sin(now * .8) * .03 * sleep + catLook * .14 - lookUp * .05 - affection*.29;
  const skin = ramp([[0, '#f2c9a5'], [160, '#9a7a78'], [230, '#3c3346']], ph), shirt = ramp([[0, season === 'fuyu' ? '#5a7fb0' : '#e8875a'], [160, '#6a5060'], [230, '#2e2235']], ph);
  ell(px + 14 * S, py - 6 * S, 22 * S, 6 * S, 'rgba(0,0,0,.12)');
  ell(px + 14 * S, py - 8 * S, 20 * S, 7 * S, ramp([[0, '#3d4a6b'], [230, '#151829']], ph));
  ell(px, py - 30 * S - br * .3, 13 * S * (season === 'fuyu' ? 1.15 : 1), 22 * S + br * .5, shirt, -.12);
  g.save(); g.translate(px,py-30*S-br*.3); g.rotate(-.12);
  daylight.rim(season === 'fuyu' ? 14.8 : 12.8,0,21.5); g.restore();
  if (season === 'fuyu') ell(px - 2 * S, py - 50 * S - br * .6, 10 * S, 4.5 * S, ramp([[0, '#c8453a'], [160, '#7a3a40'], [230, '#2a1a24']], ph), -.1); // マフラー
  g.save(); g.translate(px - 2 * S, py - 52 * S - br * .6 - lookUp * 1.5 * S); g.rotate(nod);
  circ(0, -12 * S, 12 * S, skin); g.fillStyle = ramp([[0, '#3a2b27'], [230, '#0e0b12']], ph);
  g.beginPath(); g.arc(0, -14 * S, 12.5 * S, Math.PI * .95, Math.PI * 2.1); g.fill();
  if (season === 'natsu' && place !== 'engawa') { const straw = ramp([[0, '#ead08a'], [160, '#8a7a6a'], [230, '#2e2a34']], ph); // むぎわらぼうし
    g.fillStyle = straw; g.beginPath(); g.arc(0, -14 * S, 12.6 * S, Math.PI, 0); g.fill(); ell(0, -13 * S, 20 * S, 4 * S, straw);
    g.fillStyle = ramp([[0, '#c8453a'], [230, '#2a1a24']], ph); g.fillRect(-12.4 * S, -19 * S, 24.8 * S, 3 * S); }
  if (season === 'fuyu' && place !== 'engawa') { g.fillStyle = ramp([[0, '#e8e2d6'], [160, '#8e8aa0'], [230, '#3a3a50']], ph); // ニット帽
    g.beginPath(); g.arc(0, -12.5 * S, 13.3 * S, Math.PI, 0); g.fill(); circ(0, -27 * S, 3.8 * S, g.fillStyle); }
  daylight.rim(12.6,-14,12.6);
  const eye = ramp([[0, '#3a2b27'], [230, '#0e0b12']], ph), ex = (catLook * 2.2 - affection*2.8) * S, ey = (-7.5 + affection*1.6) * S - lookUp * 2 * S; // め
  if (sleep > .5 || (now % 4.3) < .14 || (pet?.reach > .95 && pet.stroke > .64)) { g.strokeStyle = eye; g.lineWidth = 1.1 * S; g.beginPath(); g.arc(-4.5 * S + ex, ey, 1.6 * S, .3, Math.PI - .3); g.stroke(); g.beginPath(); g.arc(3.5 * S + ex, ey, 1.6 * S, .3, Math.PI - .3); g.stroke(); }
  else { circ(-4.5 * S + ex, ey, 1.2 * S, eye); circ(3.5 * S + ex, ey, 1.2 * S, eye); }
  if (pet?.reach > 0) {
    g.globalAlpha *= pet.reach;
    g.strokeStyle = eye; g.lineWidth = S;
    g.beginPath(); g.arc(ex,-3.7*S,1.45*S,.45,Math.PI-.45); g.stroke();
  }
  g.restore();
  if (!affection && season === 'fuyu' && awake > .5 && place !== 'engawa' && (now + 3) % 17 < 2.6) { // さむいので、手をこすりあわせる
    const rub = Math.sin(now * 14) * 2.2 * S; circ(px - 8 * S + rub, py - 38 * S, 3.4 * S, skin); circ(px - 4 * S - rub, py - 37 * S, 3.4 * S, skin); }
  if (sleep > .5) { g.fillStyle = '#fff'; g.font = `${14 * S}px "Klee One",sans-serif`;
    for (let i = 0; i < 3; i++) { const k = (now * .4 + i / 3) % 1; g.globalAlpha = Math.sin(k * Math.PI) * sleep * .7;
      g.fillText('z', px + 10 * S + k * 24 * S, py - 72 * S - k * 40 * S); } g.globalAlpha = 1; }
}

// 肩から犬の頭まで。肩と手首の間に肘を置き、撫でる手を耳の後ろに沿わせる。
function drawPetting(hx, hy, {reach, stroke}) {
  const ax = L.px - 8*S, ay = L.py - 39*S;
  const x = lerp(ax + 2*S, hx + (stroke*4 - 2)*S, reach);
  const y = lerp(ay + 18*S, hy - (9 - stroke*1.1)*S, reach);
  const elbowX = (ax+x)/2 - 4*S, elbowY = (ay+y)/2 + (7 - 11*reach)*S;
  const shirt = ramp([[0, season === 'fuyu' ? '#5a7fb0' : '#e8875a'], [160, '#6a5060'], [230, '#2e2235']], ph);
  const skin = ramp([[0, '#f2c9a5'], [160, '#9a7a78'], [230, '#3c3346']], ph);
  g.save();
  g.globalAlpha *= ss(0,.17,reach);
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(ax,ay); g.quadraticCurveTo(elbowX,elbowY,x,y);
  g.lineWidth = 9*S; g.strokeStyle = 'rgba(35,17,27,.16)'; g.stroke();
  g.lineWidth = 7*S; g.strokeStyle = shirt; g.stroke();
  ell(x,y,5*S,3*S,skin, -.3 + stroke*.17);
  g.restore();
}

// ---- ねこ ----
const r3 = c => ramp([[0, c[0]], [160, c[1]], [230, c[2]]], ph), r2 = c => ramp([[0, c[0]], [230, c[1]]], ph);
function catMarks(C, x, y, rx, ry) { // 三毛のぶち・さばとらのしま
  if (!C.patch && !C.stripe) return;
  g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.clip();
  if (C.patch) { circ(x + rx * .35, y - ry * .3, ry * .9, r2(C.patch)); circ(x - rx * .4, y + ry * .2, ry * .6, r2(C.patch2)); }
  else { g.strokeStyle = r2(C.stripe); g.lineWidth = 2.2 * S; for (let i = -2; i <= 2; i++) line(x + i * rx * .3, y - ry, x + i * rx * .3 + 3 * S, y + ry * .3); }
  g.restore();
}
function drawCat(dt, live) {
  const target = L.cat;
  if (cat.st === 'away' && has('neko') && quiet > evOfT('neko') - 10 && live) { cat.st = 'come'; cat.x = W + 40 * S; cat.v = Math.max(45 * S, (cat.x - target) / 10); }
  if (cat.st === 'come') {
    cat.x -= cat.v * dt;
    if (cat.x <= target) {
      cat.x = target; cat.st = 'sleep';
      if (day.reunion && mode === 'play') cat.stir = 2.2;
    }
  }
  if (cat.st === 'sleep') cat.x = target;
  // ねこのおみやげ：となりの人がねむったら、のびをして、そっと帰っていく
  if (cat.st === 'sleep' && live && day && !day.done && !day.gift && quiet >= 318) {
    cat.st = 'stretch'; cat.t = 0; day.gift = pickGift(day.place, day.season); store();
  }
  if (cat.st === 'stretch' && live) {
    cat.t += dt;
    if (cat.t > 2.6) {
      cat.st = 'leave';
      const pair = seen('koneko') ? 'と子猫' : '';
      sayAction(`${COATS[day.coat]?.name || '猫'}${pair}が、そっと帰っていく。`);
    }
  }
  if (cat.st === 'leave' && live) { cat.x += 50 * S * dt; if (cat.x > W + 60 * S) cat.st = 'gone'; }
  if (day && day.gift && (cat.st === 'stretch' || cat.st === 'leave' || cat.st === 'gone')) { // おいていったもの
    g.globalAlpha = 1 - ss(200, 300, ph) * .55; drawGift(g, day.gift, target - 4 * S, L.ground(target) - 5 * S, 1.7 * S); g.globalAlpha = 1; }
  cat.stir = Math.max(0, cat.stir - dt);
  if (cat.st === 'away' || cat.st === 'gone') return;
  const C = COATS[day && day.coat] || COATS.chatora, cy = L.ground(cat.x), fur = r3(C.fur), dark = ramp([[0, C.dark[0]], [230, C.dark[1]]], ph);
  if (cat.st === 'sleep') {
    const ku = catKuse();
    const lift = Math.sin(Math.min(1, cat.stir / 2.2) * Math.PI) * 7 * S, pose = (day && day.pose) || 'maru', yawn = yawnNow();
    let hx, hy;
    if (pose === 'kobako') { // こうばこずわり
      const br = Math.sin(now * 1.6) * .6 * S;
      ell(cat.x, cy - 11 * S, 17 * S, 11 * S + br, fur); catMarks(C, cat.x, cy - 11 * S, 17 * S, 11 * S + br);
      g.strokeStyle = dark; g.lineWidth = 4 * S; g.beginPath(); g.moveTo(cat.x + 14 * S, cy - 3 * S); g.quadraticCurveTo(cat.x, cy + 2 * S, cat.x - 12 * S, cy - 2 * S - ku.thump * 7 * S); g.stroke();
      hx = cat.x - 13 * S; hy = cy - 21 * S - lift * .6;
    } else if (pose === 'hesoten') { // へそてん：おなかをだして
      ell(cat.x, cy - 8 * S, 21 * S, 9 * S, fur); catMarks(C, cat.x, cy - 8 * S, 21 * S, 9 * S);
      ell(cat.x + 2 * S, cy - 12 * S, 12 * S, 4 * S, ramp([[0, '#fbf3e6'], [230, '#3a3a50']], ph));
      g.strokeStyle = fur; g.lineWidth = 4 * S; const kick = Math.sin(now * .7) * 1.5 * S;
      line(cat.x - 8 * S, cy - 14 * S, cat.x - 12 * S, cy - 24 * S + kick); line(cat.x - 1 * S, cy - 15 * S, cat.x - 2 * S, cy - 25 * S);
      line(cat.x + 10 * S, cy - 13 * S, cat.x + 13 * S, cy - 22 * S - kick); line(cat.x + 16 * S, cy - 11 * S, cat.x + 21 * S, cy - 19 * S);
      g.strokeStyle = dark; line(cat.x + 20 * S, cy - 6 * S, cat.x + 36 * S, cy - 4 * S + Math.sin(now * .5) * 2 * S - ku.thump * 8 * S);
      hx = cat.x - 23 * S; hy = cy - 9 * S - lift * .5;
    } else {
      const long = season === 'natsu' ? 1.35 : 1; // 夏は、ながーくなる
      const brx = 20 * S * long, bry = 10 * S * (season === 'natsu' ? .8 : 1) + Math.sin(now * 1.6) * .8 * S;
      ell(cat.x, cy - 9 * S, brx, bry, fur); catMarks(C, cat.x, cy - 9 * S, brx, bry);
      g.strokeStyle = dark; g.lineWidth = 4 * S; g.beginPath(); g.moveTo(cat.x + 18 * S * long, cy - 6 * S);
      g.quadraticCurveTo(cat.x + 30 * S * long, cy - lift * 1.5 - ku.thump * 16 * S, cat.x + 10 * S * long, cy - 2 * S - ku.thump * 6 * S); g.stroke();
      hx = cat.x - 14 * S * long; hy = cy - 10 * S - lift;
    }
    hy -= ku.groom * 4 * S;
    circ(hx, hy, 8 * S, fur); if (C.patch) { g.save(); g.beginPath(); g.arc(hx, hy, 8 * S, 0, 7); g.clip(); circ(hx + 4 * S, hy - 5 * S, 5 * S, r2(C.patch2)); g.restore(); }
    g.fillStyle = fur; g.beginPath(); g.moveTo(hx - 6 * S, hy - 4 * S); g.lineTo(hx - 4 * S, hy - 12 * S); g.lineTo(hx, hy - 6 * S); g.fill();
    g.beginPath(); g.moveTo(hx + 2 * S, hy - 6 * S); g.lineTo(hx + 6 * S + ku.ear * 3 * S, hy - 12 * S + ku.ear * 3 * S); g.lineTo(hx + 7 * S, hy - 3 * S); g.fill();
    g.strokeStyle = C === COATS.kuro ? '#8a8090' : '#2a2020';
    if (lift > 2 * S && !yawn) circ(hx - 3 * S, hy, 1.6 * S, '#2a2020');
    else { g.lineWidth = 1.2 * S; g.beginPath(); g.arc(hx - 3 * S, hy, 2 * S, .2, Math.PI - .2); g.stroke(); }
    if (amb('negoto') && since('negoto') < 3) {
      g.strokeStyle = dark; g.lineWidth = .8*S;
      for (const j of [-1,1]) line(hx-5*S,hy+3*S,hx-13*S,hy+(3+j*2+Math.sin(now*15))*S);
    }
    if (ku.groom > .1) { const pw = Math.abs(Math.sin(now * 5)) * 5 * S * ku.groom; ell(hx - 3 * S, hy + 8 * S - pw, 3 * S, 4.4 * S, fur); // ぺろぺろ
      if (pw > 3 * S) circ(hx - 3 * S, hy + 4 * S, 1.2 * S, '#e07a80'); }
    if (yawn) { ell(hx - 2 * S, hy + 4 * S, 2.6 * S, 3.4 * S * yawn, '#6a2a30'); ell(hx - 2 * S, hy + 5 * S, 1.4 * S, 1.6 * S * yawn, '#e07a80'); } // ふあぁ
  } else if (cat.st === 'stretch') { // ぐーっと、のび
    const k = Math.sin(Math.min(1, cat.t / 2.6) * Math.PI), x = cat.x;
    g.strokeStyle = fur; g.lineWidth = 4 * S;
    line(x - 12 * S, cy - 6 * S, x - 20 * S - k * 6 * S, cy - 1 * S); line(x + 10 * S, cy - 12 * S, x + 12 * S, cy - 1 * S);
    ell(x, cy - 12 * S - k * 2 * S, 19 * S + k * 3 * S, 7 * S, fur, .25 * k); catMarks(C, x, cy - 12 * S - k * 2 * S, 19 * S, 7 * S);
    const hx = x - 18 * S - k * 3 * S, hy = cy - 12 * S + k * 4 * S; circ(hx, hy, 8 * S, fur);
    g.fillStyle = fur; g.beginPath(); g.moveTo(hx - 7 * S, hy - 4 * S); g.lineTo(hx - 5 * S, hy - 13 * S); g.lineTo(hx, hy - 6 * S); g.lineTo(hx + 5 * S, hy - 13 * S); g.lineTo(hx + 7 * S, hy - 4 * S); g.fill();
    g.strokeStyle = dark; g.beginPath(); g.moveTo(x + 17 * S, cy - 16 * S); g.quadraticCurveTo(x + 26 * S, cy - 34 * S, x + 22 * S, cy - 44 * S); g.stroke();
  } else {
    const step = Math.sin(now * 8) * 3 * S;
    if (cat.st === 'leave') { g.save(); g.translate(cat.x * 2, 0); g.scale(-1, 1); } // 右へ帰っていく
    ell(cat.x, cy - 16 * S, 18 * S, 8 * S, fur); catMarks(C, cat.x, cy - 16 * S, 18 * S, 8 * S);
    g.strokeStyle = fur; g.lineWidth = 4 * S;
    line(cat.x - 10 * S, cy - 12 * S, cat.x - 10 * S + step, cy - 1 * S); line(cat.x + 10 * S, cy - 12 * S, cat.x + 10 * S - step, cy - 1 * S);
    const hx = cat.x - 18 * S; circ(hx, cy - 24 * S, 8 * S, fur);
    g.fillStyle = fur; g.beginPath(); g.moveTo(hx - 7 * S, cy - 28 * S); g.lineTo(hx - 5 * S, cy - 37 * S); g.lineTo(hx, cy - 30 * S); g.lineTo(hx + 5 * S, cy - 37 * S); g.lineTo(hx + 7 * S, cy - 28 * S); g.fill();
    g.strokeStyle = dark; g.beginPath(); g.moveTo(cat.x + 17 * S, cy - 18 * S); g.quadraticCurveTo(cat.x + 30 * S, cy - 26 * S, cat.x + 28 * S, cy - 38 * S); g.stroke();
    if (cat.st === 'leave') g.restore();
  }
}

// ---- 小鳥（はる：うぐいす / ふゆ：ふくらすずめ / うみべ：ウミネコ） ----
function drawBird(dt, live, sway) {
  const id = place === 'umibe' ? 'kamome' : 'kotori';
  const perchX = L.perch[0] + sway, perchY = L.perch[1];
  if (bird.st === 'away' && has(id) && quiet > evOfT(id) - 4 && live) { bird.st = 'come'; bird.t = bird.calls = 0; }
  let bx = perchX, by = perchY, flap = false;
  const from = place === 'umibe' ? W + 30 : -30;
  if (bird.st === 'come') { bird.t += dt / 3.5; const k = ss(0, 1, bird.t); bx = lerp(from, perchX, k); by = lerp(H * .15, perchY, k) - Math.sin(k * Math.PI) * 40 * S; flap = true; if (bird.t >= 1) bird.st = 'perch'; }
  bird.x = bx;
  bird.stir = Math.max(0, bird.stir - dt);
  if (bird.st === 'perch' && bird.stir > 0) { by -= Math.sin(bird.stir * Math.PI) * 18 * S; flap = true; } // ぱたぱたっと驚いて、すぐ戻る
  if (bird.st === 'away') return;
  if (place === 'umibe') { // ウミネコ
    const B = S * 1.1, body = ramp([[0, '#ffffff'], [160, '#9a98b0'], [230, '#3a3c56']], ph), wing = ramp([[0, '#7a8494'], [230, '#1e2236']], ph);
    if (!flap) { g.strokeStyle = '#e0a040'; g.lineWidth = 1.4 * B; line(bx - 2 * B, by - 2 * B, bx - 2 * B, by); line(bx + 3 * B, by - 2 * B, bx + 3 * B, by); }
    ell(bx, by - 9 * B, 12 * B, 6.5 * B, body); circ(bx - 10 * B, by - 15 * B, 5.5 * B, body);
    ell(bx + 4 * B, by - 11 * B, 10 * B, 4 * B, wing, flap ? Math.sin(now * 30) * .8 : -.1);
    g.fillStyle = '#f0c030'; g.beginPath(); g.moveTo(bx - 15 * B, by - 16 * B); g.lineTo(bx - 21 * B, by - 15 * B); g.lineTo(bx - 15 * B, by - 13.5 * B); g.fill();
    circ(bx - 11 * B, by - 16.5 * B, 1 * B, '#111'); return;
  }
  const B = S * P.bird[2], bc = ramp([[0, P.bird[0]], [160, '#3c4664'], [230, '#151829']], ph), hop = bird.st === 'perch' && !flap && Math.sin(now * 1.3) > .96 ? -3 * B : 0;
  ell(bx, by - 7 * B + hop, 8 * B, 6.5 * B, bc); circ(bx - 6 * B, by - 12 * B + hop, 4.6 * B, bc);
  ell(bx + 1 * B, by - 5 * B + hop, 5 * B, 3.5 * B, ramp([[0, P.bird[1]], [230, '#2a2a3a']], ph));
  g.fillStyle = season === 'fuyu' ? '#3a2a22' : '#e8a33a'; g.beginPath(); g.moveTo(bx - 10 * B, by - 13 * B + hop); g.lineTo(bx - 13 * B, by - 12 * B + hop); g.lineTo(bx - 10 * B, by - 11 * B + hop); g.fill();
  if (season === 'fuyu') circ(bx - 6 * B, by - 9.5 * B + hop, 1.5 * B, '#2a2020'); // すずめのほっぺ
  circ(bx - 7 * B, by - 13 * B + hop, 1 * B, '#111');
  if (flap) ell(bx + 2 * B, by - 10 * B, 8 * B, 3 * B, bc, Math.sin(now * 30) * .9);
}

// ---- ちょうちょ ----
function drawButterfly(dt, live) {
  const [fx, fy] = L.bfly;
  if (bfly.st === 'away' && has('chou') && quiet > evOfT('chou') - 3 && quiet < 230 && live) { bfly.st = 'come'; bfly.t = 0; }
  bfly.stir = Math.max(0, bfly.stir - dt);
  if (bfly.st !== 'come') return;
  bfly.t += dt; const up = Math.sin(Math.min(1, bfly.stir / 1.5) * Math.PI) * 40 * S;
  bfly.x = fx + Math.sin(now * .7) * 45 * S + Math.sin(now * 1.9) * 14 * S; bfly.y = fy + Math.sin(now * 1.1) * 24 * S - 10 * S - up;
  bfly.a = Math.min(1, bfly.t / 2) * (1 - ss(200, 230, ph));
  if (bfly.a < .01) return;
  const w = Math.abs(Math.sin(now * 12)) * 7 * S + 1, c = ramp([[0, season === 'haru' ? '#fff6c8' : '#fff3a0'], [150, '#e8b07a'], [220, '#5a5070']], ph);
  g.globalAlpha = bfly.a; ell(bfly.x - w * .7, bfly.y, w, 6 * S, c); ell(bfly.x + w * .7, bfly.y, w, 6 * S, c);
  ell(bfly.x, bfly.y, 1.3 * S, 5 * S, '#4a3a2a'); g.globalAlpha = 1;
}

// ---- 赤とんぼ ----
function drawTonbo(dt, live) {
  const tb = amb('tonbo') && live ? ss(0, 3, since('tonbo')) * (1 - ss(150, 190, ph)) : 0;
  if (tb > 0 && !tonbo.length) tonbo = Array.from({length: 3}, (_, i) => ({bx: -200 + i * 95, by: -110 - i * 25, p: Math.random() * 9}));
  tonboStir = Math.max(0, tonboStir - dt);
  if (tb <= 0) return;
  for (const t of tonbo) {
    const x = L.tonbo[0] + t.bx * S + Math.sin(now * .37 + t.p) * 50 * S + Math.sin(now * 2.3 + t.p * 3) * 12 * S + tonboStir * 60 * S;
    const y = L.tonbo[1] + t.by * S + Math.sin(now * .5 + t.p * 2) * 25 * S - tonboStir * 40 * S;
    if (tb > .45 && inView(x, 8)) shown('tonbo');
    g.globalAlpha = tb; g.strokeStyle = ramp([[0, '#d8432e'], [160, '#7a3a3a'], [230, '#2a1a22']], ph); g.lineWidth = 2.2 * S;
    line(x - 9 * S, y, x + 9 * S, y); circ(x - 10 * S, y, 2.2 * S, g.strokeStyle);
    const wf = .75 + Math.sin(now * 40 + t.p) * .25; g.globalAlpha = tb * .45;
    ell(x - 4 * S, y - 3 * S, 7 * S * wf, 1.8 * S, '#ffffff', -.35); ell(x - 4 * S, y + 3 * S, 7 * S * wf, 1.8 * S, '#ffffff', .35);
    ell(x - 1 * S, y - 3 * S, 6 * S * wf, 1.6 * S, '#ffffff', -.6); ell(x - 1 * S, y + 3 * S, 6 * S * wf, 1.6 * S, '#ffffff', .6); g.globalAlpha = 1;
  }
}

// ---- たぬき（おか・夜）：丘のむこうから、そっとのぞく ----
function drawTanuki(dt, night) {
  const on = amb('tanuki');
  tanu.stir = Math.max(0, tanu.stir - dt);
  const want = on ? (tanu.stir > 0 ? 1 : 0) : 1; // さわると、ひょいっとかくれる
  tanu.peek = lerp(tanu.peek, want, Math.min(1, dt * (want ? 2.5 : .7)));
  if (tanu.peek > .98) return;
  const x = Math.max(40 * S, L.px - 230 * S), base = hill(x) + 4 * S + tanu.peek * 46 * S;
  const fur = ramp([[0, '#8a6a48'], [160, '#5a4a40'], [230, '#3a3038']], ph), dark = ramp([[0, '#3a2a22'], [230, '#141018']], ph), light = ramp([[0, '#e8d8c0'], [230, '#6a6070']], ph);
  ell(x + 14 * S, base - 10 * S, 8 * S, 5 * S, dark, -.5);
  ell(x, base - 14 * S, 15 * S, 14 * S, fur); ell(x - 1 * S, base - 10 * S, 9 * S, 8 * S, light);
  const hx = x - 2 * S, hy = base - 34 * S;
  circ(hx - 9 * S, hy - 9 * S, 4 * S, dark); circ(hx + 9 * S, hy - 9 * S, 4 * S, dark);
  circ(hx, hy, 11 * S, fur); ell(hx, hy + 1 * S, 9 * S, 4 * S, dark); ell(hx, hy + 5 * S, 4 * S, 3.5 * S, light);
  circ(hx - 4 * S, hy + 1 * S, 1.6 * S, `rgba(255,250,230,${.6 + night * .4})`); circ(hx + 4 * S, hy + 1 * S, 1.6 * S, `rgba(255,250,230,${.6 + night * .4})`);
  circ(hx, hy + 4 * S, 1.6 * S, '#1a1214');
}

// ---- うさぎ（おか）：はねてきて、ちょこんと座る ----
function drawRabbit(dt, live) {
  if (rabbit.st === 'away' && amb('usagi') && live) { rabbit.st = 'come'; rabbit.dir = -dirOf('usagi'); rabbit.x = rabbit.dir > 0 ? -20 : W + 20; rabbit.t = 0; }
  if (rabbit.st === 'away') return;
  const off = (hashStr(`${day ? day.seed : 0}usagi`) % 100 / 100 - .5) * 80 * S;
  const target = rabbit.dir > 0 ? Math.max(60 * S, L.px - 175 * S + off) : Math.min(W - 50 * S, L.tx + 110 * S + off);
  let hopY = 0;
  if (rabbit.st === 'come') { rabbit.t += dt; rabbit.x += rabbit.dir * 70 * S * dt; hopY = Math.abs(Math.sin(rabbit.t * 5)) * 14 * S; if ((rabbit.x - target) * rabbit.dir >= 0) { rabbit.x = target; rabbit.st = 'sit'; } }
  g.save(); if (rabbit.dir > 0) { g.translate(rabbit.x * 2, 0); g.scale(-1, 1); } // むいているほうへ
  rabbit.stir = Math.max(0, rabbit.stir - dt);
  const ear = rabbit.stir > 0 ? 1.25 : 1; // さわると、耳がぴんっ
  const x = rabbit.x, y = hill(x) - hopY;
  const fur = season === 'fuyu' ? ramp([[0, '#fbfbfb'], [160, '#a8a8c4'], [230, '#5a6080']], ph) : ramp([[0, '#b8a890'], [160, '#6a6070'], [230, '#2e2a3a']], ph);
  ell(x, y - 8 * S, 11 * S, 8 * S, fur); circ(x + 10 * S, y - 8 * S, 3 * S, fur);
  circ(x - 9 * S, y - 15 * S, 6.5 * S, fur);
  ell(x - 10 * S, y - 26 * S * ear, 2.4 * S, 9 * S * ear, fur, -.15); ell(x - 6 * S, y - 25 * S * ear, 2.4 * S, 9 * S * ear, fur, .15);
  circ(x - 12 * S, y - 16 * S, 1.2 * S, season === 'fuyu' ? '#c83a3a' : '#1a1418');
  g.restore();
}

// ---- カニ（うみべ）：よこあるき ----
function drawCrab(dt, live) {
  if (crab.st === 'away' && amb('kani') && live) { crab.st = 'come'; crab.x = -20; }
  if (crab.st === 'away') return;
  const target = L.px - 150 * S;
  let walk = false;
  if (crab.st === 'come') { crab.x += 40 * S * dt; walk = true; if (crab.x >= target) crab.st = 'here'; }
  crab.stir = Math.max(0, crab.stir - dt);
  let x = crab.x;
  if (crab.st === 'here') { const w = Math.sin(now * .25); crab.x = target + w * 30 * S; x = crab.x - Math.sin(Math.min(1, crab.stir / 1.6) * Math.PI) * 30 * S; walk = Math.abs(Math.cos(now * .25)) > .5 || crab.stir > 0; }
  const y = L.ground(x) + 10 * S, c = ramp([[0, '#d8553a'], [160, '#7a3a40'], [230, '#2a1a24']], ph), st = walk ? Math.sin(now * 20) * 1.5 * S : 0;
  g.strokeStyle = c; g.lineWidth = 1.4 * S;
  for (let i = -1; i <= 1; i++) { line(x - 6 * S, y - 3 * S + i * 2 * S, x - 12 * S, y + i * 3 * S + st * i); line(x + 6 * S, y - 3 * S + i * 2 * S, x + 12 * S, y + i * 3 * S - st * i); }
  ell(x, y - 5 * S, 8 * S, 5 * S, c);
  const lift = Math.sin(Math.PI*crab.stir/1.6)*8*S;
  for (const side of [-1,1]) {
    line(x+side*5*S,y-6*S,x+side*9*S,y-10*S-lift);
    circ(x+side*9*S,y-10*S-lift,3*S,c);
  }
  line(x - 2.5 * S, y - 9 * S, x - 2.5 * S, y - 13 * S); line(x + 2.5 * S, y - 9 * S, x + 2.5 * S, y - 13 * S);
  circ(x - 2.5 * S, y - 13.5 * S, 1.2 * S, '#1a1414'); circ(x + 2.5 * S, y - 13.5 * S, 1.2 * S, '#1a1414');
}

// ---- カエル（えんがわ・なつ）：ふみ石の上で ----
function drawFrog(dt, live) {
  if (frog.st === 'away' && amb('kaeru') && live) { frog.st = 'here'; frog.next = now + 4; }
  if (frog.st === 'away') return;
  if (now > frog.next) { frog.next = now + rnd(5, 10); frog.hop = 1; sfx.frog(); }
  frog.hop = Math.max(0, frog.hop - dt * 1.6);
  const [x, sy] = L.stone, y = sy - 4 * S - Math.sin(frog.hop * Math.PI) * 14 * S;
  const c = ramp([[0, '#6aa848'], [160, '#3a5a40'], [230, '#14221c']], ph), d = ramp([[0, '#4a8034'], [230, '#0e1812']], ph);
  ell(x + 6 * S, y - 2 * S, 5 * S, 3 * S, d); ell(x, y - 6 * S, 9 * S, 6.5 * S, c);
  circ(x - 5 * S, y - 12 * S, 3 * S, c); circ(x + 1 * S, y - 12.5 * S, 3 * S, c);
  circ(x - 5 * S, y - 12.5 * S, 1.4 * S, '#1a1a14'); circ(x + 1 * S, y - 13 * S, 1.4 * S, '#1a1a14');
  ell(x - 2 * S, y - 3 * S, 5 * S, 2.5 * S, ramp([[0, '#e8e8b0'], [230, '#3a3a30']], ph));
}

// ---- かたつむり（えんがわ・なつ）：柱をゆっくりのぼる ----
function drawSnail(dt) {
  if (!amb('katatsumuri')) return;
  snail.stir = Math.max(0, snail.stir - dt);
  const prog = clamp(since('katatsumuri') / 330, 0, 1), x = L.x0 + 20 * S, y = L.fy - 16 * S - prog * 150 * S;
  const ext = snail.stir > 0 ? .3 : 1; // さわると、きゅっと縮む
  const body = ramp([[0, '#c8b894'], [160, '#6a6070'], [230, '#2a2838']], ph), shell = ramp([[0, '#a8743a'], [160, '#5a4038'], [230, '#1e161c']], ph);
  ell(x, y + 6 * S * ext, 3 * S, 10 * S * ext, body);
  if (ext > .5) { g.strokeStyle = body; g.lineWidth = 1.2 * S; line(x - 1 * S, y - 3 * S, x - 4 * S, y - 9 * S); line(x + 1 * S, y - 3 * S, x + 3 * S, y - 9 * S); }
  circ(x - 4 * S, y + 10 * S, 7 * S, shell);
  g.strokeStyle = ramp([[0, '#f0d8a8'], [230, '#3a3040']], ph); g.lineWidth = 1.2 * S; g.beginPath();
  for (let a = 0; a < 10; a += .2) { const r = a * .55 * S; g.lineTo(x - 4 * S + Math.cos(a) * r, y + 10 * S + Math.sin(a) * r); } g.stroke();
}

// ---- 空 ----
let showerCount = 0;
function drawSky(dt, live, night) {
  const sky = g.createLinearGradient(0, 0, 0, H * .8);
  sky.addColorStop(0, ramp([[0, P.sky[0]], [70, '#6a9fd6'], [120, '#5a63a3'], [170, '#2c2f63'], [230, '#0f1433'], [300, '#080b22']], ph));
  sky.addColorStop(1, ramp([[0, P.sky[1]], [60, '#f4e4c4'], [110, '#f7a46a'], [150, '#e06f5e'], [190, '#5b4573'], [260, '#1a1d45']], ph));
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const rain = rainNow();
  if (day && day.weather !== 'はれ' && day.weather !== 'かぜ') { g.fillStyle = `rgba(160,166,182,${(day.weather === 'ゆき' ? .35 : day.weather === 'あめのちはれ' ? .1 + rain * .4 : day.weather === 'くもり' ? .32 * overcastK() : .18) * (1 - night)})`; g.fillRect(0, 0, W, H); }
  if (night > 0) {
    const boost = (has('fuyuboshi') ? 1 + ss(350, 380, ph) * .5 : 1) * (has('yami') ? 1.5 : 1);
    for (const s of stars) { const a = Math.min(1, boost * night * (.4 + .6 * Math.abs(Math.sin(now / s.tw + s.k * 9))) * ss(s.k * 80 + 170, s.k * 80 + 230, ph));
      if (a > .02) circ(s.x, s.y, s.r, `rgba(255,252,235,${a})`); }
    const mw = has('ginga') ? ss(350, 400, ph) : 0;
    if (mw > 0) for (const m of milky) circ(m.x, m.y, m.r, `rgba(220,225,255,${m.a * mw * .7})`);
    const ori = has('fuyuboshi') ? ss(350, 380, ph) : 0;
    if (ori > 0) { const ox = W * .42, oy = H * .2, k = 55 * S;
      for (const [x, y, r, c] of ORION) { const tw = .8 + .2 * Math.sin(now * 2 + x * 9);
        circ(ox + x * k, oy + y * k, r * 3 * S, `rgba(255,255,240,${.12 * ori})`); circ(ox + x * k, oy + y * k, r * S * tw, rgba(c || '#fffff5', ori)); } }
  }
  const ichiban = ss(150, 165, ph);
  if (ichiban > 0) { const x = W * .22, y = H * .2; circ(x, y, 7 * S, `rgba(255,240,200,${ichiban * .18})`); circ(x, y, 2.4 * S, `rgba(255,250,230,${ichiban})`); }
  // 太陽と月
  const sunT = clamp(ph / 175, 0, 1), sun = {x: W * lerp(L.sun[0], L.sun[1], sunT), y: lerp(H * .18, L.sun[2], sunT ** 1.6), c: ramp([[0, '#fff6d8'], [90, '#ffd48a'], [150, '#ff8a55']], ph), on: sunT < 1};
  const mA = day && day.moon != null ? day.moon : null, mT = mA != null ? moonRiseT(mA) : 180, lit = mA != null ? moonLit(mA) : 1;
  // 三日月は夕日の側に。明け方の月も一日が終わる前に稜線を越える。
  const west = mA != null && moonName(mA) === 'mika' && L.moon[0] > .5;
  const mt = mT >= DAY_END ? 0 : ss(mT, Math.min(mT + 100, DAY_END), ph);
  const moon = {t: mt, x: W * (west ? lerp(.16, .28, mt) : lerp(L.moon[0], L.moon[1], mt)),
    y: lerp(L.moon[2], H * .16, mt), r: 26 * S * (season === 'aki' ? 1.25 : 1), age: mA ?? 14.8};
  daylight.update(sun,moon,lit);
  landscape.air(sun);
  daylight.sky();
  if (sun.on) { const sr = 36 * S, halo = g.createRadialGradient(sun.x, sun.y, sr * .5, sun.x, sun.y, sr * 4);
    halo.addColorStop(0, sun.c.replace('rgb', 'rgba').replace(')', ',.5)')); halo.addColorStop(1, 'rgba(255,200,150,0)');
    g.globalAlpha = 1 - Math.max(rain, overcastK() * .8) * .85; g.fillStyle = halo; g.fillRect(sun.x - sr * 4, sun.y - sr * 4, sr * 8, sr * 8); circ(sun.x, sun.y, sr, sun.c); g.globalAlpha = 1; }
  if (place === 'umibe' && sun.on && Math.abs(sun.y-L.hz) < 35*S) shown('yuyake');
  daylight.sunlight();
  if (mt > 0) { const hazy = season === 'haru' ? 2 : 1, mr = moon.r;
    const mg = g.createRadialGradient(moon.x, moon.y, mr, moon.x, moon.y, mr * (5 + hazy * 1.2)); mg.addColorStop(0, `rgba(255,250,220,${(.22 + hazy * .04) * (.3 + .7 * lit)})`); mg.addColorStop(1, 'rgba(255,250,220,0)');
    g.fillStyle = mg; g.fillRect(moon.x - mr * 10, moon.y - mr * 10, mr * 20, mr * 20);
    drawMoonDisc(moon.x, moon.y, mr, moon.age, season === 'haru' ? '#f6ecd0' : '#fbf3d2'); }
  drawNiji(night);
  // 流星群と単独の流れ星を区別し、家の屋根や森の木を避ける。
  const meteor = event => shoot.push({event, x: place === 'engawa' ? L.x0 * .8 : rnd(W*.25, W*.64),
    y: rnd(H*.06, H*.25), t: 0});
  if (live && amb('ryuuseigun') && Math.random() < dt / 1.6) meteor('ryuuseigun');
  if (amb('nagare') && live && Math.random() < dt / 9) meteor('nagare');
  for (const s of shoot) { s.t += dt; const k = s.t / .9, x = s.x - k * 260 * S, y = s.y + k * 120 * S;
    if (k < .65 && inView(x, 5) && y > 5*S) {
      if (!s.counted && s.event === 'ryuuseigun') { showerCount++; s.counted = true; }
      if (s.event === 'nagare' || showerCount >= 2) shown(s.event);
    }
    const gr = g.createLinearGradient(x, y, x + 90 * S, y - 42 * S); gr.addColorStop(0, `rgba(255,255,240,${1 - k})`); gr.addColorStop(1, 'rgba(255,255,240,0)');
    g.strokeStyle = gr; g.lineWidth = 2 * S; line(x, y, x + 90 * S, y - 42 * S); }
  shoot = shoot.filter(s => s.t < .9);
  // 花火
  if (amb('hanabi') && quiet < 330 && live && Math.random() < dt / 3.2)
    bursts.push({x: rnd(W * .08, W * .45), y: rnd(H * .3, H * .44), t: 0, c: pick(FIRE_C), n: 26 + Math.floor(Math.random() * 14), r: rnd(40, 70) * S, boom: false});
  for (const b of bursts) { b.t += dt;
    if (b.t < 1) { circ(b.x, lerp(b.y + 140 * S, b.y, b.t), 1.4 * S, `rgba(255,230,180,${.8 * (1 - b.t * .5)})`); continue; }
    if (!b.boom) { b.boom = true; sfx.boom(); }
    if (b.t < 2.3) shown('hanabi');
    const k = b.t - 1, e = 1 - (1 - Math.min(1, k / 1.2)) ** 3; g.fillStyle = b.c; g.globalAlpha = Math.max(0, 1 - k / 2.2);
    for (let i = 0; i < b.n; i++) { const an = i / b.n * Math.PI * 2; g.beginPath(); g.arc(b.x + Math.cos(an) * b.r * e, b.y + Math.sin(an) * b.r * e + k * k * 8 * S, 1.6 * S, 0, 7); g.fill(); }
    g.globalAlpha = 1; }
  bursts = bursts.filter(b => b.t < 3.3);
  // 雲
  const cc = ramp([[0, '#ffffff'], [100, '#ffd9c2'], [150, '#d98a8a'], [200, '#3b3a66'], [260, '#1c2048']], ph);
  if (season === 'aki' && amb('kumo')) { g.globalAlpha = (.55 - night * .4) * (mode === 'title' ? 1 : ss(5, 12, quiet));
    for (const u of uroko) ell((u.x * W + now * 4 * S) % (W * 1.1) - W * .05, H * u.y, u.rx * S, u.ry * S, cc, u.rot);
    g.globalAlpha = 1; }
  const gray = ramp([[0, '#a2a8b0'], [100, '#aaa2a4'], [160, '#5a5870'], [230, '#1c2040']], ph);
  const cloudy = Math.max(rain, overcastK() * .75);
  for (const [index,c] of clouds.entries()) { c.x += c.v * dt * (1 + rain + windK() * 2.5); if (c.x > 1.25) { c.x = -.25; c.y = rnd(.06, .4); }
    const x = c.x * W, y = c.y * H, r = 34 * S * c.s * (1 + cloudy * .35);
    landscape.cloud(x,y,r,cc,gray,cloudy,night,index);
  }
  drawRareSky(dt, night);
  drawWorldSky(dt, live, night, sun, moon);
  const ny = amb('nyudo') ? (mode === 'title' ? 1 : ss(0, 8, quiet)) : 0;
  if (ny > 0) landscape.summerCloud(W*.14,place === 'umibe' ? L.hz : H*.6,ny,night,cc);
  drawSkyLife(dt, live, night);
  return {sun, moon};
}

// ---- 空をとぶもの（カラス・わたり鳥・ウミネコ） ----
function drawFlyers(dt, live) {
  if (amb('karasu') && quiet < 200 && live && !crows.length) { const n = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) crows.push({x: -40 - i * 50 * S, y: H * .28 + rnd(-30, 30) * S, v: rnd(55, 70) * S, p: Math.random() * 6}); }
  if (amb('wataridori') && quiet < 220 && live && !geese.length)
    for (let i = 0; i < 7; i++) geese.push({x: W + 40 + Math.abs(i - 3) * 28 * S, y: H * .24 + (i - 3) * 13 * S, v: -48 * S, p: i});
  if (place === 'umibe' && amb('kamome') && ph < 170 && !gulls.length) gulls = Array.from({length: 2}, (_, i) => ({x: W * (.3 + i * .25), y: H * (.3 + i * .06), p: i * 2}));
  g.lineCap = 'round';
  const wing = (x, y, f, w, c) => { g.strokeStyle = c; g.beginPath(); g.moveTo(x - w, y + f); g.quadraticCurveTo(x - w * .4, y - 2 * S, x, y); g.quadraticCurveTo(x + w * .4, y - 2 * S, x + w, y + f); g.stroke(); };
  g.lineWidth = 2.2 * S;
  for (const c of crows) { c.x += c.v * dt; c.y -= dt * 4 * S; wing(c.x, c.y, Math.sin(now * 7 + c.p) * 6 * S, 10 * S, '#1b1626'); }
  crows = crows.filter(c => c.x < W + 60);
  for (const c of geese) { c.x += c.v * dt; wing(c.x, c.y, Math.sin(now * 5 + c.p) * 5 * S, 9 * S, ramp([[0, '#4a4650'], [230, '#0e0e18']], ph)); }
  geese = geese.filter(c => c.x > -300 * S);
  if (gulls.length) { const a = 1 - ss(150, 170, ph); g.lineWidth = 2 * S;
    for (const c of gulls) { const x = (c.x + now * 14 * S) % (W + 80) - 40, y = c.y + Math.sin(now * .5 + c.p) * 14 * S;
      g.globalAlpha = a; wing(x, y, Math.sin(now * 2 + c.p) * 4 * S - 3 * S, 11 * S, '#ffffff'); } g.globalAlpha = 1; }
}

// ---- 場所：おか ----
// 丘の向こう。稜線と木立の形は画面の大きさが変わるまで使い回す。
let foothills;
function drawFoothills() {
  if (!foothills || foothills.w !== W || foothills.h !== H) {
    const peaks = new Path2D(), pines = new Path2D();
    peaks.moveTo(0, H);
    for (let x = 0; x < W + 3; x += 3) {
      const u = x / W;
      const rise = 55 * Math.sin(8 * u + .5) + 21 * Math.sin(22 * u) + 8 * Math.sin(41 * u + 1);
      peaks.lineTo(x, H * .53 - S * (rise + 3 * Math.sin(u * 127) + Math.sin(u * 442)));
    }
    peaks.lineTo(W, H);
    for (let i = 0; i < 180; i++) {
      const u = i / 179, x = u * W, y = ridge2(x) + S;
      const height = S * (10 + 26 * Math.sin(14 * u + .6) ** 4 + 10 * Math.sin(i * 33));
      for (let j = 0; j < 3; j++) {
        const base = y - height * .23 * j, r = height * (.24 - j * .04);
        pines.moveTo(x - r, base);
        pines.lineTo(x, base - height * .54);
        pines.lineTo(x + r, base);
      }
    }
    foothills = {w: W, h: H, peaks, pines};
  }
  g.save();
  g.globalAlpha = .48;
  g.fillStyle = pc('far1');
  g.fill(foothills.peaks);
  g.clip(foothills.peaks);
  landscape.ridges(ss(100,200,ph));
  g.restore();
}

function drawOka(dt, live, night) {
  drawFoothills();
  g.fillStyle = pc('far1'); g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 10; x += 10) g.lineTo(x, H * .6 - Math.sin(x / W * 5 + 1) * 34 * S - Math.sin(x / W * 13) * 12 * S);
  g.lineTo(W, H); g.fill();
  g.save();
  g.clip();
  landscape.ridges(ss(100,200,ph));
  g.restore();
  g.save();
  g.globalAlpha = .52;
  g.fillStyle = season === 'fuyu' ? ramp([[0, '#809fb3'], [120, '#af8b95'], [230, '#222944']], ph) : pc('far2');
  g.fill(foothills.pines);
  g.restore();
  g.fillStyle = pc('far2'); g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 10; x += 10) g.lineTo(x, H * .67 - Math.sin(x / W * 3.2 + 2) * 26 * S);
  g.lineTo(W, H); g.fill();
  g.save();g.clip();g.globalAlpha=.45*landscape.light();
  landscape.wash(g,.32*W,H*.67,.6*W,H*.14,'#ffefc8');
  g.restore();
  drawFar(dt, live, night);
  drawFlyers(dt, live);
  drawTanuki(dt, night); // 丘のうしろから
  const hg = g.createLinearGradient(0, H * .68, 0, H); hg.addColorStop(0, pc('hillT')); hg.addColorStop(1, pc('hillB'));
  g.fillStyle = hg; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, hill(x));
  g.lineTo(W, H); g.fill();
  landscape.ground(night);
  breeze.blades(night);
  daylight.ground(L.px,L.ty);
  daylight.cast(season === 'fuyu' ? 'bare' : 'tree', L.tx, L.ty);
  landscape.wash(g,L.tx,L.ty,57*S,9*S,'#15223c49');
  return drawTree(L.tx, L.ty, 1, treeKind(), night);
}

// ---- 場所：えんがわ ----
function drawEngawa(dt, live, night) {
  const {x0, fy, gy, ey} = L;
  drawFoothills();
  g.fillStyle = pc('far1'); g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 10; x += 10) g.lineTo(x, H * .55 - Math.sin(x / W * 5 + 1) * 30 * S - Math.sin(x / W * 13) * 10 * S);
  g.lineTo(W, H); g.fill();
  drawFar(dt, live, night);
  drawFlyers(dt, live);
  // 生垣
  const top = x => H * .575 - Math.abs(Math.sin(x / (26 * S))) * 10 * S;
  g.fillStyle = pc('hedge'); g.beginPath(); g.moveTo(0, gy + 4 * S);
  for (let x = 0; x <= W + 6; x += 6) g.lineTo(x, top(x));
  g.lineTo(W, gy + 4 * S); g.fill();
  const hedgeLight = pc('hedge2');
  for (let x = 0; x < x0; x += 5*S) {
    const d = hh(Math.floor(x/S));
    ell(x,top(x)+(2+d*13)*S,(3+d*4)*S,4*S,hedgeLight,d*3);
  }
  if (season === 'fuyu') { g.strokeStyle = ramp([[0, '#ffffff'], [160, '#9a9ec0'], [230, '#4a5278']], ph); g.lineWidth = 5 * S; g.beginPath();
    for (let x = 0; x <= W + 6; x += 6) g.lineTo(x, top(x) + 1 * S); g.stroke(); }
  // 庭
  const gg = g.createLinearGradient(0, gy, 0, H); gg.addColorStop(0, pc('hillT')); gg.addColorStop(1, pc('hillB'));
  g.fillStyle = gg; g.fillRect(0, gy, W, H - gy);
  landscape.ground(night);
  daylight.ground(L.tx,gy);
  daylight.cast(season === 'fuyu' ? 'bare' : 'tree',L.tx,L.ty,L.k);
  const sway = drawTree(L.tx, L.ty, L.k, treeKind(), night);
  const lx = x0 - 175 * S, lb = gy + 46 * S; // 石灯籠
  if (lx > L.tx + 60 * S) { const st = ramp([[0, '#9c988e'], [160, '#55546a'], [230, '#1e1e2a']], ph), sd = ramp([[0, '#7a766e'], [230, '#14141e']], ph);
    g.fillStyle = sd; g.fillRect(lx - 5 * S, lb - 40 * S, 10 * S, 40 * S); g.fillStyle = st; g.fillRect(lx - 14 * S, lb - 8 * S, 28 * S, 8 * S);
    g.fillRect(lx - 12 * S, lb - 62 * S, 24 * S, 22 * S); g.fillStyle = akariGlow > .01 ? `rgba(255,200,120,${.8 * akariGlow})` : sd; g.fillRect(lx - 6 * S, lb - 57 * S, 12 * S, 11 * S);
    g.fillStyle = st; g.beginPath(); g.moveTo(lx - 24 * S, lb - 62 * S); g.lineTo(lx + 24 * S, lb - 62 * S); g.lineTo(lx, lb - 80 * S); g.fill(); circ(lx, lb - 82 * S, 4 * S, st);
    if (season === 'fuyu') { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.moveTo(lx - 22 * S, lb - 63 * S); g.lineTo(lx + 22 * S, lb - 63 * S); g.lineTo(lx, lb - 78 * S); g.fill(); } }
  const bx = x0 - 92 * S, by = gy + 30 * S; // 季節の草花
  if (season === 'natsu') { for (const [ox, oy, r, c] of [[-18, 0, 15, '#6a7ed8'], [6, -6, 17, '#8a6ad0'], [26, 2, 14, '#5a90d8'], [-4, 8, 13, '#a07ad8']]) {
      circ(bx + ox * S, by + oy * S + 10 * S, r * S, ramp([[0, '#3e7a3a'], [230, '#0c1612']], ph)); circ(bx + ox * S, by + oy * S, r * .8 * S, mix(c, '#141428', night * .75)); } } // あじさい
  else if (season === 'aki') { g.lineWidth = 2 * S; for (let i = 0; i < 9; i++) { const a = -1.9 + i * .11 + breeze.at(bx,.12) * .15 + Math.sin(now * .8 + i) * .02, l = (50 + (i * 13 % 20)) * S; // すすき
      g.strokeStyle = ramp([[0, '#b8a060'], [230, '#2a2620']], ph); line(bx, by + 14 * S, bx + Math.cos(a) * l, by + 14 * S + Math.sin(a) * l);
      ell(bx + Math.cos(a) * l, by + 14 * S + Math.sin(a) * l, 3 * S, 9 * S, ramp([[0, '#efe2c0'], [230, '#3a3640']], ph), a + Math.PI / 2); } }
  else if (season === 'fuyu') { circ(bx, by + 6 * S, 20 * S, ramp([[0, '#3e6a3a'], [230, '#0c1612']], ph)); ell(bx, by - 8 * S, 18 * S, 6 * S, 'rgba(255,255,255,.85)'); // 南天
      for (let i = 0; i < 7; i++) circ(bx - 12 * S + i * 4 * S, by + 4 * S + Math.sin(i) * 4 * S, 2.6 * S, mix('#d8302a', '#141428', night * .7)); }
  else { for (let i = 0; i < 7; i++) { const fx = bx - 24 * S + i * 8 * S; g.strokeStyle = ramp([[0, '#5a9a40'], [230, '#0c1612']], ph); g.lineWidth = 1.5 * S; line(fx, by + 18 * S, fx, by - (i % 3) * 6 * S); // 菜の花
      circ(fx, by - (i % 3) * 6 * S - 3 * S, 4.5 * S, mix('#f2d23a', '#141428', night * .75)); } }
  g.strokeStyle = pc('grass'); g.lineWidth = 1.4 * S; // 草むら
  for (let i = 0; i < 40; i++) { const x = (i * 97 % 1000) / 1000 * (x0 - 10 * S), y = gy + 50 * S + (i * 53 % 100) / 100 * (H - gy - 60 * S), sw2 = breeze.at(x) * 6 * S;
    for (let j = -1; j <= 1; j++) line(x + j * 3 * S, y, x + j * 5 * S + sw2, y - 10 * S * P.gh); }
  const stoneC = ramp([[0, '#a8a49c'], [160, '#5a5a6a'], [230, '#22222e']], ph);
  ell(L.stone[0], L.stone[1] + 2 * S, 26 * S, 8 * S, stoneC); ell(L.stone[0] - 58 * S, L.stone[1] + 26 * S, 22 * S, 7 * S, stoneC);
  if (season === 'fuyu') { ell(L.stone[0], L.stone[1] - 1 * S, 22 * S, 4 * S, 'rgba(255,255,255,.8)'); }
  // 家：屋根・しょうじ・柱・縁側
  const wood = ramp([[0, '#b08458'], [160, '#5a4a4a'], [230, '#1e1a22']], ph), woodD = ramp([[0, '#7a5838'], [160, '#3a3036'], [230, '#110e16']], ph);
  const on = amb('akari'); akariGlow = lerp(akariGlow, on ? 1 : 0, Math.min(1, dt * .5));
  const sx0 = x0 + 36 * S;
  g.fillStyle = r4(['#f2ead8', '#e8d2bc', '#8a8698', '#2a2a3e']); g.fillRect(sx0, ey, W - sx0, fy - ey);
  if (akariGlow > .01) daylight.room(sx0,ey,W-sx0,fy-ey);
  const koshi = fy - 60 * S, pw = 136 * S; // 腰板の高さ・障子一枚の幅
  landscape.shoji(sx0,ey,koshi);
  g.strokeStyle = woodD; g.lineWidth = 1.5 * S;
  for (let x = sx0; x < W; x += 34 * S) line(x, ey, x, koshi);
  for (let y = ey + 44 * S; y < koshi; y += 44 * S) line(sx0, y, W, y);
  g.fillStyle = wood; g.fillRect(sx0, koshi, W - sx0, fy - koshi);
  g.fillStyle = woodD; for (let x = sx0; x < W; x += pw) g.fillRect(x - 3 * S, ey, 6 * S, fy - ey);
  g.fillRect(sx0, koshi - 3 * S, W - sx0, 6 * S);
  g.fillStyle = wood; g.fillRect(x0 + 18 * S, ey, 18 * S, fy - ey); // 柱
  const deck = ramp([[0, '#c89a6a'], [160, '#6a5656'], [230, '#241e28']], ph);
  g.fillStyle = deck; g.fillRect(x0 - 12 * S, fy - 6 * S, W, 22 * S); // 縁側の板
  g.strokeStyle = woodD; g.lineWidth = 1 * S; line(x0 - 12 * S, fy + 4 * S, W, fy + 4 * S);
  if (akariGlow > .01) { g.fillStyle = `rgba(255,214,140,${.25 * akariGlow})`; g.fillRect(x0 - 12 * S, fy - 6 * S, W, 22 * S); }
  g.fillStyle = woodD; g.fillRect(x0 - 12 * S, fy + 16 * S, W, 12 * S);
  g.fillStyle = ramp([[0, '#2e241c'], [230, '#08070c']], ph); g.fillRect(x0 - 6 * S, fy + 28 * S, W, 34 * S);
  g.fillStyle = woodD; g.fillRect(x0 + 4 * S, fy + 28 * S, 12 * S, 34 * S); g.fillRect(x0 + 220 * S, fy + 28 * S, 12 * S, 34 * S);
  g.fillStyle = ramp([[0, '#4a4650'], [160, '#2a2834'], [230, '#0c0c14']], ph);
  g.beginPath(); g.moveTo(x0 - 96 * S, ey); g.lineTo(W, ey); g.lineTo(W, 0); g.lineTo(x0 - 40 * S, 0); g.fill();
  g.fillStyle = wood; g.fillRect(x0 - 96 * S, ey - 12 * S, W, 12 * S);
  g.strokeStyle = ramp([[0, '#3a3640'], [230, '#08080e']], ph); g.lineWidth = 6 * S; line(x0 - 100 * S, ey, W, ey);
  // のき下の飾り
  if (amb('furin')) { furinStir = Math.max(0, furinStir - dt); const fx = x0 - 46 * S, fy2 = ey + 28 * S, sw = -breeze.at(fx,.2) * .23 + furinStir * Math.sin(now * 12) * .25;
    g.strokeStyle = 'rgba(60,60,70,.7)'; g.lineWidth = 1 * S; line(fx, ey + 3 * S, fx, fy2 - 9 * S);
    g.fillStyle = 'rgba(210,235,255,.85)'; g.beginPath(); g.arc(fx, fy2, 10 * S, Math.PI, 0); g.fill(); circ(fx - 3 * S, fy2 - 5 * S, 2 * S, 'rgba(220,60,60,.8)');
    g.save(); g.translate(fx, fy2); g.rotate(sw); g.strokeStyle = 'rgba(60,60,70,.7)'; line(0, 0, 0, 14 * S);
    g.fillStyle = ramp([[0, '#e8605a'], [230, '#3a2030']], ph); g.fillRect(-4 * S, 14 * S, 8 * S, 26 * S); g.restore(); }
  if (amb('hoshigaki')) for (const k of [0, 1]) { const hx = x0 + (110 + k * 40) * S + Math.sin(now * .8 + k) * 1.5 * S;
    g.strokeStyle = 'rgba(80,60,40,.8)'; g.lineWidth = 1 * S; line(hx, ey, hx, ey + 64 * S);
    for (let i = 0; i < 5; i++) ell(hx, ey + (12 + i * 12) * S, 5 * S, 6 * S, mix('#b8561e', '#2a1a20', night * .7)); }
  if (amb('tsurara')) { g.fillStyle = `rgba(225,238,255,${.85 - night * .3})`;
    for (let x = x0 - 92 * S, i = 0; x < W; x += 22 * S, i++) { const l = (6 + (i * 37 % 11) * 2.2) * S; g.beginPath(); g.moveTo(x - 3 * S, ey + 2 * S); g.lineTo(x + 3 * S, ey + 2 * S); g.lineTo(x, ey + 2 * S + l); g.fill(); } }
  // ざぶとん・お茶・おだんご
  g.fillStyle = ramp([[0, '#8a5a8e'], [160, '#4a3a50'], [230, '#1a1424']], ph); g.beginPath(); g.roundRect(L.cat - 26 * S, fy - 7 * S, 52 * S, 7 * S, 3 * S); g.fill();
  const cx = L.px - 38 * S, cup = ramp([[0, '#6f8f6a'], [160, '#3e4a48'], [230, '#151c1c']], ph);
  g.fillStyle = cup; g.beginPath(); g.roundRect(cx - 6 * S, fy - 14 * S, 12 * S, 13 * S, 2 * S); g.fill();
  if (amb('ocha')) { g.strokeStyle = `rgba(255,255,255,${.45 * (1 - night * .5)})`; g.lineWidth = 1.3 * S;
    for (let k = 0; k < 2; k++) { g.beginPath(); for (let i = 0; i <= 12; i++) { const y = fy - 16 * S - i * 2.4 * S; g.lineTo(cx - 2 * S + k * 4 * S + Math.sin(now * 2 + i * .5 + k * 2) * 2.5 * S, y); } g.stroke(); } }
  if (season === 'aki' && seen('tsuki')) { const dx = L.px - 72 * S, dango = ramp([[0, '#fbf6ea'], [230, '#a8a6bc']], ph);
    g.fillStyle = wood; g.fillRect(dx - 13 * S, fy - 8 * S, 26 * S, 8 * S);
    for (const [ox, oy] of [[-7, 0], [0, 0], [7, 0], [-3.5, -6], [3.5, -6], [0, -12]]) circ(dx + ox * S, fy - 12 * S + oy * S, 3.8 * S, dango); }
  daylight.veranda();
  return sway;
}

// ---- 場所：うみべ ----
function drawUmibe(dt, live, night, sun, moon) {
  const hz = L.hz;
  const sg = g.createLinearGradient(0, hz, 0, H * .75); sg.addColorStop(0, pc('seaH')); sg.addColorStop(1, pc('seaN'));
  g.fillStyle = sg; g.fillRect(0, hz, W, H - hz);
  // 岬と灯台
  g.fillStyle = pc('far1'); g.beginPath(); g.moveTo(W * .76, hz + 1); g.quadraticCurveTo(W * .86, H * .5, W, H * .49); g.lineTo(W, hz + 1); g.fill();
  const lx = W * .93, ly = H * .5, tw = ramp([[0, '#f4f0e8'], [160, '#8a88a0'], [230, '#3a3c58']], ph);
  g.fillStyle = tw; g.fillRect(lx - 4 * S, ly - 34 * S, 8 * S, 34 * S); g.fillStyle = ramp([[0, '#c84a3a'], [230, '#3a2030']], ph); g.fillRect(lx - 4 * S, ly - 22 * S, 8 * S, 5 * S);
  const lit = amb('toudai') ? ss(0, 4, quiet - evOfT('toudai')) : 0;
  if (lit > 0) { const a = now * .9, d = Math.cos(a), lyT = ly - 37 * S;
    g.fillStyle = `rgba(255,240,180,${.22 * lit * Math.abs(d)})`; g.beginPath(); g.moveTo(lx, lyT); g.lineTo(lx + d * 340 * S, lyT - 16 * S); g.lineTo(lx + d * 340 * S, lyT + 16 * S); g.fill();
    circ(lx, lyT, 8 * S, `rgba(255,240,180,${.3 * lit})`); circ(lx, lyT, 3 * S, `rgba(255,248,210,${lit})`);
    for (const fx of [.12, .34, .5]) circ(W * fx, hz + 2 * S, 1.6 * S, `rgba(255,220,140,${lit * night})`); } // 漁火
  else circ(lx, ly - 37 * S, 3 * S, tw);
  breeze.reflect(false, night);
  landscape.reflection(night);
  for (const s of shimmer) { const x = ((s.x * W + now * s.v * S) % W + W) % W, y = hz + s.y * H * .14;
    g.fillStyle = `rgba(255,255,255,${s.a * (1 - night * .75)})`; g.fillRect(x, y, s.w * S * (.4 + s.y), 1.2 * S); }
  daylight.pathOnWater();
  drawFar(dt, live, night);
  drawFlyers(dt, live);
  // くい
  g.fillStyle = ramp([[0, '#6a5240'], [230, '#14101a']], ph); g.fillRect(L.perch[0] - 4 * S, L.perch[1], 8 * S, H * .07);
  // 波打ちぎわと砂浜
  const sw = Math.sin(now * .9), surge = surgeNow(), shoreY = x => L.shore(x) + (sw*6 + surge*20 + 2.7*Math.sin(x*.031+now) + 1.4*Math.sin(x*.076-now*.75))*S;
  const sd = g.createLinearGradient(0, H * .7, 0, H); sd.addColorStop(0, pc('sand')); sd.addColorStop(1, pc('sandB'));
  g.fillStyle = sd; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, shoreY(x));
  g.lineTo(W, H); g.fill();
  g.strokeStyle = `rgba(70,60,60,${.12 * (1 - night * .5)})`; g.lineWidth = 14 * S; g.beginPath();
  for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, shoreY(x) + 8 * S); g.stroke();
  landscape.ground(night);
  daylight.ground(L.px,L.py);
  seaGlow = lerp(seaGlow, amb('yakouchu') ? night : 0, Math.min(1, dt * .4));
  const foam = (off, a, w) => { g.lineWidth = w; g.beginPath(); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, shoreY(x) - off); g.stroke(); };
  if (seaGlow > .02) { g.strokeStyle = `rgba(80,220,255,${.35 * seaGlow})`; foam(0, 0, 8 * S); g.strokeStyle = `rgba(120,240,255,${.25 * seaGlow})`; foam(10 * S * (1 + sw), 0, 5 * S); }
  g.strokeStyle = seaGlow > .3 ? `rgba(170,250,255,${.8})` : `rgba(255,255,255,${.75 - night * .45})`; foam(0, 0, 2.5 * S);
  g.strokeStyle = `rgba(255,255,255,${.35 - night * .2})`; foam(10 * S * (1 + sw), 0, 1.5 * S);
  if (amb('kai')) for (const [ox, oy, r] of [[-70, 22, 0], [-200, 34, 1], [90, 30, 2]]) { const x = L.px + ox * S, y = L.ground(x) + oy * S;
    ell(x, y, 5 * S, 3.6 * S, ramp([[0, ['#f6c6cc', '#f2dcc8', '#ffffff'][r]], [230, '#4a4660']], ph), -.3); }
  return 0;
}

// ---- 草・ふってくるもの・ホタル ----
function drawGrass() {
  if (place !== 'oka') return;
  g.strokeStyle = pc('grass'); g.lineWidth = 1.6 * S;
  for (const b of grass) { const y = hill(b.x) + 6 + b.d * 30 * S, s = (breeze.at(b.x, b.d*.12) * .48 + Math.sin(now * 1.2 + b.p) * .11) * b.h * S * P.gh, h = b.h * S * P.gh;
    g.beginPath(); g.moveTo(b.x, y); g.quadraticCurveTo(b.x + s * .3, y - h * .6, b.x + s, y - h); g.stroke(); }
}
function drawFalling(dt, live, night) {
  if (amb('wata') && quiet < 200 && live && fluff.length < 14 && Math.random() < dt * .5)
    fluff.push({x: -10, y: rnd(H * .35, H * .65), vx: rnd(18, 36) * S, vy: rnd(-4, 4) * S, p: Math.random() * 6});
  const fc = ramp([[0, '#ffffff'], [160, '#c8b8c8'], [230, '#6a6a8a']], ph);
  for (const f of fluff) { f.x += f.vx * dt; f.y += (f.vy + Math.sin(now + f.p) * 8 * S) * dt; f.vx = lerp(f.vx, 26 * S, dt * .5); f.vy = lerp(f.vy, 0, dt * .5);
    g.strokeStyle = fc; g.lineWidth = .8; g.globalAlpha = .9;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; line(f.x, f.y, f.x + Math.cos(a) * 5 * S, f.y + Math.sin(a) * 5 * S); }
    line(f.x, f.y, f.x, f.y + 8 * S); g.globalAlpha = 1; }
  fluff = fluff.filter(f => f.x < W + 20 && f.y > -20);
  const moving = mode !== 'diary', ts = S * (L.k || 1), fromTree = () => ({x: L.tx + rnd(-150, 150) * ts, y: L.ty - rnd(170, 260) * ts});
  if (moving && L.tx && (amb('sakura') || amb('ume')) && fall.length < 60 && Math.random() < dt * (amb('ume') ? 1.2 : 3))
    fall.push(Math.random() < .7 || amb('ume') ? {k: 'petal', ...fromTree(), vx: rnd(10, 30) * S, vy: rnd(14, 28) * S, r: Math.random() * 6, vr: rnd(-2, 2), p: Math.random() * 6}
      : {k: 'petal', x: -10, y: rnd(H * .1, H * .6), vx: rnd(20, 40) * S, vy: rnd(8, 20) * S, r: Math.random() * 6, vr: rnd(-2, 2), p: Math.random() * 6});
  if (moving && L.tx && amb('ochiba') && fall.length < 30 && Math.random() < dt * 1.3)
    fall.push({k: 'leaf', ...fromTree(), vx: rnd(4, 20) * S, vy: rnd(22, 40) * S, r: Math.random() * 6, vr: rnd(-3, 3), p: Math.random() * 6, c: pick(LEAF_C)});
  if (moving && amb('yuki') && fall.length < W / 4 && Math.random() < dt * W / 14)
    for (let i = 0; i < 2; i++) fall.push({k: 'snow', x: rnd(-.05, 1.05) * W, y: -6, vx: rnd(-4, 10) * S, vy: rnd(20, 42) * S, r: rnd(1.2, 3), vr: 0, p: Math.random() * 6});
  const petalC = amb('ume') ? ramp([[0, '#fff0f4'], [230, '#c8c4dc']], ph) : ramp([[0, '#f8c4d2'], [100, '#f0b8b8'], [160, '#c8b0c8'], [230, '#d8d0e8']], ph);
  const snowF = ramp([[0, '#ffffff'], [230, '#e2e6f8']], ph);
  for (const f of fall) {
    if (moving) { f.x += (f.vx + (Math.sin(now * 1.5 + f.p) * 10 + breeze.at(f.x) * 19) * S) * dt; f.y += f.vy * dt; f.r += f.vr * dt; f.vx = lerp(f.vx, f.k === 'snow' ? 4 * S : 16 * S, dt * .3); }
    if (f.k === 'petal') ell(f.x, f.y, 3.4 * S, 2 * S * Math.abs(Math.sin(f.r)) + .6 * S, petalC, f.r * .5);
    else if (f.k === 'leaf') ell(f.x, f.y, 5 * S, 2.6 * S * Math.abs(Math.cos(f.r)) + .6 * S, mix(f.c, '#141428', night * .75), f.r);
    else circ(f.x, f.y, f.r * S, snowF);
  }
  fall = fall.filter(f => f.y < L.ground(f.x) + (f.k === 'snow' ? 40 : 8) * S && f.x < W + 20 && f.x > -30);
  // ホタル
  flyGlow = lerp(flyGlow, amb('hotaru') ? 1 : 0, Math.min(1, dt * .3));
  if (flyGlow > .01 && L.ffMax > 0) { if (flies.length < 26) flies.push({b: Math.random() * W, p: Math.random() * 9, s: rnd(.3, .9), x: 0, y: 0});
    for (const f of flies) { f.x = (f.b + Math.sin(now * .2 * f.s + f.p) * 80 * S + now * 6 * f.s) % L.ffMax; f.y = L.field(f.x) - 20 * S - (Math.sin(now * .5 * f.s + f.p * 2) + 1) * 40 * S;
      const a = flyGlow * Math.max(0, Math.sin(now * 1.3 * f.s + f.p)); if (a < .02) continue;
      if (a > .32 && inView(f.x, 4)) shown('hotaru');
      circ(f.x, f.y, 9 * S, `rgba(210,255,120,${a * .15})`); circ(f.x, f.y, 2 * S, `rgba(235,255,170,${a})`); } }
}

// ---- 全体 ----
function draw(dt) {
  breeze.update(dt);
  layout();
  const night = ss(150, 260, ph), live = mode === 'play' || mode === 'memory';
  if (mode === 'memory') { g.save(); memoryCamera(dt); }
  const {sun, moon} = drawSky(dt, live, night);
  const wet = afterRain.wetness();
  afterRain.capture(wet);
  const sway = place === 'engawa' ? drawEngawa(dt, live, night) : place === 'umibe' ? drawUmibe(dt, live, night, sun, moon) : place === 'mori' ? drawMori(dt, live, night) : drawOka(dt, live, night);
  afterRain.ground(wet,night);
  drawBehind(dt, live, night); // 人より奥にいるもの
  drawGroundLife(dt, live, night);
  drawAnimalsGround(dt, live, night);
  const sleep = ss(300, 306, ph);
  daylight.cast('person',L.px,L.py);
  prepareDog(dt, mode === 'play');
  drawPerson(L.px, L.py, sleep);
  drawDog(dt, mode === 'play', night);
  drawKasa(L.px, L.py);
  // 白い息
  if (amb('iki') && live && now > puffAt) { puffAt = now + (sleep > .5 ? 4.5 : 3.2); puffs.push({x: L.px - 16 * S, y: L.py - 64 * S + sleep * 6 * S, t: 0}); }
  for (const p of puffs) { p.t += dt; const a = .45 * (1 - p.t / 2.4); if (a > 0) circ(p.x - p.t * 12 * S, p.y - p.t * 7 * S, (3 + p.t * 6) * S, `rgba(255,255,255,${a})`); }
  puffs = puffs.filter(p => p.t < 2.4);
  drawCat(dt, live);
  drawWorldFront(dt, live, night);
  drawBird(dt, live, place === 'umibe' ? 0 : sway);
  if (place === 'oka') { drawButterfly(dt, live); drawTonbo(dt, live); drawRabbit(dt, live); }
  if (place === 'engawa') { drawButterfly(dt, live); drawFrog(dt, live); drawSnail(dt); }
  if (place === 'umibe') drawCrab(dt, live);
  if (place === 'mori') { drawButterfly(dt, live); drawMoriFront(dt, live, night); }
  drawGrass();
  drawGarden(night);
  drawFront(dt, live, night); // てまえのもの
  drawFrontLife(dt, live, night);
  drawFalling(dt, live, night);
  drawRain(dt, night);
  drawFog(night);
  const vg = g.createRadialGradient(W / 2, H * .6, Math.min(W, H) * .3, W / 2, H * .6, Math.max(W, H) * .8);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(5,6,20,${.12 + night * .35})`);
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (mode === 'memory') g.restore();
  return moon;
}
