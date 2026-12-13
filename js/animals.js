// なにもしない ― もっと、いきもの

const mog = {stir: 0}, mantis = {stir: 0}, fishS = {stir: 0}, pigeon = {stir: 0}, plover = {stir: 0}, seal = {stir: 0};
function resetAnimals() { resetAnimals2(); mog.stir = mantis.stir = fishS.stir = pigeon.stir = plover.stir = seal.stir = 0; }
function stirAnimals() { stirAnimals2(); mog.stir = 4; mantis.stir = 1.6; fishS.stir = 1.2; pigeon.stir = 1.8; plover.stir = 1.5; seal.stir = 3; }
const day2 = c => ramp([[0, c[0]], [160, c[1]], [230, c[2]]], ph); // 昼・宵・夜の色

// ---- 空：ひばり ----
function drawAnimalsSky(dt, live, night) {
  if (amb('hibari') && ph < 160) { const t = since('hibari'), k = ss(0, 18, t), a = 1 - ss(140, 160, ph);
    const x = W * .3 + Math.sin(t * .3) * 20 * S, y = lerp(hill(W * .3), H * .16, k) + Math.sin(now * 3) * 3 * S, c = day2(['#7a6446', '#3a3240', '#141220']);
    g.globalAlpha = a; ell(x, y, 3.5 * S, 2.2 * S, c);
    const f = Math.sin(now * 30) * 4 * S; g.strokeStyle = c; g.lineWidth = 1.6 * S; line(x - 1 * S, y, x - 7 * S, y - f); line(x + 1 * S, y, x + 7 * S, y - f);
    g.globalAlpha = 1; }
}

// ---- 地面・水・木 ----
function drawAnimalsGround(dt, live, night) {
  if (place === 'oka') oka2(dt, live, night);
  if (place === 'engawa') engawa2(dt, live, night);
  if (place === 'umibe') umibe2(dt, live, night);
  if (place === 'mori') mori2(dt, live, night);
  drawAnimals3(dt, live, night);
  // あまがえる：雨あがりに、ちょこん
  if (amb('amagaeru') && (place === 'oka' || place === 'mori')) {
    const [x, y] = place === 'mori' ? [L.px - 20 * S, L.py - 1 * S] : [L.tx + 26 * S, L.ty + 2 * S], c = day2(['#7ac850', '#3a5a40', '#14221c']), a = ss(0, 3, since('amagaeru'));
    if (a > .45) shown('amagaeru');
    const throat = 1 + Math.max(0, Math.sin(now * 3)) * .5;
    g.globalAlpha = a; ell(x, y - 4 * S, 6 * S, 4.5 * S, c); circ(x - 4 * S, y - 7 * S, 3.2 * S, c);
    ell(x - 5 * S, y - 3.5 * S, 2.4 * S * throat, 1.8 * S * throat, day2(['#e8f0c8', '#5a6050', '#22281e']));
    circ(x - 5 * S, y - 8.5 * S, 1.2 * S, '#141014'); g.strokeStyle = c; g.lineWidth = 1.6 * S; line(x + 3 * S, y - 2 * S, x + 6 * S, y); g.globalAlpha = 1; }
}

function oka2(dt, live, night) {
  // キジ：のっしのっし
  if (amb('kiji')) { const t = since('kiji');
    if (t < 70) { const walk = !(t > 22 && t < 34), x = lerp(-50 * S, W * .5, ss(0, 22, t)) + Math.max(0, t - 34) * 18 * S, y = hill(x) + 4 * S, bob = walk ? Math.sin(now * 6) * 2 * S : 0;
      if (inView(x, 18)) shown('kiji');
      const body = day2(['#8a6a40', '#4a3a40', '#141220']), neck = day2(['#2a6a5a', '#1e3040', '#0a1018']);
      g.strokeStyle = body; g.lineWidth = 3 * S; g.lineCap = 'round'; line(x - 10 * S, y - 10 * S, x - 40 * S, y - 16 * S); line(x - 10 * S, y - 9 * S, x - 36 * S, y - 10 * S); // ながいしっぽ
      g.lineWidth = 1.6 * S; const st = walk ? Math.sin(now * 6) * 3 * S : 0; line(x - 2 * S, y - 6 * S, x - 2 * S + st, y); line(x + 3 * S, y - 6 * S, x + 3 * S - st, y);
      ell(x, y - 11 * S, 11 * S, 6.5 * S, body);
      g.strokeStyle = neck; g.lineWidth = 5 * S; line(x + 7 * S, y - 13 * S, x + 11 * S, y - 23 * S + bob);
      circ(x + 12 * S, y - 25 * S + bob, 4 * S, neck); circ(x + 13 * S, y - 25 * S + bob, 2 * S, mix('#d8302a', '#2a1a20', night));
      g.fillStyle = '#c8a040'; g.beginPath(); g.moveTo(x + 15 * S, y - 26 * S + bob); g.lineTo(x + 19 * S, y - 25 * S + bob); g.lineTo(x + 15 * S, y - 24 * S + bob); g.fill(); } }
  // バッタ：ぴょーん
  if (amb('batta') && ph < 170) { const t = since('batta'), cyc = Math.floor(t / 3.2), u = (t - cyc * 3.2) / .6;
    const span = 300 * S, x0 = L.px - 330 * S + (cyc * 26 * S) % span, x = x0 + (u < 1 ? u * 26 * S : 26 * S), base = hill(x) + 22 * S, y = base - (u < 1 ? Math.sin(u * Math.PI) * 26 * S : 0);
    if (u > .12 && u < .85 && inView(x, 6)) shown('batta');
    const c = day2(['#7aa83a', '#3e5038', '#141c18']);
    ell(x, y - 3 * S, 7 * S, 2.4 * S, c, -.15); circ(x + 6 * S, y - 4 * S, 2 * S, c);
    g.strokeStyle = c; g.lineWidth = 1.4 * S; const leg = u < 1 ? 1 : 0; line(x - 2 * S, y - 3 * S, x - 6 * S - leg * 4 * S, y - 7 * S + leg * 8 * S); line(x - 6 * S - leg * 4 * S, y - 7 * S + leg * 8 * S, x - 9 * S - leg * 6 * S, y + leg * 6 * S);
    line(x + 6 * S, y - 6 * S, x + 12 * S, y - 12 * S); }
  // カマキリ：草の先で、ゆらゆら
  if (amb('kamakiri') && ph < 180) { mantis.stir = Math.max(0, mantis.stir - dt);
    const bx = L.px - 130 * S, by = hill(bx) + 12 * S, sw = Math.sin(now * .9) * 4 * S, h = 46 * S, c = day2(['#8aa848', '#4a5a40', '#161e1a']);
    g.strokeStyle = pc('grass'); g.lineWidth = 2.6 * S; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx - 2 * S, by - h * .6, bx + sw, by - h); g.stroke();
    const x = bx + sw, y = by - h + 4 * S, rock = Math.sin(now * 2.4) * .12, up = mantis.stir > 0 ? 1 : 0;
    g.save(); g.translate(x, y); g.rotate(rock); g.strokeStyle = c; g.lineCap = 'round';
    g.lineWidth = 3 * S; line(0, 0, 0, -16 * S); g.lineWidth = 3.6 * S; line(0, 2 * S, -3 * S, 14 * S);
    circ(-1 * S, -18 * S, 2.6 * S, c); g.fillStyle = c; g.beginPath(); g.moveTo(-3 * S, -19 * S); g.lineTo(-6 * S, -21 * S); g.lineTo(-3 * S, -16 * S); g.fill();
    g.lineWidth = 1.6 * S; line(0, -12 * S, -6 * S, -14 * S - up * 6 * S); line(-6 * S, -14 * S - up * 6 * S, -5 * S, -8 * S - up * 10 * S); // かま
    line(0, -12 * S, -5 * S, -11 * S - up * 4 * S); line(-5 * S, -11 * S - up * 4 * S, -4 * S, -6 * S - up * 8 * S);
    line(0, -2 * S, 6 * S, 4 * S); line(0, 2 * S, -6 * S, 8 * S);
    g.restore(); }
  // もぐら：土がもこもこ
  if (amb('mogura')) { mog.stir = Math.max(0, mog.stir - dt);
    const x = L.px - 220 * S, y = hill(x) + 26 * S, t = since('mogura'), m = ss(0, 4, t), dirt = day2(['#7a5a3a', '#3e3438', '#141018']);
    ell(x, y, 20 * S * m, 9 * S * m, dirt); for (let i = 0; i < 5; i++) circ(x + (hh(i) - .5) * 30 * S * m, y - 2 * S + hh(i + 3) * 4 * S, 2 * S * m, dirt);
    const k = (t % 11), pop = mog.stir > 0 ? 0 : k > 3 && k < 8 ? ss(3, 4, k) * (1 - ss(7, 8, k)) : 0;
    if (pop > .55) shown('mogura');
    if (pop > .02) { g.save(); g.beginPath(); g.rect(x - 30 * S, y - 40 * S, 60 * S, 38 * S); g.clip();
      const hy = y - 2 * S - pop * 12 * S, fur = day2(['#4a3e40', '#2a2430', '#0e0c14']);
      ell(x, hy, 9 * S, 9 * S, fur); ell(x - 2 * S, hy - 4 * S, 3 * S, 2 * S, '#f0a0a8');
      for (const s of [-1, 1]) ell(x + s * 9 * S, hy + 3 * S, 3.5 * S, 2.4 * S, '#f0b0b0', s * .4);
      g.restore(); } }
}

function engawa2(dt, live, night) {
  // 金魚鉢
  if (amb('kingyo')) { fishS.stir = Math.max(0, fishS.stir - dt);
    const bx = L.px - 82 * S, by = L.fy - 15 * S, r = 15 * S;
    g.fillStyle = `rgba(170,210,235,${.45 - night * .2})`; g.beginPath(); g.arc(bx, by, r, Math.PI * 1.15, Math.PI * 1.85, true); g.fill();
    for (let i = 0; i < 2; i++) { const sp = .7 + i * .3 + fishS.stir * 2, a = now * sp + i * 3, x = bx + Math.cos(a) * r * .5, y = by + 2 * S + Math.sin(a * 1.3) * r * .3, dir = -Math.sin(a) > 0 ? 1 : -1;
      const c = mix(i ? '#f05a3a' : '#f8a040', '#2a1a20', night * .6);
      ell(x, y, 4 * S, 2.6 * S, c); g.fillStyle = c; g.beginPath(); g.moveTo(x - dir * 3 * S, y); g.lineTo(x - dir * 8 * S, y - 3 * S + Math.sin(now * 8 + i) * S); g.lineTo(x - dir * 8 * S, y + 3 * S); g.fill(); }
    g.strokeStyle = `rgba(255,255,255,${.6 - night * .3})`; g.lineWidth = 1.2 * S; g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(80,160,220,.7)'; g.lineWidth = 2 * S; g.beginPath(); g.arc(bx, by - r * .75, r * .62, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); // ふち
    circ(bx - r * .45, by - r * .3, 2 * S, 'rgba(255,255,255,.7)'); }
  // メジロ：枝から枝へ
  if (amb('mejiro') && ph < 170) { const k = L.k, pts = [[-60, -150], [-20, -215], [40, -195], [80, -160], [10, -170]].map(([x, y]) => [L.tx + x * S * k, L.ty + y * S * k]);
    const c = day2(['#8aa83a', '#4a5440', '#141c1a']), a = ss(0, 3, since('mejiro')) * (1 - ss(150, 170, ph));
    if (a > .45) shown('mejiro');
    g.globalAlpha = a;
    for (let i = 0; i < 2; i++) { const v = now * .35 + i * 2.3, j = Math.floor(v), f = v - j, p0 = pts[(j * 3 + i) % 5], p1 = pts[(j * 3 + 3 + i) % 5], m = ss(.75, 1, f);
      const x = lerp(p0[0], p1[0], m), y = lerp(p0[1], p1[1], m) - Math.sin(m * Math.PI) * 12 * S, dir = p1[0] > p0[0] ? 1 : -1;
      ell(x, y - 4 * S, 5 * S, 3.6 * S, c); circ(x + dir * 4 * S, y - 7 * S, 3 * S, c); ell(x, y - 2.5 * S, 3 * S, 2 * S, day2(['#e8e0c0', '#5a5650', '#1a1a1c']));
      circ(x + dir * 5 * S, y - 7.5 * S, 1.4 * S, '#ffffff'); circ(x + dir * 5 * S, y - 7.5 * S, .7 * S, '#141014');
      if (m > 0 && m < 1) ell(x, y - 6 * S, 5 * S, 1.8 * S, c, Math.sin(now * 40) * .8); }
    g.globalAlpha = 1; }
  // ハト：くびをふりふり
  if (amb('hato') && ph < 170) { pigeon.stir = Math.max(0, pigeon.stir - dt);
    const t = since('hato'), x = L.x0 - 130 * S + Math.sin(t * .12) * 70 * S, dir = Math.cos(t * .12) > 0 ? 1 : -1, up = Math.sin(Math.min(1, pigeon.stir / 1.8) * Math.PI) * 40 * S;
    const y = L.gy + 96 * S - up, c = day2(['#8a8c98', '#4a4a5a', '#14141e']), bob = Math.abs(Math.sin(now * 5)) * 3 * S * dir, a = ss(0, 3, t) * (1 - ss(150, 170, ph));
    if (a > .45 && inView(x, 14)) shown('hato');
    g.globalAlpha = a; g.strokeStyle = '#d07070'; g.lineWidth = 1.4 * S; if (!up) { line(x - 2 * S, y - 4 * S, x - 2 * S, y); line(x + 2 * S, y - 4 * S, x + 2 * S, y); }
    ell(x, y - 9 * S, 10 * S, 6 * S, c); ell(x - dir * 10 * S, y - 10 * S, 5 * S, 2.6 * S, c);
    circ(x + dir * 8 * S + bob, y - 16 * S, 3.8 * S, c); ell(x + dir * 6 * S, y - 12 * S, 3 * S, 3.6 * S, day2(['#6a9a8a', '#3a4a50', '#10181a']));
    circ(x + dir * 9 * S + bob, y - 17 * S, .9 * S, '#d06030');
    if (up) ell(x, y - 12 * S, 11 * S, 3 * S, c, Math.sin(now * 30) * .8);
    g.globalAlpha = 1; }
  // のき下のくもの巣
  if (amb('kumonosu')) { const cx = L.x0 + 17 * S, cy = L.ey + 2 * S, r = 40 * S, glint = .35 + .3 * Math.abs(Math.sin(now * .7)) + akariGlow * .2;
    g.strokeStyle = `rgba(255,255,255,${glint * .6})`; g.lineWidth = .7 * S;
    for (let i = 0; i < 6; i++) { const an = Math.PI * (.5 + i / 10); line(cx, cy, cx + Math.cos(an) * r, cy + Math.sin(an) * r); }
    for (let k = 1; k <= 5; k++) { g.beginPath(); for (let i = 0; i < 6; i++) { const an = Math.PI * (.5 + i / 10), rr = r * k / 5.5; g.lineTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr); } g.stroke(); }
    const sx = cx - 14 * S, sy = cy + 14 * S + Math.sin(now * .4) * 2 * S; circ(sx, sy, 2.4 * S, '#2a2420'); g.strokeStyle = '#2a2420'; g.lineWidth = .8 * S;
    for (let i = 0; i < 4; i++) { line(sx, sy, sx - 5 * S, sy - 4 * S + i * 3 * S); line(sx, sy, sx + 5 * S, sy - 4 * S + i * 3 * S); } }
}

function umibe2(dt, live, night) {
  // ヒトデ
  if (amb('hitode')) { const x = L.px + 120 * S, y = L.ground(x) + 46 * S, c = day2(['#e8884a', '#7a5060', '#2a2030']);
    g.fillStyle = c; g.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rr = (i % 2 ? 3 : 10) * S; g.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr * .55); } g.fill(); }
  // チドリ：波にあわせて
  if (amb('chidori') && ph < 180) { plover.stir = Math.max(0, plover.stir - dt);
    const a = ss(0, 3, since('chidori')) * (1 - ss(160, 180, ph)), sw = Math.sin(now * .9), c = day2(['#b8a07a', '#5a5060', '#1a1a24']);
    if (a > .45) shown('chidori');
    g.globalAlpha = a;
    for (let i = 0; i < 3; i++) { const x = W * (.2 + i * .07) - sw * 18 * S - plover.stir * 40 * S + Math.sin(i * 3) * 8 * S, y = L.shore(x) + sw * 6 * S + 16 * S + i * 5 * S;
      const run = Math.abs(Math.cos(now * .9)) > .4 || plover.stir > 0, st = run ? Math.sin(now * 24 + i) * 2 * S : 0;
      g.strokeStyle = '#3a3030'; g.lineWidth = 1.2 * S; line(x - 1 * S, y - 5 * S, x - 1 * S + st, y); line(x + 1 * S, y - 5 * S, x + 1 * S - st, y);
      ell(x, y - 8 * S, 6 * S, 4 * S, c); ell(x, y - 6.5 * S, 4 * S, 2.4 * S, day2(['#ffffff', '#8a8aa0', '#3a3c50']));
      circ(x - 5 * S, y - 11 * S, 3 * S, c); g.fillStyle = '#2a2020'; g.fillRect(x - 10 * S, y - 11.5 * S, 3 * S, 1 * S); circ(x - 6 * S, y - 12 * S, .9 * S, '#141014'); }
    g.globalAlpha = 1; }
  // くじら：沖で、潮をふく
  if (amb('kujira') && ph < 190) { const t = since('kujira'), k = t % 15, x = W * .62, y = L.hz + 3 * S;
    if (t < 75 && k < 6) { const back = ss(0, 1, k) * (1 - ss(4, 6, k)), c = day2(['#3a4a60', '#2a3048', '#0e1428']);
      g.save(); g.beginPath(); g.rect(0, 0, W, y); g.clip(); ell(x, y + 2 * S, 22 * S, 6 * S * back, c); g.restore();
      const sp = ss(.6, 1.2, k) * (1 - ss(1.8, 3.5, k));
      if (sp > .5) shown('kujira');
      if (sp > 0) for (let i = 0; i < 10; i++) { const u = i / 9; circ(x - 6 * S + (u - .5) * 14 * S * u, y - 6 * S - u * 26 * S * sp, (2 + u * 3) * S, `rgba(255,255,255,${.5 * sp * (1 - night * .5)})`); } } }
  // アザラシ：ひょっこり
  if (amb('azarashi') && ph < 200) { seal.stir = Math.max(0, seal.stir - dt);
    const t = since('azarashi'), cyc = Math.floor(t / 16), k = t - cyc * 16, up = seal.stir > 0 ? 0 : ss(0, 1.5, k) * (1 - ss(8, 9.5, k));
    if (up > .8) shown('azarashi');
    if (up > .02) { const x = W * (.3 + .25 * hh(cyc + 4)), y = L.hz + (L.shore(x) - L.hz) * .45, c = day2(['#8a8a90', '#4a4a5a', '#14141e']);
      g.save(); g.beginPath(); g.rect(x - 30 * S, y - 40 * S, 60 * S, 40 * S); g.clip();
      const hy = y + 10 * S - up * 18 * S; ell(x, hy, 9 * S, 11 * S, c); circ(x - 3.5 * S, hy - 3 * S, 1.6 * S, '#141014'); circ(x + 3.5 * S, hy - 3 * S, 1.6 * S, '#141014');
      ell(x, hy + 1 * S, 3 * S, 2 * S, day2(['#b0b0b4', '#5a5a68', '#1e1e28'])); circ(x, hy, 1 * S, '#141014');
      g.restore(); g.strokeStyle = `rgba(255,255,255,${.5 * up * (1 - night * .5)})`; g.lineWidth = 1 * S; g.beginPath(); g.ellipse(x, y, 14 * S, 3 * S, 0, 0, 7); g.stroke(); } }
}

function mori2(dt, live, night) {
  // ももんが：木から木へ
  if (amb('momonga')) { const t = since('momonga') % 28, tr = L.trunk, c = day2(['#8a7050', '#4a4048', '#2a2632']);
    if (t < 6) { const x = tr - 24 * S, y = H * .3; ell(x, y, 6 * S, 9 * S, c); circ(x, y - 9 * S, 5 * S, c);
      for (const s of [-1, 1]) circ(x + s * 2 * S, y - 10 * S, 1.6 * S, `rgba(255,240,200,${.6 + night * .4})`); }
    else if (t < 10.5) { const u = (t - 6) / 4.5, x = lerp(tr - 24 * S, W * .3, u), y = lerp(H * .3, H * .48, u) + Math.sin(u * Math.PI) * 30 * S;
      shown('momonga');
      g.fillStyle = c; g.beginPath(); g.moveTo(x - 12 * S, y - 3 * S); g.lineTo(x + 10 * S, y - 6 * S); g.lineTo(x + 12 * S, y + 5 * S); g.lineTo(x - 10 * S, y + 7 * S); g.fill();
      circ(x - 13 * S, y, 4.5 * S, c); g.strokeStyle = c; g.lineWidth = 3 * S; line(x + 11 * S, y, x + 22 * S, y + 2 * S); } }
}
