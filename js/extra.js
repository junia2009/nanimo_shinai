// なにもしない ― 雨と虹・たまにおきること・あちこちの小さないきもの

const hh = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }; // いつも同じ、でたらめ
// 雨のつよさ（虹がでる少しまえに、あがっていく）
const rainNow = () => day && has('ame') ? 1 - ss(evOfT('niji') - 24, evOfT('niji') - 6, quiet) : 0;
const since = id => quiet - evOfT(id) + (mode === 'memory' && memoryMoving.has(id) ? memoryTime : 0); // そのできごとから、どれくらいたったか

const owl = {stir: 0}, tentouM = {stir: 0}, yamo = {stir: 0};
function resetMore() {
  deer.st = risu.st = 'away'; deer.stir = risu.stir = 0; kit.next = 0; kit.at = -9; resetLife(); resetWorld();
}
function stirMore() {
  stirLife(); owl.stir = 2; tentouM.stir = 1.6; yamo.stir = 1.2; deer.stir = 3; risu.stir = 1.4;
}

// ---- 虹 ----
function drawNiji(night) {
  if (!amb('niji')) return;
  const a = ss(0, 10, since('niji')) * (1 - ss(150, 185, ph)); if (a <= 0) return;
  if (a > .4) shown('niji');
  const R = Math.min(Math.max(W, H * .75) * .8, H * .8), cx = W * .62, cy = H * .9;
  g.lineWidth = 6.5 * S;
  ['#ff6a6a', '#ffa65a', '#ffe36a', '#7ad67a', '#6ab0ff', '#7a7aff', '#b98aff'].forEach((c, i) => {
    g.strokeStyle = rgba(c, .38 * a * (1 - night)); g.beginPath(); g.arc(cx, cy, R - i * 6 * S, Math.PI * 1.04, Math.PI * 1.96); g.stroke(); });
}

// ---- 空の、たまにしかおきないこと ----
function drawRareSky(dt, night) {
  if (amb('hikoukigumo')) { // 飛行機雲
    const k = since('hikoukigumo') / 45, a = 1 - ss(1, 1.7, k);
    if (a > 0) { const x0 = -.05 * W, xp = lerp(-.05, 1.05, Math.min(1, k)) * W, y0 = H * .16, sl = -.1;
      g.lineCap = 'butt';
      if (a > .4 && xp > W * .06) shown('hikoukigumo');
      for (let i = 0; i < 40; i++) { const x1 = lerp(x0, xp, i / 40), x2 = lerp(x0, xp, (i + 1) / 40), age = (xp - x1) / W * 45;
        g.strokeStyle = `rgba(255,255,255,${a * .7 * clamp(1 - age / 70, 0, 1) * (1 - night * .6)})`; g.lineWidth = (2 + age * .3) * S;
        line(x1, y0 + (x1 - x0) * sl, x2, y0 + (x2 - x0) * sl); }
      g.lineCap = 'round';
      if (k < 1) circ(xp, y0 + (xp - x0) * sl, 1.8 * S, `rgba(255,255,255,${.9 * a})`); }
  }
  if (amb('fusen')) { // 赤い風船
    const k = since('fusen') / 55;
    if (k < 1) { const x = W * (.12 + .3 * k) + Math.sin(now * .8) * 12 * S, y = lerp(H * .66, -.06 * H, k), c = mix(FUSEN_C[day ? vix(day, RARE[1], 3) : 0], '#2a1a28', night * .7);
      if (y < H*.39 && y > 14*S && inView(x, 12)) shown('fusen');
      g.strokeStyle = 'rgba(90,80,80,.6)'; g.lineWidth = 1 * S; g.beginPath(); g.moveTo(x, y + 13 * S);
      for (let i = 1; i <= 8; i++) g.lineTo(x + Math.sin(now * 2 + i * .7) * 2.5 * S, y + 13 * S + i * 4 * S); g.stroke();
      ell(x, y, 10.5 * S, 13 * S, c); circ(x - 3.5 * S, y - 5 * S, 2.8 * S, 'rgba(255,255,255,.45)');
      g.fillStyle = c; g.beginPath(); g.moveTo(x - 2 * S, y + 14.5 * S); g.lineTo(x + 2 * S, y + 14.5 * S); g.lineTo(x, y + 12 * S); g.fill(); }
  }
  if (amb('kikyu')) { // 気球
    const k = since('kikyu') / 80, a = (1 - ss(.92, 1, k)) * ss(0, .04, k) * (1 - ss(190, 225, ph));
    if (a > 0) { const x = lerp(-.06, 1.06, k) * W, y = H * (.27 + .015 * Math.sin(now * .3)), r = 13 * S;
      if (a > .4 && inView(x, 14)) shown('kikyu');
      g.globalAlpha = a; g.save(); g.beginPath(); g.arc(x, y, r, Math.PI * .85, Math.PI * .15); g.lineTo(x + 4 * S, y + r * 1.55); g.lineTo(x - 4 * S, y + r * 1.55); g.closePath(); g.clip();
      for (let i = -3; i <= 3; i++) { g.fillStyle = mix(i % 2 ? '#f2c84a' : '#e0584a', '#1e1a2e', night * .8); g.fillRect(x + i * r * .3 - r * .15, y - r, r * .3, r * 3); }
      g.restore(); g.strokeStyle = mix('#5a4a3a', '#141018', night); g.lineWidth = .8 * S;
      line(x - 4 * S, y + r * 1.55, x - 3 * S, y + r * 1.9); line(x + 4 * S, y + r * 1.55, x + 3 * S, y + r * 1.9);
      g.fillStyle = mix('#7a5a3a', '#141018', night); g.fillRect(x - 3.5 * S, y + r * 1.9, 7 * S, 5 * S); g.globalAlpha = 1; }
  }
}

// ---- ふくろう ----
function drawOwl(dt, x, y) {
  const a = ss(0, 5, since('fukurou')); if (a <= 0) return;
  owl.stir = Math.max(0, owl.stir - dt);
  const body = ramp([[0, '#8a6a4a'], [160, '#5a4a48'], [230, '#3a3040']], ph), face = ramp([[0, '#d8c4a0'], [160, '#8a7e84'], [230, '#5a5468']], ph);
  const tilt = owl.stir > 0 ? Math.sin(owl.stir * 3) * .25 : Math.sin(now * .3) * .05;
  g.globalAlpha = a;
  ell(x, y - 14 * S, 11 * S, 15 * S, body); ell(x, y - 9 * S, 7 * S, 9 * S, face);
  g.strokeStyle = body; g.lineWidth = 1 * S; for (let i = 0; i < 3; i++) line(x - 3 * S + i * 3 * S, y - 12 * S + i % 2 * 3 * S, x - 1.5 * S + i * 3 * S, y - 10 * S + i % 2 * 3 * S);
  g.save(); g.translate(x, y - 28 * S); g.rotate(tilt);
  circ(0, 0, 10 * S, body);
  g.fillStyle = body; g.beginPath(); g.moveTo(-9 * S, -3 * S); g.lineTo(-8 * S, -12 * S); g.lineTo(-3 * S, -7 * S); g.fill();
  g.beginPath(); g.moveTo(9 * S, -3 * S); g.lineTo(8 * S, -12 * S); g.lineTo(3 * S, -7 * S); g.fill();
  ell(0, 1 * S, 8.5 * S, 7 * S, face);
  const blink = (now % 6) < .18 && owl.stir <= 0, big = owl.stir > 0 ? 1.25 : 1;
  for (const s of [-1, 1]) {
    if (blink) { g.strokeStyle = '#2a2020'; g.lineWidth = 1.2 * S; line(s * 5.5 * S, 0, s * 1.5 * S, 0); continue; }
    circ(s * 3.8 * S, 0, 3.4 * S * big, '#f2c040'); circ(s * 3.8 * S, 0, 1.6 * S * big, '#140e10');
    circ(s * 3.8 * S, 0, 6 * S, `rgba(255,220,120,${.12 * ss(160, 230, ph)})`);
  }
  g.fillStyle = '#5a4030'; g.beginPath(); g.moveTo(-1.5 * S, 3 * S); g.lineTo(1.5 * S, 3 * S); g.lineTo(0, 6.5 * S); g.fill();
  g.restore(); g.globalAlpha = 1;
}

// ---- 人より奥のもの ----
function drawBehind(dt, live, night) {
  if (place === 'oka' && amb('fukurou')) drawOwl(dt, L.tx - 52 * S, L.ty - 157 * S);
  if (place === 'engawa' && amb('yamori') && akariGlow > .05) { // 障子にうつる、やもりのかげ
    yamo.stir = Math.max(0, yamo.stir - dt);
    const sx0 = L.x0 + 36 * S, koshi = L.fy - 60 * S, t = since('yamori');
    const x = sx0 + (W - sx0) * .66 + Math.sin(t * .05) * 34 * S, y = L.ey + (koshi - L.ey) * .34 + Math.cos(t * .035) * 24 * S - (1.2 - yamo.stir) * yamo.stir * 30 * S;
    g.save(); g.translate(x, y); g.rotate(Math.sin(t * .05) * .25); g.globalAlpha = akariGlow;
    const c = 'rgba(70,46,24,.5)', wig = Math.sin(t * .8) * 2 * S;
    ell(0, 0, 3.4 * S, 11 * S, c); ell(0, -13 * S, 3.6 * S, 4.6 * S, c);
    g.strokeStyle = c; g.lineWidth = 3 * S; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 9 * S); g.quadraticCurveTo(5 * S + wig, 20 * S, 1 * S, 30 * S); g.stroke();
    g.lineWidth = 1.8 * S;
    for (const [sx, sy] of [[-1, -6], [1, -6], [-1, 6], [1, 6]]) { line(sx * 2 * S, sy * S, sx * 8 * S, (sy - 3 + (sy > 0 ? 6 : 0)) * S); circ(sx * 8.5 * S, (sy - 3 + (sy > 0 ? 6 : 0)) * S, 1.6 * S, c); }
    g.restore(); g.globalAlpha = 1;
  }
  if (place === 'umibe' && amb('iruka')) { // 沖のイルカ
    const t = since('iruka'), env = ss(0, 2, t) * (1 - ss(60, 70, t));
    if (env > 0) for (const off of [0, .35]) { const tt = t - off, cyc = Math.floor(tt / 6), u = (tt - cyc * 6) / 1.4;
      if (u < 0 || u > 1) continue;
      const bx = W * (.28 + .16 * hh(cyc)) + off * 30 * S, x = bx + u * 54 * S, y = L.hz + 5 * S - Math.sin(u * Math.PI) * 24 * S, ang = -Math.cos(u * Math.PI) * .9;
      const c = ramp([[0, '#5a6a80'], [160, '#3a3a58'], [230, '#121630']], ph);
      if (env > .25 && y < L.hz - 4*S) shown('iruka');
      g.globalAlpha = env; g.save(); g.translate(x, y); g.rotate(ang);
      ell(0, 0, 13 * S, 3.6 * S, c); g.fillStyle = c; g.beginPath(); g.moveTo(-2 * S, -3 * S); g.lineTo(2 * S, -8 * S); g.lineTo(4 * S, -2 * S); g.fill();
      g.beginPath(); g.moveTo(-12 * S, 0); g.lineTo(-17 * S, -4 * S); g.lineTo(-17 * S, 4 * S); g.fill(); g.restore();
      for (const sx of [bx, bx + 54 * S]) { const sp = 1 - Math.min(1, Math.abs(x - sx) / (16 * S)); if (sp > 0) for (let i = -2; i <= 2; i++) circ(sx + i * 3 * S, L.hz + 3 * S - sp * (4 - Math.abs(i)) * 2 * S, 1.2 * S, `rgba(255,255,255,${.7 * sp})`); }
      g.globalAlpha = 1; }
  }
}

// ---- 雨の日の、かさ ----
function drawKasa(px, py) {
  const k = ss(.02, .35, rainNow()); if (k <= 0 || place === 'engawa') return;
  const cx = px + 4 * S, cy = py - 94 * S, r = 46 * S, c = ramp([[0, '#4f8fd0'], [160, '#3a4a70'], [230, '#141a30']], ph);
  g.strokeStyle = ramp([[0, '#5a4a3a'], [230, '#141018']], ph); g.lineWidth = 1.8 * S; line(cx, cy - 6 * S, cx - 4 * S, py - 40 * S);
  g.save(); g.translate(cx, cy); g.scale(k, 1); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r, Math.PI, 0);
  for (let i = 4; i > 0; i--) g.quadraticCurveTo(r - (4 - i + .5) * r / 2, -5 * S, r - (4 - i + 1) * r / 2, 0);
  g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1 * S;
  for (const a of [-.5, 0, .5]) line(0, -r, a * r * 1.1, -1 * S);
  g.restore(); circ(cx, cy - r - 1 * S, 2 * S, c);
}

// ---- てまえのもの ----
function drawFront(dt, live, night) {
  if (place === 'oka' && amb('tentou')) { // 草の先の、てんとうむし
    tentouM.stir = Math.max(0, tentouM.stir - dt);
    const a = 1 - ss(160, 200, ph), bx = L.px - 70 * S, by = hill(bx) + 10 * S, sw = Math.sin(now * 1.2) * 3 * S, h = 38 * S;
    const pt = u => [bx + (sw + 4 * S) * u * u, by - h * u];
    g.strokeStyle = pc('grass'); g.lineWidth = 2.4 * S; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + 1 * S, by - h * .6, ...pt(1)); g.stroke();
    if (a > 0) { const u = .1 + .82 * ss(0, 30, since('tentou')), [x, y] = pt(u);
      g.globalAlpha = a;
      if (tentouM.stir > 0) { ell(x - 5 * S, y - 3 * S, 5 * S, 2 * S, 'rgba(255,255,255,.5)', -.6); ell(x + 5 * S, y - 3 * S, 5 * S, 2 * S, 'rgba(255,255,255,.5)', .6); }
      const op = tentouM.stir > 0 ? .5 : 0, red = mix('#e0382a', '#2a1a22', night);
      ell(x - op * 3 * S, y, 3.6 * S, 4.4 * S, red, op); ell(x + op * 3 * S, y, 3.6 * S, 4.4 * S, red, -op);
      circ(x, y - 4.4 * S, 2.2 * S, '#1a1414');
      for (const [ox, oy] of [[-1.6, -1], [1.6, -1], [-1.4, 2], [1.4, 2]]) circ(x + ox * S + Math.sign(ox) * op * 3 * S, y + oy * S, .9 * S, '#1a1414');
      g.globalAlpha = 1; }
  }
  if (amb('shabon')) { // しゃぼん玉
    const t = since('shabon'), env = ss(0, 3, t) * (1 - ss(40, 48, t));
    if (env > 0) for (let i = 0; i < 12; i++) { const v = t * .07 + hh(i), life = v % 1, cyc = Math.floor(v);
      const x = W * (-.02 + life * .6) + Math.sin(now * .9 + i) * 20 * S, y = H * (.64 - life * .32) + (hh(i + cyc * 7) - .5) * H * .16 + Math.sin(now * 1.3 + i * 2) * 10 * S;
      const r = (4 + hh(i * 3 + cyc) * 8) * S, a = env * Math.sin(life * Math.PI) * (1 - night * .5);
      if (a > .4 && inView(x, 10)) shown('shabon');
      g.lineWidth = 1 * S; g.strokeStyle = `rgba(255,255,255,${.55 * a})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
      g.strokeStyle = `rgba(255,150,220,${.35 * a})`; g.beginPath(); g.arc(x, y, r * .82, .4 + now, 1.6 + now); g.stroke();
      g.strokeStyle = `rgba(120,230,255,${.35 * a})`; g.beginPath(); g.arc(x, y, r * .82, 3.2 + now, 4.2 + now); g.stroke();
      circ(x - r * .35, y - r * .35, r * .16, `rgba(255,255,255,${.6 * a})`); }
  }
}

// ---- 雨 ----
function drawRain(dt, night) {
  const rain = Math.max(rainNow(), kitsuneAme()); if (rain <= .01) return;
  const lim = place === 'engawa' ? L.x0 - 30 * S : W, n = Math.round(W * H / 7000 * rain);
  g.strokeStyle = `rgba(${night > .5 ? '150,160,190' : '215,225,240'},${.4 * Math.min(1, rain * 1.5)})`; g.lineWidth = 1 * S; g.beginPath();
  for (let i = 0; i < n; i++) { const yy = (hh(i * 2 + 1) + now * (1.5 + hh(i * 3) * .5)) % 1, y = yy * H * 1.1 - H * .05, base = hh(i) * W * 1.18 - W*.09, drift = clamp(breeze.at(base,.08)*.12 - .025,-.1,.1), x = base + yy * H * drift;
    if (x > lim || y > L.ground(x) + 30 * S) continue; g.moveTo(x, y); g.lineTo(x + drift*15*S, y + 15*S); }
  g.stroke();
  g.strokeStyle = `rgba(230,236,250,${.45 * rain * (1 - night * .5)})`; g.lineWidth = .9 * S; // 波紋
  for (let i = 0; i < 18; i++) { const v = now * .9 + hh(i + 50), k = v % 1, c = Math.floor(v), x = hh(i * 7 + c * 13) * lim;
    const gy = L.ground(x), y = gy + 12 * S + hh(i * 5 + c * 3) * Math.max(0, H - gy - 24 * S);
    g.globalAlpha = 1 - k; g.beginPath(); g.ellipse(x, y, k * 10 * S, k * 3.2 * S, 0, 0, 7); g.stroke(); }
  g.globalAlpha = 1;
}
