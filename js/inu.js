// なにもしない ― うちのいぬ：いつも、となりにいる

// 毛色は、はじめてあそんだ日にきまって、それからずっとおなじ
const INU_COATS = {
  chairo: {fur: ['#c98a4a', '#6a4a3a', '#221a1c'], lite: ['#f4e6cc', '#9a8a90', '#3a3444'], ear: ['#a8682e', '#4e3830', '#161014']},
  shiro: {fur: ['#f4efe6', '#aaa4b6', '#4e5272'], lite: ['#ffffff', '#c4c0d0', '#5e6284'], ear: ['#e2d6c4', '#8e88a0', '#3a3c5a']},
  kuro: {fur: ['#3a3236', '#221e28', '#0c0a12'], lite: ['#c9a27a', '#5a4a48', '#1e1820'], ear: ['#2a2428', '#18141c', '#08070c']},
  kuriimu: {fur: ['#e8cc9a', '#8a7a80', '#2a2632'], lite: ['#fbf3e4', '#a89aa6', '#3c3848'], ear: ['#d2a868', '#6a5a5c', '#1e1a22']}
};
let inuCoat = 'chairo';
try { inuCoat = localStorage.getItem('nanimo_inu'); if (!INU_COATS[inuCoat]) { inuCoat = pick(Object.keys(INU_COATS)); localStorage.setItem('nanimo_inu', inuCoat); } } catch (e) { inuCoat = 'chairo'; }
const dog = {stir: 0, x: 0};

// いぬの、できごと
const inuFrom = WEV.length;
addW(ALLP, ALLS, V(80, 'inu_mimi', .35, 3, ['いぬが、みみをぴんとたてた。', 'いぬの耳が、ぴくっ。なにか聞こえたのかな。'], ['いぬが、みみをぴんとたてた。', 'いぬのみみが、ぴくってした。なにかきこえたのかな。']));
addW(ALLP, ALLS, V(110, 'inu_kunkun', .35, 3, ['いぬが、はなをくんくん。いいにおいがするのかな。'], ['いぬが、はなをくんくんさせていた。いいにおいがしたのかな。']));
addW(ALLP, ALLS, V(150, 'inu_akubi', .4, 3, ['いぬが、くあーっと、大きなあくび。'], ['いぬが、くあーって、おおきなあくびをした。']));
addW(ALLP, ALLS, V(200, 'inu_ohara', .25, 5, ['いぬが、おなかをだして、ころん。'], ['いぬが、おなかをだして、ころんってねころんだ。']));
addW(ALLP, ALLS, V(330, 'inu_yume', .35, 5, ['いぬが、ねながら、あしをぱたぱた。', 'いぬが、ゆめをみている。むにゃむにゃ。'], ['いぬが、ねながらあしをぱたぱたさせていた。ゆめのなかで、はしってたのかな。', 'いぬが、ゆめをみているみたいだった。']));
addW(ALLP, ALLS, V(75, 'inu_neko', .5, 4, ['いぬが、ねこをちらっと見た。……なかよし。'], ['いぬが、ねこをちらっとみて、またまえをむいた。なかよしだった。']));
addW(ALLP, ALLS, V(125, 'inu_wafu', .2, 3, ['いぬが、ちいさく「わふっ」。'], ['いぬが、ちいさく「わふっ」っていった。']));
addW(ALLP, ALLS, V(308, 'inu_maru', .5, 3, ['いぬも、となりでまるくなった。'], ['いぬも、となりでまるくなってねた。']));
addW(ALLP, ['natsu'], V(20, 'inu_haa', .6, 2, ['あつくて、いぬが、ハッハッしている。'], ['あつくて、いぬがハッハッってしていた。']));
addW(ALLP, ['fuyu'], V(60, 'inu_pittari', .5, 4, ['いぬが、ぴったりくっついてきた。あったかい。'], ['いぬが、ぴったりくっついてきた。あったかかった。']));
addW(ALLP, NOWIN, V(80, 'inu_buruburu', 0, 4, ['雨があがって、いぬが、ぶるぶるっ。'], ['あめがあがって、いぬがぶるぶるってした。']));
ALL_EV.push(...WEV.slice(inuFrom));
for (const p of Object.values(PLACES)) for (const s in p.ev) p.ev[s].sort((a, b) => a.t - b.t);
const inuPlan = (plan, weather) => { if (!plan.includes('neko')) plan = plan.filter(id => id !== 'inu_neko');
  if (weather === 'あめのちはれ') plan.push('inu_buruburu'); return plan; };

function stirDog() { dog.stir = 2.4; if (Math.random() < .3) sfx.tone(520, 420, .1, .02, .1, 'triangle'); }

// その日の、ふせをするころ（日によって、すこしちがう）
const inuSitEnd = () => day ? 25 + (day.seed || 0) % 40 : 1e9;
function drawDog(dt, live, night) {
  dog.stir = Math.max(0, dog.stir - dt);
  const C = INU_COATS[inuCoat], fur = r3(C.fur), lite = r3(C.lite), ear = r3(C.ear), dark = ramp([[0, '#2a2020'], [230, '#0a080e']], ph);
  const eng = place === 'engawa', pit = amb('inu_pittari') ? ss(0, 3, since('inu_pittari')) * 10 * S : 0;
  const x = eng ? L.px + 120 * S - pit : L.px - 40 * S + pit, gy = L.ground(x) + (place === 'umibe' ? 4 * S : 2 * S); dog.x = x;
  const w = (id, a, b) => amb(id) ? ss(0, 1, since(id)) * (1 - ss(a, b, since(id))) : 0;
  const sit = mode === 'title' ? 1 : 1 - ss(inuSitEnd(), inuSitEnd() + 2, quiet);
  const sleep = ss(302, 310, ph), doze = (1 - sleep) * (Math.sin(now * .05 + 2) > .75 ? 1 : 0) * (1 - sit);
  const stir = Math.sin(Math.min(1, dog.stir / 2.4) * Math.PI);
  const perk = Math.max(w('inu_mimi', 4, 5), w('inu_neko', 4, 5), w('inu_wafu', 2, 3), stir), sniff = w('inu_kunkun', 7, 8), yawn = w('inu_akubi', 2.4, 3.2);
  const belly = w('inu_ohara', 55, 60) * (1 - sleep), dream = amb('inu_yume') && since('inu_yume') < 70 ? 1 : 0;
  const pant = season === 'natsu' && ph < 140 && sleep < .5 ? 1 : 0, shake = w('inu_buruburu', 2.5, 3);
  const wag = Math.sin(now * (stir > .1 ? 16 : 5)) * (stir > .1 ? 7 : sleep > .5 ? 0 : 2.5) * S;
  const down = Math.max(sleep, doze * .8);
  // 首から上
  const head = (hx, hy, closed) => {
    circ(hx, hy, 8.5 * S, fur);
    ell(hx - 8 * S, hy + 3 * S, 5.4 * S, 3.8 * S, lite); circ(hx - 12.6 * S, hy + 2 * S, 1.7 * S, dark);
    if (perk > .3 && !closed) { g.fillStyle = ear; for (const ex of [-1, 4]) { g.beginPath(); g.moveTo(hx + ex * S - 3 * S, hy - 6 * S); g.lineTo(hx + ex * S, hy - 15 * S); g.lineTo(hx + ex * S + 3.4 * S, hy - 5 * S); g.fill(); } }
    else { ell(hx + 3 * S, hy - 3 * S, 3.6 * S, 6.4 * S, ear, .5); }
    if (closed || yawn > .3) { g.strokeStyle = dark; g.lineWidth = 1.1 * S; g.beginPath(); g.arc(hx - 3 * S, hy - 1.5 * S, 1.6 * S, .3, Math.PI - .3); g.stroke(); }
    else circ(hx - 3.5 * S, hy - 1.8 * S, 1.4 * S, dark);
    if (yawn > .1) ell(hx - 8 * S, hy + 6.5 * S, 3 * S, 3.4 * S * yawn, '#6a2a30');
    else if (pant && !closed) ell(hx - 7 * S, hy + 7 * S + Math.abs(Math.sin(now * 7)) * 1.2 * S, 1.8 * S, 2.8 * S, '#e0707a');
  };
  if (sit > .01) { // おすわり
    g.globalAlpha = sit; const sx = Math.sin(now * 30) * shake * 2 * S;
    ell(x + 8 * S, gy - 2 * S, 20 * S, 3.4 * S, 'rgba(0,0,0,.12)');
    g.strokeStyle = fur; g.lineWidth = 4 * S; g.beginPath(); g.moveTo(x + 13 * S, gy - 8 * S); g.quadraticCurveTo(x + 22 * S + wag, gy - 14 * S, x + 20 * S + wag, gy - 24 * S); g.stroke();
    ell(x + 6 * S + sx, gy - 9 * S, 13 * S, 9 * S, fur); ell(x - 1 * S + sx, gy - 20 * S, 9 * S, 15 * S, fur, .25); ell(x - 5 * S + sx, gy - 20 * S, 5 * S, 9 * S, lite, .25);
    g.strokeStyle = fur; g.lineWidth = 3.6 * S; line(x - 6 * S, gy - 14 * S, x - 8 * S, gy - 1 * S); line(x - 1 * S, gy - 14 * S, x - 2 * S, gy - 1 * S);
    head(x - 6 * S + sx, gy - 37 * S - sniff * 3 * S + Math.sin(now * 1.3) * .5 * S, false);
    if (sniff > .3) for (let i = 0; i < 2; i++) circ(x - 21 * S - i * 4 * S, gy - 42 * S - i * 3 * S - Math.abs(Math.sin(now * 6 + i)) * 2 * S, .9 * S, `rgba(255,255,255,${.5 * sniff})`);
    g.globalAlpha = 1; }
  if (sit < .99) { g.globalAlpha = 1 - sit; // ふせ・ねる・おなか
    ell(x, gy - 1 * S, 28 * S, 4 * S, 'rgba(0,0,0,.12)');
    if (belly > .5) { // おなかをだして、ころん
      g.strokeStyle = fur; g.lineWidth = 3.6 * S; const kick = Math.sin(now * .8) * 1.5 * S;
      line(x - 10 * S, gy - 12 * S, x - 13 * S, gy - 22 * S + kick); line(x - 3 * S, gy - 13 * S, x - 4 * S, gy - 23 * S);
      line(x + 9 * S, gy - 12 * S, x + 12 * S, gy - 21 * S - kick); line(x + 15 * S, gy - 10 * S, x + 20 * S, gy - 18 * S);
      ell(x, gy - 8 * S, 21 * S, 8 * S, fur); ell(x + 1 * S, gy - 11 * S, 13 * S, 4 * S, lite);
      g.strokeStyle = fur; g.lineWidth = 4 * S; line(x + 20 * S, gy - 6 * S, x + 32 * S, gy - 3 * S + Math.sin(now * 3) * 2 * S);
      head(x - 24 * S, gy - 9 * S, true);
    } else {
      const sx = Math.sin(now * 30) * shake * 2 * S, pad = dream && sleep > .5 ? Math.sin(now * 12) * 2.4 * S : 0, curl = sleep;
      g.strokeStyle = fur; g.lineWidth = 4 * S; g.beginPath(); g.moveTo(x + 19 * S, gy - 9 * S);
      g.quadraticCurveTo(x + 32 * S + wag, gy - 14 * S - (1 - curl) * 4 * S, x + 30 * S + wag * (1 - curl) - curl * 10 * S, gy - 3 * S - (1 - curl) * 14 * S); g.stroke();
      ell(x + sx, gy - 9 * S, 22 * S - curl * 3 * S, 9 * S + Math.sin(now * (sleep > .5 ? .9 : 1.4)) * .6 * S, fur);
      g.strokeStyle = fur; g.lineWidth = 3.6 * S; line(x - 14 * S, gy - 4 * S, x - 30 * S + pad, gy - 2 * S); line(x - 10 * S, gy - 3 * S, x - 26 * S - pad, gy - 1 * S);
      circ(x - 30 * S + pad, gy - 2 * S, 2.4 * S, lite); circ(x - 26 * S - pad, gy - 1 * S, 2.4 * S, lite);
      const hy = lerp(gy - 22 * S - sniff * 3 * S, gy - 9 * S, down), hx = x - 21 * S - down * 6 * S;
      head(hx, hy, down > .5);
      if (sniff > .3 && down < .5) for (let i = 0; i < 2; i++) circ(hx - 15 * S - i * 4 * S, hy - 4 * S - i * 3 * S - Math.abs(Math.sin(now * 6 + i)) * 2 * S, .9 * S, `rgba(255,255,255,${.5 * sniff})`);
      if (sleep > .5 && ph > 320) { g.fillStyle = `rgba(255,255,255,${.35 * Math.abs(Math.sin(now * .7))})`; g.font = `${9 * S}px 'Klee One', sans-serif`; g.fillText('z', hx + 4 * S, hy - 14 * S - (now % 3) * 2 * S); }
    }
    g.globalAlpha = 1; }
  if (live && once('inu_wafu', 2)) { sfx.tone(300, 220, .09, .04, 0, 'triangle'); sfx.tone(280, 200, .07, .03, .12, 'triangle'); } // わふっ
  if (live && once('inu_akubi', 2)) sfx.tone(700, 380, .6, .015, 0, 'triangle');
}
