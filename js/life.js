// なにもしない ― 動く自然と、いきもののパターン

let playStart = -99, openDone = true, gust = 0, gustNext = 0, flashAt = -9, flashNext = 0, yawnAt = 0, yawnT = -9;
const fox = {st: 'away', x: 0, look: 0}, suzu = {stir: 0}, yado = {stir: 0}, bee = {stir: 0};
function resetLife() { resetAnimals(); gust = 0; gustNext = 0; flashAt = -9; flashNext = 0; yawnAt = 0; yawnT = -9; fox.st = 'away'; }
function stirLife() {
  stirAnimals();
  suzu.stir = 1.6; yado.stir = 3; bee.stir = 1.5;
  if (fox.st === 'walk' && fox.x > 0 && fox.x < W) { fox.st = 'look'; fox.look = Math.max(fox.look, 3); } // キツネは、ぴたっと止まってこっちを見る
}
const env = (id, a, b, c, d) => ss(a, b, since(id)) * (1 - ss(c, d, since(id))); // あらわれて、きえる
// 大きな波（うみべ）：ときどき、ぐっとよせる
const surgeNow = () => { if (!amb('oonami')) return 0; const k = (since('oonami') % 17) / 17; return k < .3 ? Math.sin(k / .3 * Math.PI) : 0; };
// ねこのあくび
const yawnNow = () => { const k = (now - yawnT) / 1.8; return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };

// 鳥のシルエット
function wingBird(x, y, w, flap, c, lw = 2) {
  g.strokeStyle = c; g.lineWidth = lw * S; g.lineCap = 'round'; g.beginPath();
  g.moveTo(x - w, y + flap); g.quadraticCurveTo(x - w * .4, y - 2 * S, x, y); g.quadraticCurveTo(x + w * .4, y - 2 * S, x + w, y + flap); g.stroke();
}

// ---- 空 ----
function drawSkyLife(dt, live, night) {
  // 夏の大三角
  const tri = amb('daisankaku') ? ss(350, 380, ph) : 0;
  if (tri > .35) shown('daisankaku');
  if (tri > 0) { const st = [[.62, .12, '#eaf2ff'], [.78, .2, '#f6f2ff'], [.57, .33, '#fff6e6']].map(([x, y, c]) => [W * x, H * y, c]);
    g.strokeStyle = `rgba(200,210,255,${.12 * tri})`; g.lineWidth = 1 * S; g.beginPath(); st.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.stroke();
    for (const [x, y, c] of st) { const tw = .8 + .2 * Math.sin(now * 2.2 + x); circ(x, y, 8 * S, `rgba(255,255,240,${.1 * tri})`); circ(x, y, 2.6 * S * tw, rgba(c, tri)); } }
  // 入道雲のなかの、いなびかり
  if (amb('inazuma') && ph > 125 && ph < 215) {
    if (live && now > flashNext) { flashNext = now + rnd(6, 13); flashAt = now; sfx.rumble(); }
    const t = now - flashAt, f = t < 0 ? 0 : Math.exp(-t * 7) + (t > .18 ? Math.exp(-(t - .18) * 9) * .7 : 0);
    if (f > .35) shown('inazuma');
    if (f > .02) { const bx = W * .14, by = (place === 'umibe' ? L.hz : H * .6) - 130 * S, gr = g.createRadialGradient(bx, by, 0, bx, by, 220 * S);
      gr.addColorStop(0, `rgba(255,250,235,${.6 * f})`); gr.addColorStop(1, 'rgba(255,250,235,0)'); g.fillStyle = gr; g.fillRect(bx - 220 * S, by - 220 * S, 440 * S, 440 * S);
      g.fillStyle = `rgba(230,235,255,${.06 * f})`; g.fillRect(0, 0, W, H); } }
  // トンビ：わをかく
  if (amb('tonbi')) { const a = ss(0, 4, since('tonbi')) * (1 - ss(150, 175, ph));
    if (a > .45) shown('tonbi');
    if (a > 0) { g.globalAlpha = a; const an = now * .22, x = W * .6 + Math.cos(an) * 90 * S, y = H * .18 + Math.sin(an) * 26 * S, c = ramp([[0, '#5a4a40'], [160, '#2a2230']], ph);
      wingBird(x, y, 20 * S, Math.sin(now * .9) * 1.5 * S, c, 3); g.fillStyle = c; g.beginPath(); g.moveTo(x - 2 * S, y); g.lineTo(x + 2 * S, y); g.lineTo(x + 3 * S, y + 7 * S); g.lineTo(x - 3 * S, y + 7 * S); g.fill();
      g.globalAlpha = 1; } }
  // ムクドリの大群：ひとつのいきものみたいに、うねる
  if (amb('mukudori')) { const k = since('mukudori') / 55, a = ss(0, .08, k) * (1 - ss(.9, 1, k));
    if (a > 0 && k < 1) { const cx = lerp(1.2, -.2, k) * W, cy = H * .26 + Math.sin(now * .4) * 20 * S, R = 80 * S * (1 + .25 * Math.sin(now * .7));
      if (a > .4 && inView(cx, 5)) shown('mukudori');
      g.fillStyle = rgba('#241e2a', .85 * a);
      for (let i = 0; i < 90; i++) { const p = hh(i) * 6.3, q = hh(i + 200), an = p + now * (.5 + q * .5) * (i % 2 ? 1 : -1);
        const x = cx + Math.cos(an) * R * (.3 + q * .7) * (1 + .4 * Math.sin(now * .6 + q * 3)), y = cy + Math.sin(an * 1.3) * R * .4 * (.4 + q * .6);
        g.fillRect(x, y, 2.2 * S, 1.4 * S); } } }
  drawAnimalsSky(dt, live, night);
  // 白鳥：V字にならんで
  if (amb('hakucho')) { const k = since('hakucho') / 45;
    if (k > 0 && k < 1) { const c = ramp([[0, '#ffffff'], [160, '#c8c4dc'], [230, '#6a6e90']], ph);
      for (let i = 0; i < 5; i++) { const d = Math.abs(i - 2), x = lerp(-.15, 1.15, k) * W - d * 34 * S, y = H * .2 + (i - 2) * 12 * S, f = Math.sin(now * 3 + i) * 5 * S;
        if (inView(x, 14)) shown('hakucho');
        wingBird(x, y, 15 * S, f, c, 3); g.strokeStyle = c; g.lineWidth = 2.4 * S; line(x, y - 1 * S, x + 14 * S, y - 3 * S); circ(x + 15 * S, y - 3 * S, 1.8 * S, c); } } }
}

// ---- 地面 ----
function drawGroundLife(dt, live, night) {
  // 雲のかげ：地面をすべっていく
  if (amb('kumokage') && place !== 'engawa') { const a = (1 - ss(80, 120, ph)) * ss(0, 4, since('kumokage'));
    if (a > .35) shown('kumokage');
    if (a > 0) { g.save(); g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, place === 'mori' ? L.back : L.ground(x)); g.lineTo(W, H); g.clip();
      for (const off of [0, .9]) { const x = ((since('kumokage') / 50 + off) % 1.8 - .4) * W; ell(x, H * .88, W * .3, H * .12, `rgba(20,30,50,${.13 * a})`); }
      g.restore(); } }
  // 夜の霧（もり）
  if (amb('kiri')) { const f = ss(0, 15, since('kiri'));
    if (f > .3) shown('kiri');
    for (let i = 0; i < 6; i++) { const y = L.back - 30 * S + i * 26 * S, sp = (6 + i * 3) * S, x0 = (now * sp + hh(i) * W) % (W * .8);
      for (let k = -1; k < 3; k++) ell(x0 + k * W * .8, y, W * .3, 14 * S, `rgba(200,206,225,${.09 * f})`); } }
  if (place === 'mori') drawStream(dt, live, night);
  // キツネ（おか・もり）
  if (fox.st === 'away' && amb('kitsune') && live) { fox.st = 'walk'; fox.dir = dirOf('kitsune'); fox.x = fox.dir < 0 ? W + 40 * S : -40 * S; fox.look = 0; }
  if (fox.st !== 'away' && fox.st !== 'gone') { const fd = fox.dir || -1;
    if (fox.st === 'walk') { fox.x += fd * 42 * S * dt; if ((fd < 0 ? fox.x < W * .4 : fox.x > Math.max(W * .2, L.px - 140 * S)) && fox.look === 0) { fox.st = 'look'; fox.look = 5; } if (fd < 0 ? fox.x < -60 * S : fox.x > W + 60 * S) fox.st = 'gone'; }
    else { fox.look -= dt; if (fox.look <= 0) { fox.st = 'walk'; fox.look = -1; } }
    const x = fox.x, y = place === 'mori' ? L.back + 34 * S : hill(x) + 2 * S, k = place === 'mori' ? .85 * S : S, walk = fox.st === 'walk';
    g.save(); if (fd > 0) { g.translate(x * 2, 0); g.scale(-1, 1); } // 右へいく日は、右むき
    const fur = ramp([[0, '#d8803a'], [160, '#7a4a3a'], [230, '#2a1e24']], ph), wht = ramp([[0, '#f6efe2'], [230, '#4a4a60']], ph), st = walk ? Math.sin(now * 9) * 3 * k : 0;
    g.strokeStyle = ramp([[0, '#3a2a22'], [230, '#0c0a10']], ph); g.lineWidth = 2.4 * k;
    for (const [lx, d] of [[-9, 1], [-5, -1], [8, -1], [12, 1]]) line(x + lx * k, y - 9 * k, x + lx * k + st * d, y);
    ell(x + 22 * k, y - 15 * k, 15 * k, 6 * k, fur, -.35); ell(x + 34 * k, y - 21 * k, 5 * k, 3.5 * k, wht, -.35); // しっぽ
    ell(x, y - 14 * k, 15 * k, 7 * k, fur);
    const look = fox.st === 'look', hx = x - 15 * k, hy = y - 21 * k;
    circ(hx, hy, 6.5 * k, fur);
    g.fillStyle = fur; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 2 * k - 3 * k, hy - 4 * k); g.lineTo(hx + s * 3 * k, hy - 13 * k); g.lineTo(hx + s * 2 * k + 3 * k, hy - 4 * k); g.fill(); }
    if (look) { ell(hx, hy + 3 * k, 4 * k, 3 * k, wht); circ(hx - 2.4 * k, hy - 1 * k, 1.1 * k, '#141014'); circ(hx + 2.4 * k, hy - 1 * k, 1.1 * k, '#141014'); circ(hx, hy + 2.6 * k, 1 * k, '#141014'); }
    else { g.fillStyle = fur; g.beginPath(); g.moveTo(hx - 2 * k, hy - 3 * k); g.lineTo(hx - 13 * k, hy + 2 * k); g.lineTo(hx - 1 * k, hy + 5 * k); g.fill(); ell(hx - 5 * k, hy + 3 * k, 5 * k, 1.6 * k, wht);
      circ(hx - 3 * k, hy - 1 * k, 1 * k, '#141014'); }
    g.restore();
  }
  // いぬ：とおくをかけていく
  if (amb('inu')) { const t = since('inu');
    if (t > 0 && t < 13) { const x = lerp(-40, W + 40, t / 13), k = .75 * S, b = Math.abs(Math.sin(t * 9)) * 4 * k;
      const y = (place === 'umibe' ? L.shore(x) + 26 * S : L.ground(x) + 10 * S) - b, c = ramp([[0, '#c8803a'], [160, '#6a4a40'], [230, '#221a20']], ph), w = ramp([[0, '#f6efe2'], [230, '#4a4a60']], ph);
      g.strokeStyle = c; g.lineWidth = 3 * k; const st = Math.sin(t * 18) * 5 * k;
      line(x - 9 * k, y - 8 * k, x - 9 * k - st, y + b); line(x + 9 * k, y - 8 * k, x + 9 * k + st, y + b);
      g.beginPath(); g.moveTo(x - 12 * k, y - 12 * k); g.quadraticCurveTo(x - 20 * k, y - 22 * k, x - 14 * k, y - 22 * k); g.stroke();
      ell(x, y - 12 * k, 13 * k, 6 * k, c); ell(x + 2 * k, y - 9 * k, 8 * k, 3 * k, w);
      circ(x + 14 * k, y - 18 * k, 6 * k, c); ell(x + 19 * k, y - 16 * k, 4 * k, 3 * k, w);
      g.fillStyle = c; g.beginPath(); g.moveTo(x + 10 * k, y - 21 * k); g.lineTo(x + 12 * k, y - 29 * k); g.lineTo(x + 15 * k, y - 22 * k); g.fill();
      circ(x + 16 * k, y - 19 * k, 1 * k, '#141014'); } }
  // ヤドカリ（うみべ）
  if (amb('yadokari')) { yado.stir = Math.max(0, yado.stir - dt);
    const x = lerp(L.px - 330 * S, L.px - 100 * S, ss(0, 160, since('yadokari'))), y = L.ground(x) + 26 * S, walk = yado.stir <= 0 && since('yadokari') < 160;
    if (inView(x, 9)) shown('yadokari');
    const sh = ramp([[0, '#e8b48a'], [160, '#7a6070'], [230, '#2a2638']], ph), leg = ramp([[0, '#d0604a'], [230, '#2a1a24']], ph);
    if (yado.stir <= 0) { g.strokeStyle = leg; g.lineWidth = 1.2 * S; const st = walk ? Math.sin(now * 10) * 1.5 * S : 0;
      for (const d of [-1, 0, 1]) line(x + 6 * S, y - 3 * S, x + 11 * S + d * 3 * S + st * d, y);
      circ(x + 10 * S, y - 6 * S, 2 * S, leg); }
    ell(x, y - 6 * S, 9 * S, 7 * S, sh, -.3); g.strokeStyle = ramp([[0, '#b07a5a'], [230, '#1a1622']], ph); g.lineWidth = 1 * S;
    g.beginPath(); for (let a = 0; a < 9; a += .25) { const r = a * .7 * S; g.lineTo(x - 1 * S + Math.cos(a) * r, y - 6 * S + Math.sin(a) * r * .8); } g.stroke(); }
  // 庭のすずめ（えんがわ）
  if (amb('niwasuzume') && ph < 170) { suzu.stir = Math.max(0, suzu.stir - dt);
    const a = ss(0, 3, since('niwasuzume')) * (1 - ss(150, 170, ph)), up = Math.sin(Math.min(1, suzu.stir / 1.6) * Math.PI) * 50 * S;
    if (a > .45) shown('niwasuzume');
    g.globalAlpha = a;
    for (let i = 0; i < 3; i++) { const t = now * .6 + i * 2.1, hop = Math.max(0, Math.sin(t * 3)) > .9 ? 4 * S : 0, peck = Math.sin(t * 1.7) > .6;
      const x = L.x0 - 150 * S + i * 34 * S + Math.sin(t * .4) * 14 * S, y = L.gy + 70 * S + i * 10 * S - hop - up * (1 - i * .2);
      const bc = ramp([[0, '#8a6448'], [160, '#4a3a40'], [230, '#151320']], ph);
      ell(x, y - 5 * S, 6 * S, 4.5 * S, bc); circ(x - 5 * S, y - (peck ? 4 : 9) * S, 3.4 * S, bc); ell(x + 1 * S, y - 3 * S, 3.5 * S, 2.4 * S, ramp([[0, '#efe6d6'], [230, '#2a2a3a']], ph));
      g.fillStyle = '#3a2a22'; g.beginPath(); g.moveTo(x - 8 * S, y - (peck ? 4 : 9) * S); g.lineTo(x - 11 * S, y - (peck ? 2 : 8.5) * S); g.lineTo(x - 8 * S, y - (peck ? 2.5 : 8) * S); g.fill();
      if (up > 2 * S) ell(x + 1 * S, y - 8 * S, 7 * S, 2.6 * S, bc, Math.sin(now * 30) * .9); }
    g.globalAlpha = 1; }
  // アリの行列（おか・なつ）
  if (amb('ari')) { const a = 1 - ss(140, 165, ph), x0 = L.px - 210 * S, span = 170 * S;
    g.fillStyle = rgba('#1e1616', .85 * a);
    for (let i = 0; i < 16; i++) { const x = x0 + ((now * 9 * S + i * span / 16) % span), y = hill(x) + 18 * S + Math.sin(x / (14 * S)) * 2 * S;
      circ(x, y, 1.3 * S, g.fillStyle); circ(x + 2.2 * S, y - .3 * S, 1 * S, g.fillStyle); } }
}

// ---- 小川のいきもの（もり） ----
function drawStream(dt, live, night) {
  // さかなが、はねる
  if (amb('sakana') && ph < 200) { const t = since('sakana'), cyc = Math.floor(t / 9), u = (t - cyc * 9) / .9;
    const b = brook(.35 + .4 * hh(cyc)), sx = b.x + (hh(cyc + 5) - .5) * b.w;
    if (u >= 0 && u < 1) { const x = sx + u * 20 * S, y = b.y - Math.sin(u * Math.PI) * 20 * S;
      if (u > .1 && u < .9) shown('sakana');
      g.save(); g.translate(x, y); g.rotate(-Math.cos(u * Math.PI) * .9); ell(0, 0, 6 * S, 2.2 * S, ramp([[0, '#c8d4dc'], [230, '#3a4060']], ph));
      g.fillStyle = g.fillStyle; g.beginPath(); g.moveTo(-5 * S, 0); g.lineTo(-9 * S, -3 * S); g.lineTo(-9 * S, 3 * S); g.fill(); g.restore(); }
    for (const [ox, k0] of [[0, 0], [20, 1]]) { const k = (u - k0) / 1.6; if (k > 0 && k < 1) { g.strokeStyle = `rgba(255,255,255,${.6 * (1 - k)})`; g.lineWidth = 1 * S;
      g.beginPath(); g.ellipse(sx + ox * S, b.y, k * 14 * S, k * 4 * S, 0, 0, 7); g.stroke(); } } }
  // カモの親子：ながれにのって
  if (amb('kamo')) { const k = since('kamo') / 90;
    if (k > 0 && k < 1) for (let i = 0; i < 3; i++) { const t = .12 + .85 * k - i * .045; if (t < .1) continue;
      const b = brook(t), sc = (.5 + t * 1.1) * (i ? .65 : 1), x = b.x + Math.sin(now * .8 + i) * b.w * .2, y = b.y + Math.sin(now * 2 + i) * .8 * S;
      const c = ramp([[0, '#8a6a4a'], [160, '#4a3e44'], [230, '#16141e']], ph);
      ell(x, y - 3 * S * sc, 9 * S * sc, 4.5 * S * sc, c); circ(x - 7 * S * sc, y - 9 * S * sc, 3.6 * S * sc, i ? c : ramp([[0, '#3a7a5a'], [230, '#0e1a18']], ph));
      g.fillStyle = '#e0a030'; g.beginPath(); g.moveTo(x - 10 * S * sc, y - 9 * S * sc); g.lineTo(x - 14 * S * sc, y - 8 * S * sc); g.lineTo(x - 10 * S * sc, y - 7.5 * S * sc); g.fill();
      g.strokeStyle = `rgba(255,255,255,${.35 * (1 - night * .6)})`; g.lineWidth = .8 * S; line(x + 6 * S * sc, y + 1 * S, x + 18 * S * sc, y + 2 * S); } }
  // カワセミ：青く、すっと
  if (amb('kawasemi') && ph < 160) { const t = since('kawasemi') % 32;
    let x, y, fly = true; const st = brook(.5), px = st.x + st.w + 12 * S, py = st.y - 6 * S;
    if (t < 2) { const k = t / 2, b = brook(1 - k * .5); x = lerp(b.x, px, k); y = lerp(H, py, ss(0, 1, k)) - Math.sin(k * Math.PI) * 20 * S; }
    else if (t < 10) { x = px; y = py; fly = false; }
    else if (t < 12) { const k = (t - 10) / 2, b = brook(.5 - k * .45); x = lerp(px, b.x, k); y = lerp(py, b.y - 10 * S, k); }
    if (x !== undefined) { const c = ramp([[0, '#2a9ad8'], [160, '#2a4a70'], [230, '#0c1630']], ph), o = ramp([[0, '#e8803a'], [230, '#2a1a20']], ph);
      if (fly && y < H - 10*S && inView(x, 10)) shown('kawasemi');
      if (!fly) { ell(px + 2 * S, py + 10 * S, 9 * S, 4 * S, ramp([[0, '#8a8476'], [230, '#16161e']], ph)); }
      ell(x, y, 6 * S, 4 * S, c); ell(x + 1 * S, y + 1.5 * S, 4 * S, 2.4 * S, o); circ(x - 5 * S, y - 3 * S, 3.4 * S, c);
      g.fillStyle = '#2a2020'; g.beginPath(); g.moveTo(x - 8 * S, y - 4 * S); g.lineTo(x - 15 * S, y - 3 * S); g.lineTo(x - 8 * S, y - 2 * S); g.fill();
      if (fly) ell(x + 1 * S, y - 3 * S, 7 * S, 2.4 * S, c, Math.sin(now * 40) * .8);
      else { g.fillRect(x + 5 * S, y, 6 * S, 1.6 * S); } } }
}

// ---- てまえ（空をよこぎるもの・風・花） ----
function drawFrontLife(dt, live, night) {
  // はじめの数秒：世界は、もう動いている（風がそよいで、小鳥がよこぎる）
  const op = now - playStart;
  if (live && !openDone && op > 1.2) { openDone = true; gust = Math.max(gust, .7); }
  if (live && op > 1 && op < 11 && ph < 200) { const k = (op - 1) / 10, c = ramp([[0, '#3a3a4a'], [160, '#2a2234'], [230, '#0e0c16']], ph);
    for (let i = 0; i < 2; i++) wingBird(lerp(W + 30, -30, k) + i * 26 * S, H * (.28 + .03 * i) - Math.sin(k * Math.PI) * 30 * S, 8 * S, Math.sin(now * 9 + i * 2) * 4 * S, c, 1.8); }
  // 風：ときどき、さあっと
  if (amb('kaze') && live && now > gustNext) { gustNext = now + rnd(16, 30); gust = 1; for (const f of fall) f.vx += rnd(30, 70) * S; for (const f of fluff) f.vx += rnd(30, 60) * S; }
  if (!amb('kaze') && mode !== 'play') gust = 0;
  gust = Math.max(0, gust - dt * .3);
  if (windK() && live) { gust = Math.max(gust, .32 + .18 * Math.sin(now * .6)); // 風のつよい日
    if (now > gustNext) { gustNext = now + rnd(5, 11); gust = 1; for (const f of fall) f.vx += rnd(30, 70) * S; for (const f of fluff) f.vx += rnd(30, 60) * S; } }
  if (gust > .05) { g.lineCap = 'round'; g.lineWidth = 1.2 * S;
    for (let i = 0; i < 7; i++) { const x = ((now * 420 * S + hh(i) * W * 2) % (W * 1.6)) - W * .3, y = H * (.25 + hh(i + 9) * .55), l = (60 + hh(i + 3) * 80) * S;
      g.strokeStyle = `rgba(255,255,255,${.22 * gust * (1 - night * .6)})`; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * .5, y - 6 * S, x + l, y + Math.sin(i) * 4 * S); g.stroke(); } }
  // 風花：晴れの日の、ちらちら雪
  if (amb('kazahana') && !amb('yuki') && live && fall.length < 40 && Math.random() < dt * 4)
    fall.push({k: 'snow', x: rnd(-.05, 1.05) * W, y: -6, vx: rnd(4, 16) * S, vy: rnd(16, 30) * S, r: rnd(1, 2.2), vr: 0, p: Math.random() * 6});
  // ミツバチ
  if (amb('mitsubachi') && ph < 150) { bee.stir = Math.max(0, bee.stir - dt); const [bx, by] = L.bfly, a = 1 - ss(130, 150, ph);
    g.globalAlpha = a;
    for (let i = 0; i < 3; i++) { const sc = 1 + bee.stir * 30, x = bx + (Math.sin(now * 1.3 + i * 2) * 30 + Math.sin(now * 7 + i) * 5) * S * (1 + bee.stir), y = by + 26 * S + (Math.sin(now * 1.9 + i) * 14 - bee.stir * 20) * S;
      ell(x - 1 * S, y - 3 * S, 2.6 * S, 1.6 * S, 'rgba(255,255,255,.7)', Math.sin(now * 50) * .6); ell(x, y, 3 * S, 2 * S, '#e8b830');
      g.fillStyle = '#2a2020'; g.fillRect(x - .6 * S, y - 2 * S, 1.2 * S, 4 * S); circ(x - 3 * S, y, 1.3 * S, '#2a2020'); }
    g.globalAlpha = 1; }
  // ツバメ：ひくく、すいーっと
  if (amb('tsubame')) { const a = ss(0, 3, since('tsubame')) * (1 - ss(130, 160, ph));
    if (a > 0) { g.globalAlpha = a; const c = ramp([[0, '#1e2840'], [160, '#141828']], ph);
      for (let i = 0; i < 2; i++) { const u = (now * .11 + i * .47) % 1, base = place === 'umibe' ? L.hz - 30 * S : place === 'engawa' ? H * .5 : H * .56;
        const x = lerp(-60, W + 60, u), y = base + Math.sin(u * Math.PI * 2 + i * 2) * H * .09, f = Math.sin(now * 14 + i) * 4 * S, dy = Math.cos(u * Math.PI * 2 + i * 2);
        if (place === 'engawa' && x > L.x0 - 40 * S) continue; // 家のなかは、とばない
        if (a > .45 && inView(x, 12)) shown('tsubame');
        g.save(); g.translate(x, y); g.rotate(-dy * .35);
        g.strokeStyle = c; g.lineWidth = 2.2 * S; g.beginPath(); g.moveTo(-12 * S, -6 * S - f); g.quadraticCurveTo(-4 * S, -2 * S, 0, 0); g.quadraticCurveTo(-4 * S, 2 * S, -12 * S, 6 * S + f); g.stroke();
        ell(0, 0, 6 * S, 2 * S, c); g.lineWidth = 1.2 * S; line(-5 * S, 0, -12 * S, -2.5 * S); line(-5 * S, 0, -12 * S, 2.5 * S); circ(5 * S, 0, 2 * S, c);
        g.restore(); }
      g.globalAlpha = 1; } }
  // コウモリ：夕方、ひらひら
  if (amb('koumori')) { const a = ss(0, 4, since('koumori')) * (1 - ss(235, 260, ph));
    if (a > .45) shown('koumori');
    if (a > 0) { g.globalAlpha = a; const c = ramp([[0, '#2a2230'], [230, '#0a0810']], ph);
      for (let i = 0; i < 3; i++) { const x = W * (.35 + .3 * Math.sin(now * .37 + i * 2)) + Math.sin(now * 2.9 + i * 3) * 30 * S, y = H * (.3 + .08 * Math.sin(now * .53 + i)) + Math.sin(now * 3.7 + i) * 16 * S;
        if (place === 'engawa' && x > L.x0 - 40 * S) continue;
        const f = Math.sin(now * 22 + i) * 5 * S; g.fillStyle = c; g.beginPath(); g.moveTo(x, y);
        for (const s of [-1, 1]) { g.moveTo(x, y); g.lineTo(x + s * 6 * S, y - 3 * S - f); g.lineTo(x + s * 11 * S, y - f * .5); g.lineTo(x + s * 8 * S, y + 1 * S); g.lineTo(x + s * 4 * S, y + 2 * S); }
        g.fill(); circ(x, y, 2.4 * S, c); }
      g.globalAlpha = 1; } }
  // ねこのあくび：ときどき
  if (amb('akubi') && cat.st === 'sleep' && live && now > yawnAt) { yawnAt = now + rnd(14, 24); yawnT = now; cat.stir = 2.2; }
}
