// なにもしない ― うちのいぬ：いつも、となりにいる

// 毛色は、はじめてあそんだ日にきまって、それからずっとおなじ
const INU_COATS = { // 柴犬：赤・黒・白・胡麻（うらじろ：ほっぺ・むね・おなか・あしさき）
  chairo: {name: '赤', fur: ['#d9853a', '#7a4a3a', '#221a1c'], ura: ['#fbf3e6', '#a89aa6', '#3c3848']},
  kuro: {name: '黒', fur: ['#2e292e', '#1e1a24', '#0a0810'], ura: ['#f6eee2', '#a89aa6', '#3c3848'], tan: ['#c98a4a', '#5a4040', '#1a1418']},
  shiro: {name: '白', fur: ['#f1e6d2', '#aea6b6', '#4e5272'], ura: ['#ffffff', '#c8c4d4', '#5e6284']},
  kuriimu: {name: '胡麻', fur: ['#c8864e', '#6e4a3e', '#1e181c'], ura: ['#f8eedc', '#a89aa6', '#3a3646'], back: ['#6a4a32', '#3a2c2c', '#0e0c10']}
};
let inuCoat = 'chairo';
try { inuCoat = localStorage.getItem('nanimo_inu'); if (!INU_COATS[inuCoat]) { const r = Math.random(); inuCoat = r < .6 ? 'chairo' : r < .8 ? 'kuro' : r < .92 ? 'shiro' : 'kuriimu'; localStorage.setItem('nanimo_inu', inuCoat); } } catch (e) { inuCoat = 'chairo'; }
const dog = {stir: 0, mode: 'home', x: null, yo: 0, face: -1, task: null, sitUntil: 0, cool: {}, lastQ: 0, act: 'sit', run: 0};

// いぬの、できごと
const inuFrom = WEV.length;
addW(ALLP, ALLS, V(15, 'inu_nade', 0, 6, ['犬の頭を、そっとなでる。'], ['頭をなでると、犬が目を細めた。']));
addW(ALLP, ALLS, V(11, 'inu_okaeri', 0, 4, ['犬が、こちらを見てしっぽを振っている。'], ['犬が、こちらを向いてしっぽを振ってくれた。']));
addW(ALLP, ALLS, V(11, 'inu_suri', 0, 6, ['犬が、そっと寄り添ってきた。'], ['犬が、そばに寄って目を閉じた。']));
addW(ALLP, ALLS, V(80, 'inu_mimi', .35, 3, ['犬が、耳をぴんと立てた。', '犬の耳が、ぴくっ。何か聞こえたのかな。'], ['犬が、耳をぴんと立てた。', '犬の耳が、ぴくってした。何か聞こえたのかな。']));
addW(ALLP, ALLS, V(110, 'inu_kunkun', .35, 3, ['犬が、鼻をくんくん。いい匂いがするのかな。'], ['犬が、鼻をくんくんさせていた。いい匂いがしたのかな。']));
addW(ALLP, ALLS, V(150, 'inu_akubi', .4, 3, ['犬が、くあーっと、大きなあくび。'], ['犬が、くあーって、大きなあくびをした。']));
addW(ALLP, ALLS, V(200, 'inu_ohara', .25, 5, ['犬が、おなかを出して、ころん。'], ['犬が、おなかを出して、ころんって寝ころんだ。']));
addW(ALLP, ALLS, V(330, 'inu_yume', .35, 5, ['犬が、寝ながら、足をぱたぱた。', '犬が、夢を見ている。むにゃむにゃ。'], ['犬が、寝ながら足をぱたぱたさせていた。夢の中で、走ってたのかな。', '犬が、夢を見ているみたいだった。']));
addW(ALLP, ALLS, V(75, 'inu_neko', .5, 4, ['犬が、猫をちらっと見た。……仲よし。'], ['犬が、猫をちらっと見た。']));
addW(ALLP, ALLS, V(125, 'inu_wafu', .2, 3, ['犬が、小さく「わふっ」。'], ['犬が、小さく「わふっ」って言った。']));
addW(ALLP, ALLS, V(308, 'inu_maru', .5, 3, ['犬も、隣で丸くなった。'], ['犬も、隣で丸くなって寝た。']));
addW(ALLP, ['natsu'], V(20, 'inu_haa', .6, 2, ['暑くて、犬が、ハッハッしている。'], ['暑くて、犬がハッハッってしていた。']));
addW(ALLP, ['fuyu'], V(60, 'inu_pittari', .5, 4, ['犬が、少しだけ近くに寄ってきた。'], ['犬が、少しだけ近くに寄ってきた。']));
addW(ALLP, NOWIN, V(80, 'inu_buruburu', 0, 4, ['雨が上がって、犬が、ぶるぶるっ。'], ['雨が上がって、犬がぶるぶるってした。']));
// いぬの、きょうみ（その場でおきたら、日記にのる）
const INU_FUN = {
  inu_kitsune: [['犬が、キツネと一緒に、走っていった！'], ['犬が、キツネと一緒に走っていった。'], 9],
  inu_chou: [['犬が、ちょうちょに向かって、ぴょんぴょん。'], ['犬が、ちょうちょに向かって、ぴょんぴょんジャンプしていた。'], 6],
  inu_shabon: [['しゃぼん玉を見上げて、犬がぴょん。'], ['しゃぼん玉の下で、犬がぴょんぴょん跳ねていた。'], 6],
  inu_nami: [['波が来た。犬があわてて戻ってくる。'], ['犬が、波打ちぎわまで走っていって、波に追いかけられて戻ってきた。'], 7],
  inu_yuki: [['雪だ。犬が、うれしそうに、はしゃいでいる。'], ['雪が降ってきて、犬が、うれしそうにはしゃいでいた。'], 6],
  inu_usagi: [['犬と、うさぎが、じっと見つめあっている。'], ['犬とうさぎが、じっと見つめあっていた。'], 7],
  inu_kaeru: [['カエルが、ぴょん。犬が、びくっ。'], ['犬が、カエルの匂いをかいでいたら、カエルがぴょんって跳ねて、犬がびっくりしていた。'], 6],
  inu_kani: [['カニが、はさみをふりあげた。犬が、あとずさり。'], ['犬が、カニの匂いをかいだら、カニがはさみをふりあげて、犬があとずさりした。'], 6],
  inu_tomodachi: [['遠くの犬に、しっぽをふっている。'], ['遠くの犬に、うちの犬が、しっぽをぶんぶんふっていた。'], 4],
  inu_tanuki: [['たぬきと目が合って、犬が、固まっている。'], ['たぬきと目が合って、犬が、固まっていた。'], 6],
  inu_happa: [['落ち葉の中で、犬がぴょん。'], ['落ち葉の中で、犬が跳ねた。'], 4]
};
for (const [id, [sa, li, w]] of Object.entries(INU_FUN)) addW(ALLP, ALLS, V(1e6, id, 0, w, sa, li));
ALL_EV.push(...WEV.slice(inuFrom));
for (const p of Object.values(PLACES)) for (const s in p.ev) p.ev[s].sort((a, b) => a.t - b.t);
const inuPlan = (plan, weather) => { if (!plan.includes('neko')) plan = plan.filter(id => id !== 'inu_neko');
  if (weather === 'あめのちはれ') plan.push('inu_buruburu'); return plan; };

// その日の、ふせをするころ（日によって、すこしちがう）
const inuSitEnd = () => day ? 25 + (day.seed || 0) % 40 : 1e9;
// 散歩中は家でのしぐさを待たせる。しぐさ・声・字幕を同じ時計で動かす。
const gestureTime = {
  inu_nade: 7, inu_okaeri: 7, inu_suri: 9,
  inu_mimi: 3, inu_kunkun: 4, inu_akubi: 3.4, inu_ohara: 13,
  inu_yume: 7, inu_neko: 3.5, inu_wafu: 2.6, inu_maru: 4,
  inu_haa: 5, inu_pittari: 4, inu_buruburu: 3
};
const inuHome = () => {
  const close = dog.gesture?.id === 'inu_pittari' ? ss(0, 2, dog.gesture.t) : seen('inu_pittari') ? 1 : 0;
  // 縁側でも、甘える日は座布団の猫と反対側に座る。
  if (has('inu_suri')) {
    const near = dog.gesture?.id === 'inu_suri' ? ss(.25, 2, dog.gesture.t) : seen('inu_suri') ? 1 : 0;
    return L.px - (40 - 10*near - 3*close)*S;
  }
  if (place === 'engawa' && !has('inu_nade') && !has('inu_okaeri')) return L.px + (120 - 20*close)*S;
  return L.px - (40 - 13*close)*S;
};
function inuNote(id) {
  if (mode !== 'play' || !day || seen(id)) return;
  const e = evList().find(v => v.id === id);
  if (e) recordEvent(e, true);
}
const greeting = id => id === 'inu_okaeri' || id === 'inu_suri';
const together = id => id === 'inu_nade' || greeting(id);
// 絵日記では、起きている犬とのひとときだけを静かに繰り返す。記録は増やさない。
function prepareDog(dt, play) {
  if (play) updateGesture(dt);
  if (mode !== 'memory') return;
  const t = (memoryTime - nearStart) % 32;
  if (dog.gesture && !nearView) {
    dog.gesture.t += dt;
    if (dog.gesture.t >= gestureTime[dog.gesture.id]) dog.gesture = null;
    return;
  }
  dog.gesture = nearView && ph < 290 && inuHome() < L.px && t < gestureTime.inu_nade
    ? {id:'inu_nade', t} : null;
}
function petPose() {
  const k = dog.gesture;
  if (!together(k?.id)) return null;
  const end = gestureTime[k.id], start = k.id === 'inu_suri' ? 2.1 : 1.2;
  const look = ss(.1, 1, k.t) * (1-ss(end-1.1,end,k.t));
  const reach = ss(start,start+1.1,k.t) * (1-ss(end-2.3,end-1.2,k.t));
  const stroke = Math.sin((k.t-start-1.1)*3.6);
  return {look, reach, stroke};
}
function updateGesture(dt) {
  if (dog.gesture) {
    const k = dog.gesture;
    k.t += dt;
    // 視線が向き、体が寄ってから字幕を出す。
    const cue = {inu_suri:2.25, inu_nade:2.4, inu_okaeri:.65}[k.id];
    if (cue && k.t >= cue && !seen(k.id)) inuNote(k.id);
    if (k.t < gestureTime[k.id]) return;
    dog.gesture = null;
  }
  if (dog.mode !== 'home' || day.done || now < actionUntil) return;
  for (const id of day.plan) {
    if (!gestureTime[id] || seen(id) || quiet < evOfT(id)) continue;
    if (together(id) && ph > 24) continue;
    if (id === 'inu_neko' && cat.st !== 'sleep') continue;
    if (id === 'inu_maru' && ph >= 318) continue;
    if (ph >= 300 && id !== 'inu_maru' && id !== 'inu_yume') continue;
    if (id === 'inu_yume' && ph < 310) continue;
    if (id === 'inu_buruburu' && rainNow() > .02) continue;
    dog.gesture = {id, t:0};
    if (!together(id)) inuNote(id);
    if (id === 'inu_wafu') {
      sfx.tone(300,220,.09,.04,0,'triangle');
      sfx.tone(280,200,.07,.03,.12,'triangle');
    }
    if (id === 'inu_akubi') sfx.tone(700,380,.6,.015,0,'triangle');
    break;
  }
}

// ---- きょうみをもったものへ、いってみる ----
const T = (kind, upd, o = {}) => ({kind, t: 0, phase: 0, upd, ...o});
function inuWant(live) {
  const cool = k => (dog.cool[k] || -999) < quiet, rest = (k, s) => { dog.cool[k] = quiet + s; };
  const home = inuHome();
  const ft = inuFox(); if (ft) return ft;
  return inuWant2(cool, rest, home);
}
function inuFox() { // キツネがきたら、なにをしていても、いっしょに
  const cool = k => (dog.cool[k] || -999) < quiet, rest = (k, s) => { dog.cool[k] = quiet + s; }, near = dog.x === null ? inuHome() : dog.x;
  if (place !== 'umibe' && place !== 'engawa' && fox.st !== 'away' && fox.st !== 'gone' && fox.x > 0 && fox.x < W && Math.abs(fox.x - near) < 140 * S && cool('fox')) { rest('fox', 1e6);
    return T('fox', (k, dq) => { // キツネと、いっしょに
      if (k.phase === 0) { // キツネの、すこし前を。キツネがふりむいたら、むきあって「あそぼ」
        const fd = fox.dir || -1;
        if (fox.st === 'look') return {tx: fox.x + fd * 64 * S, act: 'bow', face: -fd};
        if (fox.st === 'walk' && fox.x > -40 * S && fox.x < W + 40 * S) return {tx: fox.x + fd * 60 * S, act: 'run', face: fd, keep: 1};
        k.phase = 1; }
      const out = (fox.dir || -1) < 0 ? -80 * S : W + 80 * S; // キツネといっしょに、画面のそとへ
      if (k.phase === 1) { if (Math.abs(dog.x - out) > 10 * S) return {tx: out, act: 'run', fast: 1}; k.phase = 2; k.t = 0; }
      if (k.phase === 2) { dog.x = out; if (k.t < 6) return {tx: out, act: 'run', hide: 1}; k.phase = 3; }
      return {tx: inuHome(), act: 'stand', face: -1, done: 1, fast: 1}; }); }
  return null;
}
function inuWant2(cool, rest, home) {
  if (bfly.st === 'come' && bfly.a > .8 && place !== 'umibe' && cool('chou')) { rest('chou', 70);
    return T('chou', k => k.t < 10 ? {tx: clamp(bfly.x + 4 * S, 30 * S, W - 30 * S), act: 'jump', face: bfly.x < dog.x ? -1 : 1, hop: 1} : {tx: inuHome(), act: 'stand', done: 1}); }
  if (amb('shabon') && since('shabon') > 6 && since('shabon') < 30 && cool('shabon')) { rest('shabon', 1e6);
    return T('shabon', k => k.t < 11 ? {tx: W * .25 + Math.sin(k.t * .8) * 40 * S, act: 'jump', face: Math.cos(k.t * .8) > 0 ? 1 : -1, hop: 1} : {tx: inuHome(), act: 'stand', done: 1}); }
  if (place === 'umibe' && amb('oonami') && (since('oonami') % 17) > 13 && (since('oonami') % 17) < 13.5 && cool('nami') && Math.random() < .7) { rest('nami', 45);
    return T('nami', k => { // なみうちぎわへ。なみがきたら、にげる
      if (k.phase === 0 && surgeNow() <= .25) {
        const x = inuHome() - 40*S;
        return {tx:x, ty:L.shore(x)-L.ground(x)+14*S, act:'sniff', face:-1};
      }
      if (k.phase === 0) { k.phase = 1; inuNote('inu_nami'); }
      return {tx: inuHome(), ty: 0, act: 'stand', face: -1, done: 1, fast: 1}; }); }
  if (amb('yuki') && since('yuki') > 2 && since('yuki') < 8 && cool('yuki')) { rest('yuki', 1e6);
    return T('yuki', k => k.t < 13 ? {tx: inuHome() + Math.sin(k.t * 1.3) * 55 * S, act: 'jump', face: Math.cos(k.t * 1.3) > 0 ? 1 : -1, hop: .5, keep: 1} : {tx: inuHome(), act: 'stand', done: 1}); }
  if (place === 'oka' && rabbit.st === 'sit' && since('usagi') > 4 && cool('usagi')) { rest('usagi', 1e6);
    return T('usagi', k => { if (k.t > 6 && k.t < 7) rabbit.stir = 2; if (rabbit.dir < 0) return {tx: inuHome(), act: 'watch', face: 1, done: k.t > 10}; // 右にいるうさぎは、ここから見る
    return k.t < 14 ? {tx: rabbit.x + 52 * S, act: 'watch', face: -1, slow: 1} : {tx: inuHome(), act: 'stand', done: 1, slow: 1}; }); }
  if (place === 'engawa' && frog.st === 'here' && cool('kaeru')) { rest('kaeru', 80);
    return T('kaeru', k => { // くんくん……ぴょん！
      if (k.phase === 0) { if (k.t > 4 && Math.abs(dog.x - L.stone[0] - 30 * S) < 4 * S && frog.hop > .9) { k.phase = 1; k.t = 0; inuNote('inu_kaeru'); } if (k.t > 16) k.phase = 2;
        return {tx: L.stone[0] + 30 * S, act: 'sniff', face: -1}; }
      if (k.phase === 1 && k.t < .6) return {tx: L.stone[0] + 60 * S, act: 'jump', face: -1, hop: 1, fast: 1};
      return {tx: inuHome(), act: 'stand', done: 1}; }); }
  if (place === 'umibe' && crab.st === 'here' && cool('kani')) { rest('kani', 90);
    return T('kani', (k,dt) => {
      if (k.phase === 0) { if (Math.abs(dog.x - crab.x - 34 * S) < 6 * S) { if ((k.near = (k.near || 0) + dt) > 1.8) { k.phase = 1; k.t = 0; crab.stir = 1.6; inuNote('inu_kani'); } } if (k.t > 18) k.phase = 2;
        return {tx: crab.x + 34 * S, act: 'sniff', face: -1}; }
      if (k.phase === 1 && k.t < .8) return {tx: crab.x + 80 * S, act: 'jump', face: -1, hop: .7, fast: 1};
      return {tx: inuHome(), act: 'stand', done: 1}; }); }
  if (seen('inu') && since('inu') > 4 && since('inu') < 8 && cool('tomo')) { rest('tomo', 1e6); inuNote('inu_tomodachi'); sfx.tone(560, 430, .12, .025, 0, 'triangle');
    return T('tomo', k => ({tx: inuHome(), act: 'watch', face: -1, wag: 1, done: k.t > 7})); }
  if (seen('tanuki') && tanu.peek < .35 && since('tanuki') < 7 && cool('tanuki')) { rest('tanuki', 1e6); inuNote('inu_tanuki');
    return T('tanuki', k => ({tx: inuHome(), act: 'watch', face: -1, done: k.t > 9})); }
  if (amb('ochiba') && fall.some(f => f.k === 'leaf' && Math.abs(f.x-home)<95*S && Math.abs(f.y-L.ground(home))<130*S) && cool('happa') && Math.random() < .004) { rest('happa', 60);
    return T('happa', k => ({tx: inuHome(), act: k.t < 1.6 ? 'jump' : 'stand', face: -1, hop: 1, done: k.t > 2.2})); }
  return null;
}

function stirDog() { dog.stir = 2.4; if (Math.random() < .3) sfx.tone(520, 420, .1, .02, .1, 'triangle'); }

// ---- 柴犬をかく（左むき。face が 1 なら右むき） ----
function shibaHead(hx, hy, c, o) {
  const pk = o.perk ? 2.4 * S : 0;
  // 顔が左右どちらを向いても耳先は風下へ。耳を立てた瞬間には控えめに。
  const wind = breeze.at(dog.x ?? L.px,.16);
  const bend = clamp(wind,-1,1.25) * (o.perk ? .7 : 1.9) * (wind && g.getTransform().a < 0 ? -1 : 1);
  for (const [a, b, d] of [[-6, -4, -4], [1, 5, 7]]) { // ぴんと立った耳
    g.fillStyle = c.fur; g.beginPath(); g.moveTo(hx + a * S, hy - 4 * S); g.lineTo(hx + ((a + b) / 2 + bend) * S, hy - 13 * S - pk); g.lineTo(hx + d * S, hy - 4 * S); g.fill();
    g.fillStyle = 'rgba(40,20,20,.22)'; g.beginPath(); g.moveTo(hx + (a + 1.4) * S, hy - 5 * S); g.lineTo(hx + ((a + b) / 2 + bend) * S, hy - 10.5 * S - pk); g.lineTo(hx + (d - 1.4) * S, hy - 5 * S); g.fill(); }
  circ(hx, hy, 7.6 * S, c.fur);
  g.fillStyle = c.fur; g.beginPath(); g.moveTo(hx - 4 * S, hy - 3.4 * S); g.quadraticCurveTo(hx - 11 * S, hy - 1.6 * S, hx - 13.6 * S, hy + 1.6 * S);
  g.lineTo(hx - 12.4 * S, hy + 3.8 * S); g.quadraticCurveTo(hx - 6 * S, hy + 6.4 * S, hx + 1 * S, hy + 5 * S); g.fill();
  ell(hx - 7 * S, hy + 3.4 * S, 6 * S, 2.8 * S, c.ura, -.15); ell(hx - .5 * S, hy + 3 * S, 4.6 * S, 3.6 * S, c.ura); // うらじろ
  if (c.tan) { circ(hx - 4.4 * S, hy - 4.4 * S, 1.1 * S, c.tan); circ(hx - 1 * S, hy - 4.6 * S, 1 * S, c.tan); } // まろまゆ
  circ(hx - 13.2 * S, hy + 1.5 * S, 1.6 * S, c.dark);
  if (o.closed || o.yawn > .3) { g.strokeStyle = c.dark; g.lineWidth = 1.1 * S; g.beginPath(); g.arc(hx - 5 * S, hy - 1.4 * S, 1.6 * S, .3, Math.PI - .3); g.stroke(); }
  else circ(hx - 5 * S, hy - 1.6 * S, 1.3 * S, c.dark);
  if (o.bark > .1) ell(hx-10*S,hy+5*S,3*S,o.bark*2.6*S,'#58292a');
  else if (o.yawn > .1) ell(hx - 9 * S, hy + 5.4 * S, 2.6 * S, 3 * S * o.yawn, '#6a2a30');
  else if (o.pant && !o.closed) ell(hx - 9 * S, hy + 6.4 * S + Math.abs(Math.sin(now * 7)) * 1.2 * S, 1.6 * S, 2.6 * S, '#e0707a');
}
function shibaTail(tx, ty, c, wag) { // くるんと、まいた尾
  g.save(); g.translate(tx, ty); g.rotate(wag);
  g.strokeStyle = c.fur; g.lineWidth = 4.4 * S; g.beginPath(); g.arc(0, -4 * S, 4.6 * S, .9, Math.PI * 2 + .2); g.stroke();
  g.strokeStyle = c.ura; g.lineWidth = 1.6 * S; g.beginPath(); g.arc(0, -4 * S, 2.8 * S, 1.6, Math.PI * 1.6); g.stroke(); g.restore();
}
function shibaStand(x, gy, c, o) { // たつ・はしる・ジャンプ・におい・あそぼのポーズ
  const run = o.run ? o.run : 0, bob = run ? Math.abs(Math.sin(now * 14)) * 1.6 * S : 0, jy = o.jump || 0, bow = o.act === 'bow' ? 1 : 0;
  ell(x, gy - 1 * S, 18 * S * (1 - Math.min(.5, jy / (40 * S))), 3 * S, 'rgba(0,0,0,.12)');
  g.save(); g.translate(0, -jy);
  g.strokeStyle = c.fur; g.lineWidth = 3.4 * S;
  for (const [bx, ph0, fr] of [[-10, 0, 1], [-6, Math.PI, 1], [8, Math.PI, 0], [12, 0, 0]]) {
    const sw = run ? Math.sin(now * 14 + ph0) * 5 * S : 0, hipY = gy - 11 * S - bob + (fr && bow ? 6 * S : 0);
    let fx = x + bx * S + sw, fy = gy;
    if (jy > 2 * S && fr) { fx = x + (bx - 8) * S; fy = gy - 6 * S; } else if (fr && bow) { fx = x + (bx - 12) * S; fy = gy - 1 * S; }
    line(x + bx * S, hipY, fx, fy); circ(fx, fy - .6 * S, 1.8 * S, c.ura); }
  const tilt = jy > 2 * S ? -.25 : bow ? -.28 : 0;
  g.save(); g.translate(x + 10 * S, gy - 15 * S - bob); g.rotate(tilt); g.translate(-x - 10 * S, -(gy - 15 * S - bob));
  shibaTail(x + 13 * S, gy - 21 * S - bob, c, o.wag);
  ell(x, gy - 16 * S - bob, 15 * S, 7.5 * S, c.fur); if (c.back) ell(x + 2 * S, gy - 20 * S - bob, 11 * S, 3 * S, c.back);
  ell(x - 2 * S, gy - 11.5 * S - bob, 11 * S, 2.6 * S, c.ura); ell(x - 12 * S, gy - 16 * S - bob, 4.6 * S, 6 * S, c.ura);
  ell(x - 13 * S, gy - 22 * S - bob, 5 * S, 7 * S, c.fur, -.5);
  const hdy = o.act === 'sniff' ? 13 * S : o.act === 'watch' ? -2 * S : bow ? 6 * S : 0, hdx = o.act === 'sniff' ? -4 * S : 0;
  shibaHead(x - 18 * S + hdx, gy - 28 * S - bob + hdy, c, o);
  if (o.act === 'sniff') for (let i = 0; i < 2; i++) circ(x - 36 * S - i * 4 * S, gy - 16 * S + hdy - i * 3 * S - Math.abs(Math.sin(now * 6 + i)) * 2 * S, .9 * S, 'rgba(255,255,255,.5)');
  g.restore(); g.restore();
}

function drawDog(dt, live, night) {
  dog.stir = Math.max(0, dog.stir - dt);
  const C0 = INU_COATS[inuCoat], c = {fur: r3(C0.fur), ura: r3(C0.ura), dark: ramp([[0, '#2a2020'], [230, '#0a080e']], ph), tan: C0.tan && r3(C0.tan), back: C0.back && r3(C0.back)};
  const home = inuHome(), dq = mode === 'play' ? dt : 0; // キツネやちょうちょと同じ、ほんとうの時間でうごく（さわって世界がとまっても、かさならないように）
  if (dog.x === null || mode !== 'play') { dog.x = home; dog.mode = 'home'; dog.task = null; dog.yo = 0; }
  const pet = petPose();
  const gesture = dog.gesture;
  const w = id => {
    if (gesture?.id !== id) return 0;
    const end = gestureTime[id];
    return ss(0, .28, gesture.t) * (1 - ss(end-.65, end, gesture.t));
  };
  const sleep = ss(302, 310, ph), stir = Math.sin(Math.min(1, dog.stir / 2.4) * Math.PI), belly = w('inu_ohara') * (1 - sleep);
  // きょうみのあるものが、あったら
  if (dog.mode === 'home' && live && ph < 290 && !gesture) { const t = now - lastInput > 3 ? inuWant(live) : inuFox(); if (t) { dog.task = t; dog.mode = 'out'; } }
  let pose = null;
  if (dog.mode === 'out' && dog.task.kind !== 'fox' && live) { const ft = inuFox(); if (ft) dog.task = ft; }
  if (dog.mode === 'out') { const k = dog.task; k.t += dq; if (ph >= 296 && k.kind !== 'fox') k.phase = 9;
    const r = k.phase === 9 ? {tx: home, act: 'stand', done: 1, fast: 1} : k.upd(k, dq);
    const dx = r.tx - dog.x, sp = (r.slow ? 34 : r.fast ? 160 : 120) * S, step = Math.min(Math.abs(dx), sp * dq);
    dog.x += Math.sign(dx) * step; dog.yo += clamp((r.ty || 0) - dog.yo, -70 * S * dq, 70 * S * dq);
    const moving = Math.abs(dx) > (r.act === 'bow' && !r.keep ? 10 : 3) * S;
    if (moving) dog.face = k.kind === 'kani' && k.phase === 1 ? -1 : Math.sign(dx); else if (r.face) dog.face = r.face;
    if (live && !r.hide && dog.x >= 0 && dog.x <= W) {
      if (k.kind === 'fox' && r.act === 'run' && fox.st === 'walk' && fox.x>0 && fox.x<W) inuNote('inu_kitsune');
      if (k.kind === 'usagi' && !moving && r.act === 'watch' && rabbit.st === 'sit') inuNote('inu_usagi');
      if (r.act === 'jump' && !seen('inu_'+k.kind) && ['chou','shabon','yuki','happa'].includes(k.kind)) inuNote('inu_'+k.kind);
    }
    pose = {act: moving && !r.hop ? (r.slow ? 'walk' : 'run') : r.act, run: (moving && !r.hop) || r.keep ? 1 : 0, hop: r.hop, hide: r.hide, wag: r.wag};
    if (r.done && !moving && Math.abs(dog.yo) < 1 * S) { dog.mode = 'home'; dog.task = null; dog.sitUntil = quiet + 18; dog.face = -1; } }
  else { dog.x = home; dog.yo = 0; }
  const x = dog.x, gy = L.ground(x) + (place === 'umibe' ? 4 * S : 2 * S) + dog.yo;
  if (!pose?.hide) daylight.cast('dog',x,gy,1-sleep*.48);
  const perk = Math.max(w('inu_mimi'), w('inu_neko'), w('inu_wafu'), stir) > .3 || (pose && (pose.act === 'watch' || pose.act === 'run' || pose.act === 'bow'));
  const yawn = w('inu_akubi'), pant = w('inu_haa') || (season === 'natsu' && !has('inu_haa') && ph < 140 && sleep < .5) || (pose && pose.act !== 'sniff');
  const hello = pet?.look || 0;
  const lean = pet ? pet.reach * (.86 + .14 * pet.stroke) : 0;
  const wagK = (hello > .1 && lean < .5) || stir > .1 || (pose && (pose.wag || pose.act === 'bow' || pose.act === 'jump')) ? 1 : 0, wag = Math.sin(now * (wagK ? 16 : 4)) * (wagK ? .5 : sleep > .5 ? 0 : .15);
  const shake = w('inu_buruburu'), sx = Math.sin(now * 30) * shake * 3.5 * S;
  if (pose) { if (pose.hide) return;
    const jump = pose.hop ? Math.abs(Math.sin(now * 4.2)) * 18 * S * pose.hop : 0;
    g.save(); if (dog.face > 0) { g.translate(x * 2, 0); g.scale(-1, 1); }
    const far = place === 'umibe' ? 1 - clamp(-dog.yo / (120 * S), 0, .3) : 1; // 海のほうへいくと、すこし小さく
    g.translate(x, gy); g.scale(far, far); g.translate(-x, -gy);
    shibaStand(x, gy, c, {act: pose.act, run: pose.run, jump, perk, pant, wag});
    g.restore(); return; }
  const sitEnd = Math.max(inuSitEnd(), dog.sitUntil);
  const sitting = mode === 'title' ? 1 : belly > .5 || sleep > .5 ? 0 : Math.max(hello, 1 - ss(sitEnd, sitEnd + 2, quiet));
  const doze = gesture ? 0 : (1 - sleep) * (Math.sin(now * .05 + 2) > .75 ? 1 : 0) * (1 - sitting), down = Math.max(sleep, doze * .8), sniff = w('inu_kunkun');
  const glance = w('inu_neko');
  const bark = w('inu_wafu') && gesture.t < .65 ? Math.abs(Math.sin(gesture.t*10)) : 0;
  const ho = {perk, yawn, bark, pant: pant && sleep < .5, closed: false};
  function restingHead(hx, hy, closed=false) {
    g.save();
    g.translate(hx + lean*2*S, hy - (hello*3 - lean*4 + glance*5 + yawn*4 + bark*3)*S);
    if (glance > .5 && L.cat > x) g.scale(-1,1);
    g.rotate(hello*.24 - lean*.39 + (yawn*.38 + bark*.24) + sniff*Math.sin(now*10)*.14);
    shibaHead(0,0,c,{...ho,closed:closed || lean > .4});
    g.restore();
  }
  if (sitting > .01) { g.globalAlpha = sitting; // おすわり
    g.save();
    const facePerson = hello > .5 && x < L.px;
    // 向きを変える瞬間は胴を正面に寄せ、座る位置を保つ。
    const profile = Math.abs(1 - 2*hello);
    if (facePerson) { g.translate(2*x, 0); g.scale(-1, 1); }
    ell(x + 6 * profile * S, gy - 1 * S, 18 * S, 3 * S, 'rgba(0,0,0,.12)');
    shibaTail(x + 12 * profile * S + sx, gy - 10 * S, c, wag);
    ell(x + 5 * profile * S + sx, gy - 8 * S, 11 * S, 8 * S, c.fur); ell(x - 2 * profile * S + sx, gy - 19 * S, 8 * S, 13 * S, c.fur, .25); if (c.back) ell(x + 2 * profile * S + sx, gy - 22 * S, 4 * S, 9 * S, c.back, .25);
    ell(x - 6 * profile * S + sx, gy - 18 * S, 4.4 * S, 9 * S, c.ura, .25);
    g.strokeStyle = c.fur; g.lineWidth = 3.4 * S; line(x - 7 * profile * S, gy - 12 * S, x - 8 * profile * S, gy - 1 * S); line(x - 3 * profile * S, gy - 12 * S, x - 3 * profile * S, gy - 1 * S);
    circ(x - 8 * profile * S, gy - 1.4 * S, 1.8 * S, c.ura); circ(x - 3 * profile * S, gy - 1.4 * S, 1.8 * S, c.ura);
    const hx = x - 6 * profile * S + sx + glance*5*S;
    const hy = gy - 35 * S - sniff * 3 * S + Math.sin(now * 1.3) * .5 * S;
    restingHead(hx, hy);
    g.restore();
    if (pet && facePerson && pet.reach > 0) {
      drawPetting(2*x-hx-lean*2*S, hy-(hello*3-lean*4)*S, pet);
    }
    if (sniff > .3) for (let i = 0; i < 2; i++) circ(x - 22 * S - i * 4 * S, gy - 40 * S - i * 3 * S - Math.abs(Math.sin(now * 6 + i)) * 2 * S, .9 * S, `rgba(255,255,255,${.5 * sniff})`);
    g.globalAlpha = 1; }
  if (sitting < .99) { g.globalAlpha = 1 - sitting; // ふせ・ねる・おなか
    ell(x, gy - 1 * S, 26 * S, 3.6 * S, 'rgba(0,0,0,.12)');
    if (belly > .5) { // おなかをだして、ころん
      g.strokeStyle = c.fur; g.lineWidth = 3.4 * S; const kick = Math.sin(now * .8) * 1.5 * S;
      for (const [a, b, d] of [[-10, -13, kick], [-3, -4, 0], [9, 12, -kick], [15, 20, 0]]) { line(x + a * S, gy - 12 * S, x + b * S, gy - 22 * S + d); circ(x + b * S, gy - 22 * S + d, 1.8 * S, c.ura); }
      ell(x, gy - 8 * S, 20 * S, 8 * S, c.fur); ell(x + 1 * S, gy - 11 * S, 14 * S, 4.4 * S, c.ura);
      shibaTail(x + 20 * S, gy - 2 * S, c, Math.sin(now * 3) * .3);
      shibaHead(x - 23 * S, gy - 9 * S, c, {closed: true});
    } else {
      const pad = w('inu_yume') && sleep > .5 ? Math.sin(now * 12) * 2.4 * S : 0;
      if (sleep < .5) shibaTail(x + 15 * S + sx, gy - 13 * S, c, wag);
      ell(x + sx, gy - 8 * S, 20 * S - sleep * 2 * S, 8 * S + Math.sin(sleep > .5 ? breathPhase(now) : now * 1.4) * (sleep > .5 ? .95 : .6) * S, c.fur); if (c.back) ell(x + 2 * S + sx, gy - 13 * S, 14 * S, 3 * S, c.back);
      ell(x - 4 * S + sx, gy - 3.4 * S, 14 * S, 2.6 * S, c.ura);
      if (sleep >= .5) { g.strokeStyle = c.fur; g.lineWidth = 4 * S; g.beginPath(); g.moveTo(x + 17 * S, gy - 8 * S); g.quadraticCurveTo(x + 22 * S, gy - 1 * S, x + 8 * S, gy - 1.6 * S); g.stroke(); }
      g.strokeStyle = c.fur; g.lineWidth = 3.4 * S; line(x - 13 * S, gy - 3 * S, x - 27 * S + pad, gy - 2 * S); line(x - 9 * S, gy - 2 * S, x - 23 * S - pad, gy - 1 * S);
      circ(x - 27 * S + pad, gy - 2 * S, 1.9 * S, c.ura); circ(x - 23 * S - pad, gy - 1 * S, 1.9 * S, c.ura);
      const curl = gesture?.id === 'inu_maru' ? ss(0, 2, gesture.t) : seen('inu_maru') ? 1 : 0;
      const hy = lerp(gy - 20 * S - sniff * 3 * S, gy - 9 * S, down), hx = x - 18 * S - down * 6 * S + curl*13*S;
      restingHead(hx+sx+glance*8*S,hy,down>.5);
      if (sniff > .3 && down < .5) for (let i = 0; i < 2; i++) circ(hx - 16 * S - i * 4 * S, hy - 2 * S - i * 3 * S - Math.abs(Math.sin(now * 6 + i)) * 2 * S, .9 * S, `rgba(255,255,255,${.5 * sniff})`);
      if (sleep > .5 && ph > 320) { g.fillStyle = `rgba(255,255,255,${.35 * Math.abs(Math.sin(now * .7))})`; g.font = `${9 * S}px 'Klee One', sans-serif`; g.fillText('z', hx + 4 * S, hy - 14 * S - (now % 3) * 2 * S); }
    }
    g.globalAlpha = 1; }
}
