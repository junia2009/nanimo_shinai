// なにもしない ― もり：小川と、こもれびと、森のいきもの

const deer = {st: 'away', x: 0, stir: 0, up: 0}, risu = {st: 'away', t: 0, stir: 0}, kit = {next: 0, at: -9};

// 小川の流れ（t: 0 が奥、1 がてまえ）
const brook = t => ({x: W * (.5 - .42 * t) + Math.sin(t * 5.5) * W * .06, y: L.back + 2 * S + t * (H - L.back + 20 * S), w: (5 + 105 * t * t) * S});

function conifer(x, base, h, col, snow) { // 針葉樹：三段のとんがり
  const w = h * .3, yk = k => base - h + h * k / 3.4;
  g.fillStyle = col; g.beginPath(); g.moveTo(x, base - h);
  for (let k = 1; k <= 3; k++) { g.lineTo(x + w * k / 3, yk(k)); if (k < 3) g.lineTo(x + w * k / 3 * .45, yk(k)); }
  g.lineTo(x + w * .1, base + 6 * S); g.lineTo(x - w * .1, base + 6 * S);
  for (let k = 3; k >= 1; k--) { g.lineTo(x - w * k / 3, yk(k)); if (k > 1) g.lineTo(x - w * (k - 1) / 3 * .45, yk(k - 1)); }
  g.fill();
  if (snow) { g.fillStyle = snow; for (let k = 1; k <= 3; k++) { const top = k === 1 ? base - h : yk(k - 1) - h * .04, wk = w * k / 3;
    g.beginPath(); g.moveTo(x, top); g.lineTo(x + wk * .7, yk(k) - h * .05); g.lineTo(x - wk * .7, yk(k) - h * .05); g.fill(); } }
}

function drawMori(dt, live, night) {
  const back = L.back, fuyu = season === 'fuyu', tr = L.trunk, by = L.branchY;
  const snowC = fuyu ? ramp([[0, '#ffffff'], [100, '#f6e4e2'], [160, '#a2a6c8'], [230, '#5a6288']], ph) : null;
  // 奥の針葉樹
  for (const layer of [0, 1]) { const step = (layer ? 52 : 36) * S, col = r4(layer ? MORI.conif2 : MORI.conif);
    g.fillStyle = col; g.fillRect(0, back - (layer ? 30 : 50) * S, W, 60 * S);
    for (let i = -1; i < W / step + 1; i++) conifer(i * step + hh(i * 3 + layer * 99) * step * .6, back - (layer ? 6 : 26) * S,
      (layer ? 200 : 160) * S * (.7 + hh(i * 7 + layer * 55) * .6), col, snowC); }
  drawFlyers(dt, live);
  // まんなかの木々
  const bark = r4(MORI.bark), step = 120 * S;
  for (let i = -1; i < W / step + 1; i++) { const x = (i + .5) * step + (hh(i + 11) - .5) * step * .5, top = back - (110 + hh(i + 31) * 50) * S;
    g.fillStyle = bark; g.fillRect(x - 5 * S, top, 10 * S, back - top + 8 * S);
    if (fuyu) { g.strokeStyle = bark; g.lineCap = 'round'; bareTree(x, top + 10 * S, 44 * S, -Math.PI / 2 - .2 + hh(i) * .4, 4, 5 * S); continue; }
    const cols = MORI.crown[season], c1 = r4(cols[Math.floor(hh(i + 7) * cols.length)]), c2 = r4(cols[1]);
    const sw = Math.sin(now * .5 + i) * 1.5 * S;
    for (const [ox, oy, r] of [[-38, 8, 40], [36, 4, 42], [0, -26, 50], [-14, 22, 34], [20, 26, 36]]) circ(x + ox * S + sw, top + oy * S, r * S, c1);
    for (const [ox, oy, r] of [[-30, -4, 22], [18, -32, 26], [38, -4, 18]]) circ(x + ox * S + sw, top + oy * S, r * S, c2);
  }
  // 地面
  const fl = fuyu ? [P.hillT, P.hillB] : MORI.floor[season], fg = g.createLinearGradient(0, back, 0, H);
  fg.addColorStop(0, r4(fl[0])); fg.addColorStop(1, r4(fl[1]));
  g.fillStyle = fg; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, back + Math.sin(x / W * 7) * 3 * S);
  g.lineTo(W, H); g.fill();
  if (!fuyu) { g.strokeStyle = r4(MORI.floor[season][1]); g.lineWidth = 1.5 * S; // 下草
    for (let i = 0; i < 46; i++) { const x = hh(i + 70) * W, y = back + 16 * S + hh(i + 90) ** .7 * (H - back - 20 * S), k = .5 + (y - back) / (H - back), sw = Math.sin(now * 1.1 + i) * 2 * S * (1 + gust * 2) + gust * 5 * S;
      for (let j = -2; j <= 2; j++) line(x + j * 3 * S * k, y, x + j * 6 * S * k + sw, y - (12 - Math.abs(j) * 3) * S * k); } }
  // 雪の上の、ちいさな足あと
  if (amb('ashiato')) { g.fillStyle = `rgba(110,120,160,${.35 * ss(0, 4, since('ashiato'))})`;
    for (let i = 0; i < 22; i++) { const t = i / 22, x = lerp(W * .98, W * .62, t) + Math.sin(t * 7) * 16 * S, y = lerp(H * .96, back + 20 * S, t ** .8) + (i % 2 ? 4 : -4) * S * (1 - t * .6);
      const k = 1 - t * .55; ell(x, y, 2.8 * S * k, 1.6 * S * k, g.fillStyle); ell(x - 2 * S * k, y - 2.6 * S * k, 1.6 * S * k, 1 * S * k, g.fillStyle); } }
  // 小川
  const water = g.createLinearGradient(0, back, 0, H); water.addColorStop(0, r4(MORI.water)); water.addColorStop(1, r4(MORI.water2));
  g.fillStyle = water; g.beginPath();
  for (let i = 0; i <= 24; i++) { const b = brook(i / 24); g.lineTo(b.x - b.w, b.y); }
  for (let i = 24; i >= 0; i--) { const b = brook(i / 24); g.lineTo(b.x + b.w, b.y); }
  g.fill();
  const bankC = ramp([[0, '#8a8476'], [160, '#4a4858'], [230, '#16161e']], ph);
  for (let i = 0; i < 16; i++) { const t = .08 + i / 16 * .9, b = brook(t), s = hh(i + 3) > .5 ? 1 : -1;
    ell(b.x + s * b.w * (1.02 + hh(i) * .1), b.y, (3 + t * 12) * S, (1.5 + t * 5) * S, bankC); }
  for (let i = 0; i < 28; i++) { const t = (hh(i) + now * .045 * (.6 + hh(i + 9))) % 1, b = brook(t), x = b.x + (hh(i + 5) - .5) * b.w * 1.4;
    g.fillStyle = `rgba(255,255,255,${.55 * Math.sin(t * Math.PI) * (1 - night * .7)})`; g.fillRect(x, b.y, (3 + 10 * t) * S, 1.2 * S); }
  if (night > .3) { const mb = brook(.55); g.fillStyle = `rgba(255,244,204,${.25 * ss(180, 280, ph)})`; // 月のうつりこみ
    for (let i = 0; i < 4; i++) g.fillRect(mb.x - mb.w * .3 + Math.sin(now * 2 + i) * 4 * S, mb.y + i * 6 * S, mb.w * .6, 1.5 * S); }
  // しか：小川の、むこうぎわ
  drawDeer(dt, live);
  // 木もれ日
  if (amb('komorebi')) { const a = (1 - ss(70, 120, ph)) * (1 - rainNow()) * (mode === 'title' ? 1 : ss(5, 10, quiet));
    if (a > 0) { g.fillStyle = `rgba(255,250,214,${.1 * a})`;
      for (let i = 0; i < 5; i++) { const x = W * (.06 + i * .2) + Math.sin(now * .25 + i) * 10 * S, w = (14 + hh(i) * 16) * S, bot = H * .95, dx = (bot - 0) * .35;
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + dx + w * 3, bot); g.lineTo(x + dx, bot); g.fill(); }
      for (let i = 0; i < 16; i++) { const x = hh(i) * W, y = back + 14 * S + hh(i + 20) * (H - back - 24 * S), f = .6 + .4 * Math.sin(now * 1.3 + i * 2);
        ell(x, y, (10 + hh(i + 4) * 10) * S, (3 + hh(i + 4) * 3) * S, `rgba(255,245,190,${.22 * a * f})`); } } }
  // てまえの大きな木と枝
  const gt = L.ground(tr);
  g.fillStyle = bark; g.beginPath(); g.moveTo(tr - 30 * S, -10); g.lineTo(tr + 30 * S, -10); g.lineTo(tr + 34 * S, gt - 10 * S);
  g.quadraticCurveTo(tr + 40 * S, gt + 4 * S, tr + 58 * S, gt + 8 * S); g.lineTo(tr - 56 * S, gt + 8 * S); g.quadraticCurveTo(tr - 38 * S, gt + 2 * S, tr - 32 * S, gt - 12 * S); g.fill();
  g.beginPath(); g.moveTo(tr - 20 * S, by - 9 * S); g.quadraticCurveTo(tr - 90 * S, by - 6 * S, tr - 184 * S, by - 17 * S); g.lineTo(tr - 182 * S, by - 11 * S);
  g.quadraticCurveTo(tr - 90 * S, by + 5 * S, tr - 20 * S, by + 15 * S); g.fill();
  g.strokeStyle = ramp([[0, '#3e2e22'], [230, '#06060a']], ph); g.lineWidth = 1.6 * S;
  for (let i = 0; i < 6; i++) { const x = tr - 20 * S + i * 8 * S; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y < gt; y += 30 * S) g.lineTo(x + Math.sin(y / (40 * S) + i) * 2 * S, y); g.stroke(); }
  if (fuyu) { g.strokeStyle = snowC; g.lineWidth = 4 * S; g.beginPath(); g.moveTo(tr - 26 * S, by - 10 * S); g.quadraticCurveTo(tr - 90 * S, by - 8 * S, tr - 182 * S, by - 18 * S); g.stroke(); }
  else { for (const [ox, oy, r] of [[-20, 12, 6], [12, 30, 7], [-8, 58, 5]]) ell(tr + ox * S, gt - oy * S, r * S, r * 1.6 * S, ramp([[0, '#6a9a48'], [230, '#0c1612']], ph)); // こけ
    const c1 = r4(MORI.crown[season][0]), c2 = r4(MORI.crown[season][1]), sw = Math.sin(now * .6) * 2 * S;
    for (const [ox, oy, r] of [[-90, 0, 70], [-10, -20, 90], [70, 10, 70], [-160, -30, 60], [-204, by / S - 30, 22], [-182, by / S - 40, 18]]) circ(tr + ox * S + sw, oy * S, r * S, c1);
    for (const [ox, oy, r] of [[-110, -10, 34], [-30, -30, 44], [50, -6, 30], [-200, by / S - 36, 11]]) circ(tr + ox * S + sw, oy * S, r * S, c2); }
  // 切り株（すわっているところ）
  const sx = L.px + 6 * S, st = L.py, sg = L.ground(sx), wood = ramp([[0, '#8a6444'], [160, '#4a3a3a'], [230, '#16121a']], ph);
  g.fillStyle = wood; g.fillRect(sx - 28 * S, st, 56 * S, sg - st + 4 * S);
  ell(sx, sg + 4 * S, 34 * S, 6 * S, wood);
  ell(sx, st, 28 * S, 7 * S, ramp([[0, '#d8b888'], [160, '#7a6a6a'], [230, '#2a2430']], ph));
  g.strokeStyle = ramp([[0, '#b08a5a'], [230, '#1e1a22']], ph); g.lineWidth = 1 * S;
  for (const k of [.35, .65]) { g.beginPath(); g.ellipse(sx, st, 28 * S * k, 7 * S * k, 0, 0, 7); g.stroke(); }
  if (fuyu) ell(sx + 16 * S, st - 1 * S, 10 * S, 3 * S, 'rgba(255,255,255,.85)');
  return 0;
}

// ---- しか ----
function drawDeer(dt, live) {
  if (deer.st === 'away' && amb('shika') && live) { deer.st = 'come'; deer.x = -60 * S; }
  if (deer.st === 'away') return;
  const b = brook(.12), target = b.x - b.w - 44 * S, y = b.y + 4 * S, k = 1.05 * S;
  let walk = 0;
  if (deer.st === 'come') { deer.x += 30 * S * dt; walk = 1; if (deer.x >= target) { deer.x = target; deer.st = 'here'; } }
  deer.stir = Math.max(0, deer.stir - dt);
  const want = walk || deer.stir > 0 || Math.sin(now * .4) > .7 ? 1 : 0; // ときどき、顔をあげる
  deer.up = lerp(deer.up, want, Math.min(1, dt * 3));
  const x = deer.x, fur = ramp([[0, season === 'fuyu' ? '#8a6a52' : '#b07a44'], [160, '#5a4440'], [230, '#1e1a24']], ph), pale = ramp([[0, '#f2e6d2'], [230, '#4a4658']], ph);
  const st = walk ? Math.sin(now * 6) * 4 * k : 0;
  g.strokeStyle = fur; g.lineWidth = 3 * k; g.lineCap = 'round';
  for (const [lx, d] of [[-14, 1], [-8, -1], [10, -1], [16, 1]]) line(x + lx * k, y - 26 * k, x + lx * k + st * d, y);
  ell(x, y - 32 * k, 23 * k, 11 * k, fur);
  if (season !== 'fuyu') for (let i = 0; i < 6; i++) circ(x - 10 * k + i * 4.5 * k, y - 36 * k + (i % 2) * 4 * k, 1.2 * k, pale);
  ell(x + 22 * k, y - 36 * k, 4 * k, 3 * k, pale);
  const u = deer.up, hx = lerp(x - 34 * k, x - 30 * k, u), hy = lerp(y - 10 * k, y - 64 * k, u);
  g.lineWidth = 7 * k; line(x - 16 * k, y - 36 * k, hx + 4 * k, hy + 4 * k);
  ell(hx, hy, 8 * k, 5 * k, fur, lerp(1.1, -.3, u));
  ell(hx + 5 * k, hy - 6 * k, 2.4 * k, 5 * k, fur, .5); ell(hx + 1 * k, hy - 7 * k, 2.4 * k, 5 * k, fur, -.2);
  circ(hx - 2 * k, hy - 1 * k, 1.1 * k, '#141014');
}

// ---- てまえ：きのこ・りす・カブトムシ・キツツキ・ふくろう ----
function drawMoriFront(dt, live, night) {
  const tr = L.trunk, gt = L.ground(tr);
  const R = S * 1.4;
  if (amb('kinoko')) for (const [ox, s] of [[-46, 1], [-60, .7], [-34, .6]]) {
    const x = tr + ox * R, y = gt + 6 * R, h = 10 * R * s, cap = mix('#c0582e', '#1a1418', night * .8);
    g.fillStyle = ramp([[0, '#f0e6d2'], [230, '#3a3848']], ph); g.fillRect(x - 2 * R * s, y - h, 4 * R * s, h);
    g.fillStyle = cap; g.beginPath(); g.ellipse(x, y - h, 8 * R * s, 6 * R * s, 0, Math.PI, 0); g.fill();
    circ(x - 3 * R * s, y - h - 3 * R * s, 1.2 * R * s, 'rgba(255,255,255,.7)'); circ(x + 3 * R * s, y - h - 2 * R * s, 1 * R * s, 'rgba(255,255,255,.7)'); }
  // りす：みきをおりてきて、どんぐりをかじる
  if (risu.st === 'away' && amb('risu') && live) { risu.st = 'come'; risu.t = 0; }
  if (risu.st !== 'away') {
    risu.stir = Math.max(0, risu.stir - dt);
    const fur = ramp([[0, '#b8683a'], [160, '#6a4440'], [230, '#221a20']], ph), belly = ramp([[0, '#f0dcc0'], [230, '#4a4250']], ph);
    if (risu.st === 'come') { risu.t += dt / 5; const k = ss(0, 1, risu.t), x = tr - 30 * R, y = lerp(H * .18, gt - 14 * R, k);
      ell(x, y, 5 * R, 8 * R, fur); circ(x, y + 9 * R, 4.5 * R, fur); ell(x + 1 * R, y - 13 * R, 4 * R, 9 * R, fur, .3);
      if (risu.t >= 1) risu.st = 'sit'; }
    else { const x = tr - 76 * R, y = gt + 4 * R, flick = Math.sin(Math.min(1, risu.stir / 1.4) * Math.PI) * .6, nib = Math.sin(now * 14) > .3 && Math.sin(now * .7) > 0 ? 1 * R : 0;
      ell(x + 9 * R, y - 16 * R, 6 * R, 12 * R, fur, .35 + flick); circ(x + 13 * R + flick * 4 * R, y - 27 * R, 5 * R, fur);
      ell(x, y - 9 * R, 6.5 * R, 9 * R, fur); ell(x - 1.5 * R, y - 8 * R, 3.5 * R, 6 * R, belly);
      circ(x - 3 * R, y - 20 * R - nib, 5 * R, fur); ell(x - 1 * R, y - 26 * R - nib, 1.6 * R, 3 * R, fur);
      circ(x - 5.5 * R, y - 21 * R - nib, 1 * R, '#141014');
      ell(x - 6 * R, y - 13 * R, 2.6 * R, 3.2 * R, mix('#8a5a2a', '#141014', night * .7)); ell(x - 6 * R, y - 15.5 * R, 2.8 * R, 1.4 * R, mix('#5a3a1e', '#141014', night * .7)); }
  }
  // カブトムシ：夜の、みきに
  if (amb('kabuto')) { const a = ss(0, 4, since('kabuto')), x = tr - 6 * S, y = H * .56 + Math.sin(since('kabuto') * .03) * 20 * S;
    g.globalAlpha = a; ell(x, y, 6 * S, 9 * S, '#3a2418'); circ(x, y - 10 * S, 3.6 * S, '#2a1a12');
    g.strokeStyle = '#2a1a12'; g.lineWidth = 2 * S; g.beginPath(); g.moveTo(x, y - 12 * S); g.quadraticCurveTo(x, y - 22 * S, x - 4 * S, y - 24 * S); g.stroke();
    g.lineWidth = 1 * S; for (const s of [-1, 1]) for (const d of [-4, 0, 4]) line(x + s * 5 * S, y + d * S, x + s * 10 * S, y + d * S + 3 * S);
    ell(x - 2 * S, y - 3 * S, 1.6 * S, 4 * S, 'rgba(255,240,210,.35)', -.2); line(x, y - 7 * S, x, y + 8 * S); g.globalAlpha = 1; }
  // キツツキ：ときどき、コココココ
  if (amb('kitsutsuki')) { const a = (mode === 'title' ? 1 : ss(0, 3, since('kitsutsuki'))) * (1 - ss(140, 165, ph));
    if (live && ph < 150 && now > kit.next) { kit.next = now + rnd(9, 18); kit.at = now; sfx.drum(); }
    if (a > 0) { const peck = now - kit.at < .7 ? Math.abs(Math.sin(now * 55)) * 3 * S : 0, x = tr + 31 * S, y = H * .48;
      g.globalAlpha = a; ell(x + 4 * S, y, 5 * S, 10 * S, '#2a2626'); ell(x + 5 * S, y + 2 * S, 3 * S, 6 * S, '#f0ece0');
      g.strokeStyle = '#2a2626'; g.lineWidth = 2 * S; line(x + 4 * S, y + 8 * S, x + 1 * S, y + 15 * S);
      const hx = x + 1 * S - peck, hy = y - 11 * S; circ(hx, hy, 4.2 * S, '#2a2626'); circ(hx + 1 * S, hy - 2.6 * S, 2.4 * S, '#d83a2a');
      g.fillStyle = '#5a4a3a'; g.beginPath(); g.moveTo(hx - 3 * S, hy - 1 * S); g.lineTo(hx - 8 * S, hy); g.lineTo(hx - 3 * S, hy + 1 * S); g.fill();
      circ(hx - 1 * S, hy - 1 * S, .9 * S, '#fff'); g.globalAlpha = 1; } }
  if (amb('fukurou')) drawOwl(dt, L.owl[0], L.owl[1]);
}
