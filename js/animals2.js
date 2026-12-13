// なにもしない ― 夜のいきもの・親子・まだまだ

const kameS = {stir: 0}, saruS = {stir: 0}, sagiS = {stir: 0};
function resetAnimals2() { kameS.stir = saruS.stir = sagiS.stir = 0; }
function stirAnimals2() { kameS.stir = 4; saruS.stir = 3; sagiS.stir = 2; }
const qpt = (a, c, b, u) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]; // 枝の上の点

function drawAnimals3(dt, live, night) {
  kameS.stir = Math.max(0, kameS.stir - dt); saruS.stir = Math.max(0, saruS.stir - dt); sagiS.stir = Math.max(0, sagiS.stir - dt);
  if (place === 'oka') oka3(dt, live, night);
  if (place === 'engawa') engawa3(dt, live, night);
  if (place === 'umibe') umibe3(dt, live, night);
  if (place === 'mori') mori3(dt, live, night);
  if (amb('ageha')) drawAgeha(night);
  if (amb('shimaenaga') && ph < 175) drawShimaenaga();
}

// ---- アゲハチョウ ----
function drawAgeha(night) {
  const a = ss(0, 3, since('ageha')) * (1 - ss(140, 170, ph)); if (a <= 0) return;
  if (a > .45) shown('ageha');
  const [cx, cy] = place === 'mori' ? [W * .4, H * .62] : place === 'oka' ? [L.bfly[0] + 90 * S, L.bfly[1] - 30 * S] : L.bfly;
  const x = cx + Math.sin(now * .5) * 70 * S + Math.sin(now * 1.7) * 15 * S, y = cy + Math.sin(now * .8) * 30 * S, w = Math.abs(Math.sin(now * 8)) * .8 + .2;
  const blk = mix('#1e1a1a', '#0a0a10', night), yel = mix('#f2d250', '#2a2630', night * .8);
  g.globalAlpha = a;
  for (const s of [-1, 1]) { ell(x + s * 7 * S * w, y - 3 * S, 8 * S * w, 7 * S, blk, s * .3); ell(x + s * 6 * S * w, y - 3.5 * S, 5.5 * S * w, 4.8 * S, yel, s * .3);
    ell(x + s * 5 * S * w, y + 5 * S, 5 * S * w, 5 * S, blk, -s * .4); ell(x + s * 4.5 * S * w, y + 4.5 * S, 3 * S * w, 3 * S, yel, -s * .4);
    g.strokeStyle = blk; g.lineWidth = 1.2 * S; line(x + s * 6 * S * w, y + 9 * S, x + s * 7 * S * w, y + 13 * S); }
  ell(x, y, 1.4 * S, 7 * S, blk); g.globalAlpha = 1;
}

// ---- シマエナガ：枝にならぶ、まんまる ----
function drawShimaenaga() {
  const a = ss(0, 3, since('shimaenaga')) * (1 - ss(155, 175, ph)); if (a <= 0) return;
  if (a > .45) shown('shimaenaga');
  let br;
  if (place === 'mori') { const tr = L.trunk, by = L.branchY; br = u => qpt([tr - 20 * S, by - 9 * S], [tr - 90 * S, by - 6 * S], [tr - 184 * S, by - 17 * S], u); }
  else { const s = S; br = u => qpt([L.tx, L.ty - 140 * s], [L.tx - 60 * s, L.ty - 160 * s], [L.tx - 110 * s, L.ty - 175 * s], u); }
  const wht = day2(['#ffffff', '#b8b4cc', '#5a5e80']), blk = day2(['#2a2424', '#1a1820', '#0a0a12']);
  g.globalAlpha = a;
  [.3, .42, .53, .64].forEach((u, i) => { const [x, y0] = br(u), bob = Math.max(0, Math.sin(now * 1.3 + i * 1.7)) > .95 ? 3 * S : 0, y = y0 - 5 * S - bob, d = i % 2 ? 1 : -1;
    g.strokeStyle = blk; g.lineWidth = 1.6 * S; line(x - d * 3 * S, y + 1 * S, x - d * 13 * S, y + 6 * S);
    circ(x, y, 5.4 * S, wht); ell(x - d * 2 * S, y + 1 * S, 3 * S, 2.2 * S, day2(['#c8a8b0', '#6a6070', '#22202c']));
    circ(x + d * 2 * S, y - 1.5 * S, .9 * S, blk); circ(x + d * 4.6 * S, y - .5 * S, .7 * S, blk); });
  g.globalAlpha = 1;
}

function oka3(dt, live, night) {
  // とおくの牧場の、うし
  if (amb('ushi')) for (const [fx, ph0] of [[.09, 0], [.2, 2]]) { const x = W * fx, y = H * .67 - Math.sin(x / W * 3.2 + 2) * 26 * S + 2 * S, k = .8 * S;
    const wht = day2(['#f4f2ec', '#8a8aa0', '#2e3048']), blk = day2(['#2a2626', '#1a1a24', '#0a0a12']), graze = Math.sin(now * .3 + ph0) > -.3;
    g.strokeStyle = blk; g.lineWidth = 1.6 * k; for (const lx of [-6, -3, 4, 7]) line(x + lx * k, y - 5 * k, x + lx * k, y);
    ell(x, y - 7 * k, 10 * k, 5 * k, wht); circ(x - 3 * k, y - 8 * k, 2.4 * k, blk); circ(x + 4 * k, y - 6 * k, 2 * k, blk);
    const hx = x + 11 * k, hy = graze ? y - 2 * k : y - 9 * k; ell(hx, hy, 3.4 * k, 2.6 * k, wht); circ(hx + 1 * k, hy - 1 * k, 1.4 * k, blk);
    line(x - 10 * k, y - 8 * k, x - 12 * k + Math.sin(now * 2 + ph0) * 2 * k, y - 3 * k); }
  // タンチョウ：雪の上でおどる
  if (amb('tancho') && ph < 200) { const a = ss(0, 4, since('tancho')) * (1 - ss(180, 200, ph));
    if (a > .45) shown('tancho');
    g.globalAlpha = a;
    [[.12, 1, 0], [.21, -1, 1.7]].forEach(([fx, d, p0]) => { const x = W * fx, ph1 = (now * .6 + p0) % 6, open = ss(0, .6, ph1) * (1 - ss(2, 2.6, ph1)), jump = Math.sin(Math.min(1, ph1 / 2.6) * Math.PI) * 8 * S * open;
      const y = hill(x) + 8 * S - jump, wht = day2(['#ffffff', '#b8b4cc', '#5a5e80']), blk = day2(['#1e1e22', '#141420', '#0a0a12']);
      g.strokeStyle = blk; g.lineWidth = 1.4 * S; line(x - 2 * S, y - 16 * S, x - 3 * S, y + jump); line(x + 2 * S, y - 16 * S, x + 3 * S, y + jump);
      if (open > .05) for (const s of [-1, 1]) { g.fillStyle = wht; g.beginPath(); g.moveTo(x, y - 22 * S); g.lineTo(x + s * 24 * S * open, y - 34 * S * open - 18 * S); g.lineTo(x + s * 20 * S * open, y - 16 * S); g.fill();
        g.fillStyle = blk; g.beginPath(); g.moveTo(x + s * 24 * S * open, y - 34 * S * open - 18 * S); g.lineTo(x + s * 18 * S * open, y - 30 * S * open - 16 * S); g.lineTo(x + s * 22 * S * open, y - 22 * S); g.fill(); }
      ell(x, y - 21 * S, 10 * S, 6 * S, wht); ell(x - d * 8 * S, y - 20 * S, 5 * S, 4 * S, blk);
      g.strokeStyle = blk; g.lineWidth = 2.4 * S; g.beginPath(); g.moveTo(x + d * 6 * S, y - 24 * S); g.quadraticCurveTo(x + d * 12 * S, y - 32 * S, x + d * 8 * S, y - 40 * S); g.stroke();
      circ(x + d * 9 * S, y - 41 * S, 2.6 * S, wht); circ(x + d * 9 * S, y - 43 * S, 1.4 * S, mix('#e0302a', '#2a1a22', night));
      g.strokeStyle = day2(['#8a8a6a', '#4a4a50', '#1a1a20']); g.lineWidth = 1.2 * S; line(x + d * 11 * S, y - 41 * S, x + d * 16 * S, y - 40 * S); });
    g.globalAlpha = 1; }
}

function engawa3(dt, live, night) {
  // ツバメの巣：親がくると、ヒナが口をあける
  if (amb('tsubamenosu') && ph < 170) { const nx = L.x0 + 92 * S, ny = L.ey + 14 * S, t = since('tsubamenosu') % 14, mud = day2(['#9a7a5a', '#4a3e44', '#16141c']);
    const visit = t > 1.5 && t < 3.2, c = day2(['#1e2840', '#141828', '#0a0c16']), a = 1 - ss(150, 170, ph);
    if (visit && a > .4) shown('tsubamenosu');
    g.globalAlpha = a;
    for (let i = 0; i < 4; i++) { const hx = nx - 9 * S + i * 6 * S, hy = ny - 6 * S + Math.sin(now * 3 + i) * .8 * S - (visit ? 3 * S : 0);
      circ(hx, hy, 3.4 * S, day2(['#4a4040', '#2a2630', '#0e0c14'])); const op = visit ? 3.5 * S : .8 * S;
      g.fillStyle = '#f2d040'; g.beginPath(); g.moveTo(hx - 2.4 * S, hy - 1 * S); g.lineTo(hx, hy - 1 * S - op); g.lineTo(hx + 2.4 * S, hy - 1 * S); g.lineTo(hx, hy + 1.6 * S); g.fill(); }
    g.fillStyle = mud; g.beginPath(); g.moveTo(nx - 15 * S, ny - 4 * S); g.quadraticCurveTo(nx, ny + 16 * S, nx + 15 * S, ny - 4 * S); g.closePath(); g.fill();
    g.strokeStyle = day2(['#7a5a40', '#3a3038', '#0e0c14']); g.lineWidth = 1 * S; for (let i = 0; i < 3; i++) line(nx - 10 * S + i * 2 * S, ny + i * 3 * S, nx + 10 * S - i * 2 * S, ny + i * 3 * S);
    let px = null, py = null;
    if (t < 1.5) { const u = t / 1.5; px = lerp(L.x0 - 240 * S, nx - 4 * S, u); py = lerp(H * .42, ny - 12 * S, ss(0, 1, u)); }
    else if (visit) { px = nx - 4 * S + Math.sin(now * 20) * 1 * S; py = ny - 12 * S; }
    else if (t < 4.6) { const u = (t - 3.2) / 1.4; px = lerp(nx - 4 * S, L.x0 - 260 * S, u); py = lerp(ny - 12 * S, H * .38, u); }
    if (px !== null) { const f = Math.sin(now * 16) * 4 * S; g.strokeStyle = c; g.lineWidth = 2 * S;
      g.beginPath(); g.moveTo(px - 8 * S, py - 7 * S - f); g.quadraticCurveTo(px - 3 * S, py - 2 * S, px, py); g.quadraticCurveTo(px + 3 * S, py - 2 * S, px + 8 * S, py - 7 * S - f); g.stroke();
      ell(px, py, 3 * S, 5 * S, c); circ(px, py - 4 * S, 2.4 * S, mix('#c84a3a', '#141018', night)); }
    if (visit && live && sfx.chickAt < now) { sfx.chickAt = now + 3; for (let i = 0; i < 6; i++) sfx.tone(rnd(4200, 5200), rnd(3800, 4600), .06, .015, i * .09); }
    g.globalAlpha = 1; }
  // 夜の障子のあかりに、ガ
  if (amb('ga') && akariGlow > .2) { const cx = L.x0 + 36 * S + (W - L.x0) * .32, cy = L.ey + 80 * S, c = 'rgba(232,220,190,.85)';
    g.globalAlpha = Math.min(1, akariGlow);
    for (let i = 0; i < 5; i++) { const x = cx + Math.sin(now * (1.3 + i * .4) + i * 2) * 60 * S, y = cy + Math.cos(now * (1.7 + i * .3) + i) * 40 * S, w = Math.abs(Math.sin(now * 18 + i)) * 4 * S + 1 * S;
      ell(x - w * .6, y, w, 3.4 * S, c); ell(x + w * .6, y, w, 3.4 * S, c); ell(x, y, 1 * S, 3 * S, 'rgba(120,100,80,.9)'); }
    g.globalAlpha = 1; }
  // 生垣の上の、ハクビシン
  if (amb('hakubishin')) { const k = since('hakubishin') / 45, x = lerp(-50 * S, L.x0 - 60 * S, Math.min(1, k)), y = H * .572, a = 1 - ss(1, 1.1, k);
    if (a > .45 && inView(x, 20)) shown('hakubishin');
    if (a > 0) { const fur = day2(['#6a6066', '#4a4656', '#2e2c3c']), st = Math.sin(now * 5) * 2 * S;
      g.globalAlpha = a; g.strokeStyle = fur; g.lineWidth = 2.4 * S; for (const [lx, d] of [[-8, 1], [-4, -1], [6, -1], [10, 1]]) line(x + lx * S, y - 6 * S, x + lx * S + st * d, y);
      g.lineWidth = 4 * S; g.beginPath(); g.moveTo(x - 12 * S, y - 9 * S); g.quadraticCurveTo(x - 30 * S, y - 10 * S, x - 38 * S, y - 2 * S); g.stroke();
      ell(x, y - 9 * S, 14 * S, 5.5 * S, fur); circ(x + 15 * S, y - 11 * S, 5 * S, fur);
      g.strokeStyle = day2(['#f0ece6', '#9a98b0', '#6a6a86']); g.lineWidth = 1.6 * S; line(x + 14 * S, y - 16 * S, x + 19 * S, y - 9 * S);
      circ(x + 17 * S, y - 12 * S, 1.3 * S, `rgba(255,240,190,${.5 + night * .5})`); g.globalAlpha = 1; } }
}

function umibe3(dt, live, night) {
  // トビウオ
  if (amb('tobiuo') && ph < 170) { const t = since('tobiuo'), cyc = Math.floor(t / 8), u = (t - cyc * 8) / 2.4;
    if (t < 80 && u < 1) { const x = W * (.15 + .4 * hh(cyc + 2)) + u * 150 * S, base = L.hz + (L.shore(x) - L.hz) * .3, y = base - Math.sin(u * Math.PI) * 12 * S, c = day2(['#7a9ab8', '#4a5070', '#141a30']);
      if (u > .1 && u < .9 && inView(x, 7)) shown('tobiuo');
      ell(x, y, 6 * S, 1.8 * S, c); g.fillStyle = rgba('#d8eaf8', .7 - night * .4); g.beginPath(); g.moveTo(x + 1 * S, y); g.lineTo(x - 4 * S, y - 6 * S); g.lineTo(x - 5 * S, y); g.lineTo(x - 4 * S, y + 5 * S); g.fill();
      for (const sx of [W * (.15 + .4 * hh(cyc + 2)), W * (.15 + .4 * hh(cyc + 2)) + 150 * S]) { const sp = 1 - Math.min(1, Math.abs(x - sx) / (12 * S)); if (sp > 0) circ(sx, base, 3 * S * sp, `rgba(255,255,255,${.6 * sp})`); } } }
  // ウミガメの子どもたち：夜、海へ
  if (amb('umigame')) for (let i = 0; i < 6; i++) { const k = ss(0, 70, since('umigame') - i * 3), x0 = W * (.12 + .06 * i) + hh(i) * 20 * S;
    const x = x0 + Math.sin(i + k * 3) * 6 * S, y = lerp(H * .97, L.shore(x) + 10 * S, k), a = ss(0, .05, k) * (1 - ss(.95, 1, k));
    if (a > .5) shown('umigame');
    if (a <= 0) continue; const c = day2(['#5a6a5a', '#4a5468', '#3a4660']), fl = Math.sin(now * 6 + i) * 1.5 * S;
    g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = 1.4 * S; line(x - 4 * S, y - 1 * S, x - 6 * S, y - 3 * S + fl); line(x + 4 * S, y - 1 * S, x + 6 * S, y - 3 * S - fl);
    ell(x, y, 4.4 * S, 3.4 * S, c); circ(x, y - 4.4 * S, 1.8 * S, c); g.globalAlpha = 1; }
}

function mori3(dt, live, night) {
  // カメ：石の上で、ひなたぼっこ
  if (amb('kame') && ph < 180) { const b = brook(.62), x = b.x - b.w - 4 * S, y = b.y + 2 * S, out = kameS.stir > 0 ? 0 : 1, c = day2(['#5a6a3a', '#3a4038', '#141a18']);
    ell(x, y + 3 * S, 16 * S, 6 * S, day2(['#8a8476', '#4a4858', '#16161e']));
    if (out) { ell(x - 11 * S, y - 3 * S, 3.4 * S, 2.4 * S, c); circ(x - 12 * S, y - 4 * S, .8 * S, '#141014'); }
    g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 9 * S, 6 * S, 0, Math.PI, 0); g.fill();
    g.strokeStyle = day2(['#3a4a28', '#22281e', '#0a0e0c']); g.lineWidth = .8 * S; line(x - 3 * S, y - 5 * S, x - 3 * S, y); line(x + 3 * S, y - 5 * S, x + 3 * S, y); }
  // 白いサギ：小川に立つ
  if (amb('shirasagi') && ph < 185) { const b = brook(.28), x = b.x + b.w * .2, y = b.y + 2 * S, t = since('shirasagi'), a = ss(0, 3, t) * (1 - ss(165, 185, ph));
    if (a > .45) shown('shirasagi');
    const strike = sagiS.stir > 0 ? 0 : ss(0, .2, t % 9) * (1 - ss(.7, 1, t % 9)), wht = day2(['#ffffff', '#b8b4cc', '#5a5e80']);
    g.globalAlpha = a; g.strokeStyle = '#2a2420'; g.lineWidth = 1.2 * S; line(x - 1 * S, y - 16 * S, x - 1 * S, y); line(x + 2 * S, y - 16 * S, x + 2 * S, y);
    ell(x, y - 20 * S, 7 * S, 5 * S, wht, -.3);
    const hx = x - 6 * S - strike * 6 * S, hy = y - 38 * S + strike * 26 * S - (sagiS.stir > 0 ? 3 * S : 0);
    g.strokeStyle = wht; g.lineWidth = 2.4 * S; g.beginPath(); g.moveTo(x - 4 * S, y - 22 * S); g.quadraticCurveTo(x - 1 * S, y - 30 * S, hx, hy); g.stroke();
    circ(hx, hy, 2.6 * S, wht); g.strokeStyle = '#e0b040'; g.lineWidth = 1.2 * S; line(hx - 2 * S, hy, hx - 9 * S, hy + 1 * S + strike * 4 * S);
    g.strokeStyle = `rgba(255,255,255,${.4 * (1 - night * .6)})`; g.lineWidth = .8 * S; g.beginPath(); g.ellipse(x, y, 8 * S, 2 * S, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
  // イノシシの親子
  if (amb('inoshishi')) { const k = since('inoshishi') / 38;
    if (k > 0 && k < 1) { const x0 = lerp(-90 * S, W + 120 * S, k), y = L.back + 30 * S;
      if (inView(x0, 50)) shown('inoshishi');
      const boar = day2(['#5a4636', '#3a3036', '#14121a']), piglet = day2(['#a07a50', '#5a4a46', '#1e1a20']), lite = day2(['#d8c09a', '#7a6a70', '#2e2a36']);
      for (let i = -1; i < 3; i++) { const mom = i < 0, x = mom ? x0 : x0 - 34 * S - i * 20 * S, s = mom ? 1 : .45, st = Math.sin(now * (mom ? 7 : 12) + i) * 2.5 * S * s, c = mom ? boar : piglet;
        g.strokeStyle = c; g.lineWidth = 2.4 * S * s; for (const [lx, d] of [[-9, 1], [-5, -1], [6, -1], [10, 1]]) line(x + lx * S * s, y - 6 * S * s, x + lx * S * s + st * d, y);
        ell(x, y - 11 * S * s, 16 * S * s, 9 * S * s, c); ell(x + 15 * S * s, y - 9 * S * s, 8 * S * s, 6 * S * s, c, .3);
        ell(x + 22 * S * s, y - 7 * S * s, 3 * S * s, 3 * S * s, mom ? day2(['#3a2a24', '#2a2026', '#0a080e']) : c);
        circ(x + 16 * S * s, y - 12 * S * s, 1.1 * S * Math.max(s, .7), '#141014');
        if (!mom) { g.strokeStyle = lite; g.lineWidth = 1.4 * S * s; for (let j = -1; j <= 1; j++) line(x - 12 * S * s, y - 12 * S * s + j * 3 * S * s, x + 10 * S * s, y - 12 * S * s + j * 3 * S * s); } } } }
  // サル：木の上から
  if (amb('saru')) { const a = ss(0, 4, since('saru')) * (1 - ss(140, 160, ph));
    if (a > .45) shown('saru');
    if (a > 0) { const x = L.trunk - 48 * S, y = L.branchY - 8 * S, fur = day2(['#8a7058', '#4a4048', '#1a1820']), face = day2(['#e0908a', '#7a5a60', '#2a1e24']), look = saruS.stir > 0;
      g.globalAlpha = a; g.strokeStyle = fur; g.lineWidth = 3 * S; line(x + 6 * S, y - 2 * S, x + 8 * S, y + 22 * S);
      ell(x, y - 12 * S, 10 * S, 13 * S, fur); circ(x - (look ? 0 : 3 * S), y - 29 * S, 8 * S, fur);
      ell(x - (look ? 0 : 5 * S), y - 28 * S, 5 * S, 5.4 * S, face);
      circ(x - (look ? 2 : 7) * S, y - 29 * S, 1 * S, '#141014'); if (look) circ(x + 2 * S, y - 29 * S, 1 * S, '#141014');
      g.lineWidth = 3 * S; line(x - 6 * S, y - 16 * S, x - 4 * S, y - 3 * S); line(x + 6 * S, y - 16 * S, x + 4 * S, y - 3 * S);
      g.globalAlpha = 1; } }
}
