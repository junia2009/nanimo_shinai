// なにもしない ― 遊びのながれ：一日・さわったとき・絵日記・音

const $ = id => document.getElementById(id);

// ---- 状態 ----
let mode = 'title';          // title | play | diary
let day = null;              // いまの一日
let place = 'oka', season = REAL, P = BASE;
let lastInput = 0, quiet = 0, ph = 0, now = 0, prevNow = 0;
let anchor = null, menuTimer = 0, sayTimer = 0, savedAt = 0, snapAt = 0, endAt = 0;

const setSeason = s => { season = s; P = {...BASE, ...PALS[s]}; };
const evList = () => PLACES[day.place].ev[day.season];
// できごとの時間は、日によって、すこしずつずれる（ひるまのものだけ。空の色や、雨や、夜のものは、そのまま）
const NOJIT = new Set(['ame', 'niji', 'niji2', 'amagaeru', 'tsuchi', 'inu_buruburu', 'yuyake', 'chime', 'kinenbi', 'kirehare', 'asagiri', 'kumorizora', 'kyoufuu']);
const NEKO_REL = new Set(['akubi', 'koneko', 'negoto', 'kezukuroi', 'shippo', 'mimi', 'meaatta', 'inu_neko']); // ねこがきてからのこと
const jitT = (id, t) => { if (!day || t <= 5 || t >= 140 || NOJIT.has(id)) return t; const h = hashStr(`${day.seed || 0}~${id}`) % 1000 / 1000; return Math.round(t * (.6 + h * .9)); };
const evT = e => e.id === 'yuki' && day.weather === 'ゆき' ? 3 : e.id === 'tsuki' && day.moon != null ? moonRiseT(day.moon) : NEKO_REL.has(e.id) ? e.t + jitT('neko', 60) - 60 : jitT(e.id, e.t);
const dirOf = id => day && hashStr(`${day.seed || 0}^${id}`) % 2 ? 1 : -1; // どっちから、くるか
const evOfT = id => { const e = day && evList().find(v => v.id === id); return e ? evT(e) : 1e9; };
const has = id => !!day && day.plan.includes(id);
const seen = id => !!day && day.lines.includes(id);
// その景色が、いま見えているか（タイトル画面では、場所と季節の気配だけ）
const amb = id => mode === 'title' ? TITLE_AMB[place][season].includes(id) : has(id) && quiet >= evOfT(id);

// ---- 保存（絵日記と、えらんだ場所） ----
const KEY = 'nanimo_diary', PREF = 'nanimo_pref';
let book = {days: []};
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && Array.isArray(s.days)) book = s; } catch (e) {}
try { const p = JSON.parse(localStorage.getItem(PREF) || 'null'); if (p && PLACES[p.place]) place = p.place; if (p?.sound === false) $('snd').checked = false; } catch (e) {}
const store = () => {
  for (let i = 0; i < 3; i++) { try { localStorage.setItem(KEY, JSON.stringify(book)); return; }
    catch (e) { const old = book.days.find(d => d.img && d !== day); if (!old) return; old.img = ''; } } // 容量が足りなければ古い絵から手放す
};
const ymd = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const jdate = s => { const [y, m, d] = s.split('-').map(Number); const w = '日月火水木金土'[new Date(y, m - 1, d).getDay()]; return `${m}月${d}日（${w}）`; };
const dSeason = d => SEASONS[d.season] ? d.season : seasonOf(Number(String(d.date).split('-')[1]));
const dPlace = d => PLACES[d.place] ? d.place : 'oka';
const catText = (d, id, s) => ['neko', 'akubi', 'koneko', 'negoto', 'kezukuroi', 'shippo', 'mimi', 'meaatta'].includes(id) && d && COATS[d.coat] ? s.replace('猫', COATS[d.coat].name) : s; // その日のねこの毛色で
const giftTag = d => d.gift && GIFTS[d.gift] ? `<canvas class="gift" width="96" height="96" data-g="${d.gift}" title="${GIFTS[d.gift]}" aria-label="猫のおみやげ：${GIFTS[d.gift]}"></canvas>` : '';
// その日の言いかた（同じ日なら、いつも同じ）
const hashStr = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const vix = (d, e, n) => hashStr(`${d.seed || 0}|${d.date}|${e.id}`) % n;
function catArrival(d, e) {
  if (e.id === 'koneko' && d.kittenDays === 0) {
    return [['猫のそばに、小さな子猫がやってきた。'],['猫の隣で、小さな子猫が丸くなった。']];
  }
  if (e.id === 'koneko' && d.kittenDays > 0) {
    const text = d.kittenDays >= 7 ? '猫の隣に、見覚えのある子猫。ずいぶん大きくなった。' : '猫の隣に、あの子猫がまた来た。';
    return [[text],[text]];
  }
  if (e.id !== 'neko') return null;
  const where = {oka:'隣', engawa:'座布団の上', mori:'切り株のそば', umibe:'砂の上'}[dPlace(d)];
  const pose = {maru:'丸くなった', kobako:'前足をしまって座った', hesoten:'おなかを見せて寝転んだ'}[d.pose];
  if (!pose) return null;
  const text = `${d.reunion ? 'あの猫が、また' : '猫が、'}${where}で${pose}。`;
  return [[text], [text]];
}
const textsOf = (d, e) => firstTexts(d, e) || catArrival(d,e) || (e.dyn && e.dyn(d)) || [e.says || [e.say], e.lines || [e.line]]; // 月のように、その日できまる言いかたもある
const sayOf = (d, e) => { const a = textsOf(d, e)[0]; return a[vix(d, e, a.length)]; };
const lineOf = (d, e) => { const a = textsOf(d, e)[1]; return a[vix(d, e, a.length)]; };
// 絵日記には、その日いちばん心にのこったものを、6つまで
const diaryPick = (d, evs) => { const vis = evs.filter(e => !e.hide); if (vis.length <= 6) return vis;
  const sc = e => e.w + (hashStr(`${d.seed || 0}${e.id}`) % 100) / 200, keep = new Set([...vis].sort((a, b) => sc(b) - sc(a)).slice(0, 6));
  return vis.filter(e => keep.has(e)); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

// ---- 一日のはじまり ----
// 絵日記を開いた回数や、まだ出会っていない予定は数えない。
function companions() {
  const cats = book.cats ||= {};
  let visits = 0;
  for (const d of book.days) {
    if (d.lines.includes('neko') && COATS[d.coat]) cats[dPlace(d)] = d.coat;
    rememberKitten(d);
    if (d.quiet >= 30) visits++;
  }
  // 古い絵日記が60件の枠から外れても、覚えたことは残す。
  book.visits = Math.min(3, Math.max(book.visits || 0, visits));
  return {familiar: cats[place], visits: book.visits};
}
function newDay(date = new Date()) {
  const {familiar, visits} = companions();
  const weather = pick(SEASONS[season].weather);
  let plan = PLACES[place].ev[season].filter(e => Math.random() < e.p).map(e => e.id);
  if (weather === 'ゆき' && !plan.includes('yuki')) plan.push('yuki');
  if (weather === 'あめのちはれ') plan = [...plan.filter(id => !RAIN_SKIP.includes(id)), 'ame', 'niji', ...(place === 'oka' || place === 'mori' ? ['amagaeru'] : [])];
  if (familiar && !plan.includes('neko') && Math.random() < .45) plan.push('neko');
  plan.unshift(visits >= 3 ? 'inu_suri' : visits ? 'inu_okaeri' : 'inu_nade');
  if (!plan.includes('neko')) plan = plan.filter(id => id !== 'akubi'); // あくびは、ねこがきた日だけ
  const wp = worldPlan(plan, weather, place, season, date); plan = inuPlan(wp.plan, weather); // ほんとうの月と、こよみと
  const coat = familiar && Math.random() < .65 ? familiar : pick(Object.keys(COATS));
  const reunion = plan.includes('neko') && coat === familiar;
  const pose = pick(season === 'natsu' ? ['maru', 'kobako', 'hesoten'] : ['maru', 'maru', 'kobako']);
  day = {date: ymd(date), place, season, weather, coat, pose, reunion, seed: Math.floor(Math.random() * 1e6), moon: wp.moon, kinen: wp.kinen, plan, lines: [], quiet: 0, img: '', w: 0, end: '', done: false};
  grow(day);
  book.days.push(day); if (book.days.length > 60) book.days.shift();
  store();
}
// 最後の一日は、最初のできごとの前でも日付をまたいでも再開できる。
function resumable() {
  const last = book.days.at(-1);
  return last && !last.done ? last : null;
}
function enterDay(fresh) {
  const r = resumable();
  if (r && !fresh) {
    day = r; place = dPlace(r); $('place').value = place;
  } else {
    // 始め直すとき、まだ何も起きていない日は空の絵日記にしない。
    if (r && !r.lines.length && !r.img && !r.gift) book.days.pop();
    else if (r) r.done = true;
    newDay();
  }
  setSeason(day.season);
  quiet = ph = day.quiet; snapAt = 0; endAt = 0;
  makeClouds(day.weather === 'はれ' ? 5 : 9);
  resetScene();
  // 前日の鳴き声の待ち時間を、新しい日に持ち越さない。
  for (const key of Object.keys(sfx)) if (key.endsWith('At')) sfx[key] = 0;
  if (seen('neko')) cat.st = day.gift ? 'gone' : 'sleep';
  if (seen('kotori') || seen('kamome')) bird.st = 'perch';
}

// ---- さわったとき：罰はない。世界がすこし待ってくれるだけ ----
function poke(kind, e) {
  if (mode !== 'play') return;
  if (kind === 'move') {
    const x = e.clientX, y = e.clientY;
    if (!anchor) { anchor = {x, y}; return; }
    if (Math.hypot(x - anchor.x, y - anchor.y) < 5) return;
    anchor = {x, y};
  }
  const t = performance.now() / 1000;
  if (t - lastInput > 1.5) stirScene();
  lastInput = t;
  showMenu();
}
addEventListener('mousemove', e => poke('move', e));
addEventListener('pointerdown', e => { if (e.target !== $('menuBtn')) poke('down', e); });
addEventListener('touchstart', e => poke('touch', e), {passive: true});
addEventListener('keydown', e => {
  if (mode === 'diary' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { turn(e.key === 'ArrowLeft' ? -1 : 1); return; }
  poke('key', e);
});
addEventListener('wheel', e => poke('wheel', e), {passive: true});
addEventListener('resize', resize);

function showMenu() { $('menuBtn').classList.add('on'); clearTimeout(menuTimer); menuTimer = setTimeout(() => $('menuBtn').classList.remove('on'), 4000); }
let actionUntil = 0;
function sayAction(text, sec = 3.6) {
  actionUntil = now + Math.min(2.6, sec);
  say(text, sec);
  $('say').classList.add('action');
}
function say(text, sec = 7) { const el = $('say'); el.textContent = text; el.classList.remove('action'); el.classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => el.classList.remove('on'), sec * 1000); }

// ---- 絵日記 ----
function diaryText(d) {
  const list = PLACES[dPlace(d)].ev[dSeason(d)];
  const evs = d.lines.map(id => list.find(e => e.id === id) || ALL_EV.find(e => e.id === id)).filter(Boolean);
  const ls = diaryPick(d, evs).map(e => catText(d, e.id, lineOf(d, e)));
  if (d.gift && GIFTS[d.gift]) ls.push(giftLine(d));
  if (!ls.length) ls.push(evs.length ? 'ぼんやり、外を眺めていた。' : '今日は、ただぼんやりした。それでいい。');
  const end = OLD_END.reduce((t, [k, v]) => t.split(k).join(v), d.end || '');
  if (end) ls.push(end);
  return ls; // できごとごとに、行をかえる
}
// まえの版で、かなで書かれた、むすびの言葉
const OLD_END = [['そのまま、ねむってしまった。', 'そのまま、眠ってしまった。'], ['なんにもしなかったけど', '何もしなかったけど'], ['きょうは、それだけ。', '今日は、それだけ。'], ['またあした、ここにこよう。', 'また明日、ここに来よう。']];
function snap() { // いちばん心にのこった場面を、絵日記の絵にする
  try {
    layout();
    const cw = Math.min(W, 620 * S), ch = Math.min(H, cw * .7);
    const cx = clamp(L.focus[0] - cw / 2, 0, W - cw), cy = clamp(L.focus[1] - ch, 0, H - ch);
    const o = document.createElement('canvas'), oc = o.getContext('2d'); o.width = 400; o.height = 280;
    oc.filter = `brightness(${1 + ss(150, 260, ph) * .5})`;
    oc.drawImage(cv, cx * DPR, cy * DPR, cw * DPR, ch * DPR, 0, 0, 400, 280);
    day.img = o.toDataURL('image/jpeg', .72);
    day.sceneAt = ph;
    day.sceneLines = day.lines.length;
    store();
  } catch (e) {}
}
let pageIdx = 0, diaryDays = [];
function openDiary(ending) {
  saveProgress();
  if (mode === 'play' && day?.lines.length && !day.img) snap();
  const fromPlay = mode === 'play';
  $('menuBtn').hidden = true; $('say').classList.remove('on');
  mode = 'diary'; $('menuBtn').classList.remove('on'); $('title').hidden = true;
  const days = diaryDays = book.days.filter(d => d.lines.length || d.done);
  $('pages').innerHTML = days.length ? days.map((d, index) => `<article class="page">
      <h3>${esc(jdate(d.date))}<span>${esc(PLACES[dPlace(d)].name)}・${esc(SEASONS[dSeason(d)].name)}・${esc(WX_NAME[d.weather] || d.weather)}</span></h3>
      ${typeof d.img === 'string' && d.img.startsWith('data:image/jpeg') ? `<figure><img src="${d.img}" alt="その日の絵">${giftTag(d)}${memoryButton(index)}</figure>` : `<figure class="blank">${giftTag(d)}${memoryButton(index)}</figure>`}
      <p class="lines">${diaryText(d).map(t => esc(t).replace(/([、。！？」…])/g, '$1<wbr>')).join('<br>')}</p></article>`).join('')
    : '<div class="empty">まだ、何も書かれていません。<br>何もしない一日を、過ごしてみてください。</div>';
  for (const c of document.querySelectorAll('canvas.gift')) { const x = c.getContext('2d'); x.scale(2, 2); drawGift(x, c.dataset.g, 24, 24, 2.6); }
  $('nav').hidden = days.length < 2;
  $('saveBtn').hidden = !days.length;
  $('saveStatus').textContent = '';
  $('backBtn').hidden = !fromPlay || !day || day.done;
  $('newDayBtn').hidden = !ending;
  $('diary').hidden = false;
  pageIdx = Math.max(0, days.length - 1);
  requestAnimationFrame(() => turn(0, true));
}
function turn(dir, jump) {
  const ps = $('pages').children; if (!ps.length) return;
  pageIdx = clamp(pageIdx + dir, 0, ps.length - 1);
  ps[pageIdx].scrollIntoView({behavior: jump ? 'auto' : 'smooth', block: 'nearest', inline: 'center'});
  $('prev').disabled = pageIdx === 0; $('next').disabled = pageIdx === ps.length - 1;
}
$('pages').addEventListener('scroll', () => { const p = $('pages'); pageIdx = Math.round(p.scrollLeft / (p.clientWidth + 16));
  $('prev').disabled = pageIdx === 0; $('next').disabled = pageIdx >= p.children.length - 1; }, {passive: true});
$('prev').addEventListener('click', () => turn(-1));
$('next').addEventListener('click', () => turn(1));

// ---- 画面のうつりかわり ----
function play(fresh) {
  $('title').hidden = true; $('diary').hidden = true;
  if (!day || day.done || fresh) enterDay(fresh);
  $('menuBtn').hidden = false;
  actionUntil = 0;
  mode = 'play'; anchor = null; playStart = now; openDone = false;
  lastInput = performance.now() / 1000;
  if (quiet < 3) say('何もしなくて、いいよ。', 5);
}
function titleScene() { day = null; ph = 0; setSeason($('season').value || REAL); makeClouds(5); resetScene(); }
function toTitle() {
  saveProgress();
  mode = 'title'; $('diary').hidden = true; $('title').hidden = false; $('say').classList.remove('on');
  titleScene();
  refreshTitle();
}
function refreshTitle() {
  const r = resumable();
  $('contBtn').disabled = !r;
  $('contBtn').textContent = '続きから';
  if (r) {
    const detail = document.createElement('small');
    detail.textContent = PLACES[dPlace(r)].name + '・' + SEASONS[dSeason(r)].name;
    $('contBtn').append(detail);
  }
  $('startBtn').textContent = r ? '新しくはじめる' : 'はじめる';
  $('startBtn').className = 'btn ' + (r ? 'sub' : 'go');
}
$('season').innerHTML = `<option value="">暦の${SEASONS[REAL].name}</option>` +
  Object.entries(SEASONS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
$('place').innerHTML = Object.entries(PLACES).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
$('place').value = place;
$('season').addEventListener('change', titleScene);
$('place').addEventListener('change', e => { place = e.target.value; titleScene();
  savePrefs(); });
function savePrefs() {
  try { localStorage.setItem(PREF, JSON.stringify({place: $('place').value, sound: $('snd').checked})); } catch (err) {}
}
$('startBtn').addEventListener('click', () => { sfx.init($('snd').checked); play(true); });
$('contBtn').addEventListener('click', () => { sfx.init($('snd').checked); play(false); });
$('diaryBtn').addEventListener('click', () => openDiary(false));
$('menuBtn').addEventListener('click', () => openDiary(false));
$('backBtn').addEventListener('click', () => play(false));
$('newDayBtn').addEventListener('click', () => { day = null; play(true); });
$('homeBtn').addEventListener('click', toTitle);
$('snd').addEventListener('change', e => { sfx.set(e.target.checked); savePrefs(); });

// ---- 音 ----
const sfx = {
  ctx: null, master: null, wind: null, sea: null, rain: null, brook: null, on: true, cricketAt: 0, chirpAt: 0, semiAt: 0, furinAt: 0, owlAt: 0, tonbiAt: 0, hibariAt: 0, kijiAt: 0, kakkouAt: 0, geroAt: 0, mejiroAt: 0, chidoriAt: 0, chickAt: 0, hotoAt: 0, aobaAt: 0, kiriAt: 0, mooAt: 0, tanchoAt: 0, higuAt: 0, beeAt: 0,
  init(on) {
    this.on = on;
    if (this.ctx) { this.set(on); return; }
    try {
      const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = c.createGain(); this.master.gain.value = on ? .9 : 0; this.master.connect(c.destination);
      const buf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = buf.getChannelData(0); let last = 0;
      for (let i = 0; i < d.length; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
      const noise = (freq, gain) => { const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
        const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = freq; const gn = c.createGain(); gn.gain.value = gain;
        src.connect(lp); lp.connect(gn); gn.connect(this.master); src.start(Math.random()); return gn; };
      this.wind = noise(500, .12); this.sea = noise(900, 0); this.rain = noise(3200, 0); this.brook = noise(1700, 0);
      this.space = makeSoundscape(c,this.master);
    } catch (e) { this.ctx = null; }
  },
  set(on) { this.on = on; if (this.master) this.master.gain.setTargetAtTime(on ? .9 : 0, this.ctx.currentTime, .3); },
  tone(f1, f2, dur, vol, at = 0, type = 'sine', output = this.master) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime + at, o = c.createOscillator(), e = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + .01); e.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(e); e.connect(output); o.start(t); o.stop(t + dur + .05);
  },
  birdTone(a,b,duration,volume,delay=0) {
    this.tone(a,b,duration,volume,delay,'sine',this.space?.birdInput);
  },
  song() { // 鳥のこえ
    if (place === 'umibe') { this.birdTone(1900, 1300, .28, .035); this.birdTone(1800, 1250, .3, .03, .4); } // ウミネコ：ミャー
    else if (season === 'haru') { this.birdTone(1150, 1200, .8, .05); this.birdTone(1900, 1400, .16, .05, 1); this.birdTone(2500, 1800, .3, .05, 1.2); }
    else if (season === 'fuyu') { for (let i = 0; i < 2; i++) this.birdTone(4300, 3000, .06, .04, i * .18); }
    else { const n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) this.birdTone(rnd(2600, 3200), rnd(3800, 4600), .09, .05, i * .13); }
  },
  chirp() { if (place === 'umibe') this.birdTone(1700, 1200, .2, .03); else { this.birdTone(3400, 2600, .08, .05); this.birdTone(3600, 2800, .08, .04, .1); } },
  furin() { for (const [f, v] of [[2950, .03], [4420, .018], [5890, .01]]) this.tone(f, f * .998, 2.4, v); }, // ちりん
  frog() { this.tone(330, 250, .07, .05, 0, 'square'); this.tone(320, 240, .07, .045, .16, 'square'); },  // ケロケロ
  semi(v) { // セミ：ミーン、ミーン
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), am = c.createGain(), bp = c.createBiquadFilter(), e = c.createGain();
    o.type = 'sawtooth'; o.frequency.value = 3100; l.frequency.value = 7; lg.gain.value = .5; am.gain.value = .5;
    bp.type = 'bandpass'; bp.frequency.value = 4000; bp.Q.value = 4;
    l.connect(lg); lg.connect(am.gain);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .7); e.gain.setValueAtTime(v, t + 2.4); e.gain.linearRampToValueAtTime(0, t + 3.4);
    o.connect(bp); bp.connect(am); am.connect(e); e.connect(this.master); o.start(t); l.start(t); o.stop(t + 3.5); l.stop(t + 3.5);
  },
  hoot() { this.tone(430, 390, .32, .05); this.tone(450, 380, .5, .045, .6); }, // ホウ、ホウ
  drum() { for (let i = 0; i < 12; i++) this.tone(1300, 700, .025, .05 * (1 - i / 16), i * .055, 'triangle'); }, // コココココ
  tonbi() { this.tone(2300, 1700, .9, .028); for (let i = 0; i < 3; i++) this.tone(2000, 1550, .16, .024, 1 + i * .2); }, // ピーヒョロロ
  higurashi() { for (let i = 0; i < 9; i++) this.tone(4900 - i * 60, 4400 - i * 60, .13, .014 * (1 - i / 11), i * .17); }, // カナカナカナ
  rumble() { this.tone(70, 38, 2.6, .09, 1.2, 'triangle'); this.tone(52, 34, 3, .07, 1.4); }, // ゴロゴロ
  hibari() { const n = 6 + Math.floor(Math.random() * 6); for (let i = 0; i < n; i++) { const f = rnd(2800, 5200); this.tone(f, f * rnd(.8, 1.2), .07, .022, i * .09); } }, // ピーチクパーチク
  kiji() { this.tone(950, 1250, .13, .05, 0, 'square'); this.tone(1000, 1300, .16, .05, .2, 'square'); }, // ケーン
  kakkou() { this.tone(760, 740, .26, .045); this.tone(610, 590, .4, .045, .34); }, // カッコー
  gero() { const f = rnd(260, 400); this.tone(f, f * .8, .08, .014, 0, 'square'); this.tone(f, f * .8, .07, .012, .12, 'square'); },
  chi(f = 5000) { this.tone(f, f * .9, .07, .025); },
  hototogisu() { [[1900, 2300], [2300, 2200], [2300, 2100], [2000, 2400], [2400, 1900]].forEach(([a, b], i) => this.tone(a, b, .11, .03, i * .14)); }, // トッキョキョカキョク
  aobazuku() { this.tone(560, 520, .16, .045); this.tone(560, 520, .16, .045, .32); }, // ホッホッ
  kirigirisu() { this.tone(2900, 3100, .35, .012, 0, 'sawtooth'); this.tone(3300, 2800, .06, .02, .45, 'square'); }, // ギーッチョン
  moo() { this.tone(170, 130, 1.3, .035, 0, 'triangle'); this.tone(340, 260, 1.3, .012, 0, 'triangle'); }, // モー
  koo() { this.tone(950, 720, .45, .035, 0, 'triangle'); this.tone(1000, 760, .4, .03, .5, 'triangle'); }, // クォーン
  buzz() { this.tone(225, 235, .7, .01, 0, 'sawtooth'); },
  boom() { this.tone(90, 38, 1.1, .1, .7); this.tone(160, 60, .4, .04, .7, 'triangle'); },
  tick() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, umi = place === 'umibe';
    this.sea.gain.setTargetAtTime(umi ? .05 + .12 * Math.max(0, Math.sin(now * .9 + .6)) + surgeNow() * .12 : 0, t, .25); // 波：よせては、かえす
    const passing = stillCamera.matches ? gust : clamp(breeze.at(L.px),0,1);
    const rain = Math.max(rainNow(), kitsuneAme());
    const hush = this.space.tick(this, passing, rain);
    this.wind.gain.setTargetAtTime(hush*((umi ? .05 : place === 'mori' ? .07 : .12) + gust * .04 + passing * .12 + windK() * .08) * (1 - fogK() * .5), t, .3);
    this.rain.gain.setTargetAtTime(rain * (place === 'engawa' ? .072 : .1), t, .5); // しとしと
    this.brook.gain.setTargetAtTime(place === 'mori' ? .045 + .02 * Math.sin(now * 1.7) + .01 * Math.sin(now * 4.3) : 0, t, .2); // せせらぎ
    if (mode === 'memory') {
      if (this.on && bird.st === 'perch' && now > memoryChirp && ph < 160) {
        memoryChirp = now + rnd(10, 18);
        this.song();
      }
      return;
    }
    if (!this.on || mode !== 'play') return;
    const night = ss(170, 230, ph);
    worldSound();
    if (bird.st === 'perch' && now > this.chirpAt) { this.chirpAt = now + rnd(season === 'haru' ? 7 : 3, 10); this.song(); }
    if (amb('semi') && ph < 150 && now > this.semiAt) { this.semiAt = now + rnd(6, 11); this.semi(.02 * (1 - ss(100, 150, ph))); }
    if (amb('furin') && now > this.furinAt) { this.furinAt = now + rnd(5, 13); this.furin(); }
    if (amb('fukurou') && visibleEvent('fukurou') && now > this.owlAt) { this.owlAt = now + rnd(8, 15); this.hoot(); }
    if (drawnThisFrame.has('tonbi') && ph < 160 && now > this.tonbiAt) { this.tonbiAt = now + rnd(14, 24); this.tonbi(); }
    if (amb('higurashi') && ph < 190 && now > this.higuAt) { this.higuAt = now + rnd(7, 12); this.higurashi(); }
    if (amb('hibari') && ph < 150 && now > this.hibariAt) { this.hibariAt = now + rnd(4, 8); this.hibari(); }
    if (drawnThisFrame.has('kiji') && now > this.kijiAt) { this.kijiAt = now + rnd(10, 18); this.kiji(); }
    if (amb('kakkou') && ph < 170 && now > this.kakkouAt) { this.kakkouAt = now + rnd(8, 14); this.kakkou(); }
    if (amb('kaerugassho') && now > this.geroAt) { this.geroAt = now + rnd(.15, .9); this.gero(); }
    if (drawnThisFrame.has('mejiro') && ph < 160 && now > this.mejiroAt) { this.mejiroAt = now + rnd(4, 8); this.chi(); this.chi(5200); }
    if (drawnThisFrame.has('chidori') && ph < 170 && now > this.chidoriAt) { this.chidoriAt = now + rnd(4, 9); this.chi(3600); this.tone(3500, 3100, .06, .02, .15); }
    if (amb('hototogisu') && ph < 200 && now > this.hotoAt) { this.hotoAt = now + rnd(10, 18); this.hototogisu(); }
    if (amb('aobazuku') && now > this.aobaAt) { this.aobaAt = now + rnd(3, 6); this.aobazuku(); }
    if (amb('kirigirisu') && ph < 150 && now > this.kiriAt) { this.kiriAt = now + rnd(3, 6); this.kirigirisu(); }
    if (amb('ushi') && ph < 140 && now > this.mooAt) { this.mooAt = now + rnd(18, 30); this.moo(); }
    if (drawnThisFrame.has('tancho') && ph < 180 && now > this.tanchoAt) { this.tanchoAt = now + rnd(9, 16); this.koo(); }
    if (amb('mitsubachi') && ph < 140 && now > this.beeAt) { this.beeAt = now + rnd(3, 7); this.buzz(); }
    const bugs = umi ? 0 : season === 'aki' ? (amb('mushi') ? 2.6 : night) : season === 'natsu' ? night : 0;
    if (bugs > .3 && (now > this.cricketAt || (amb('mushi') && !seen('mushi')))) { this.cricketAt = now + rnd(.6, 2.2) / Math.min(2, bugs);
      const f = season === 'aki' ? rnd(3600, 4600) : 4300;
      for (let i = 0; i < 3; i++) this.tone(f, f * .99, .05, .012 * Math.min(1.6, bugs), i * .07); }
  }
};

// 飛来や移動は実時間で進む。予定時刻と、画面に姿が見えた時刻を分ける。
const inView = (x, margin) => x >= margin*S && x <= W - margin*S;
const drawnThisFrame = new Set();
const shown = id => drawnThisFrame.add(id);
// 予定だけでは出現が決まらないものは、描画側で合図する。
const drawEvents = new Set([
  'firstBloom','koneko',
  'ageha', 'amagaeru', 'azarashi', 'batta', 'chidori', 'daisankaku', 'densha',
  'fune', 'fusen', 'greenflash', 'hakubishin', 'hakucho', 'hanabi', 'hato',
  'higasa', 'hikoukigumo', 'hotaru', 'inazuma', 'inoshishi', 'iruka', 'kamihikouki',
  'kawasemi', 'kiji', 'kikyu', 'kiri', 'komorebi', 'koumori', 'kujira', 'kumokage',
  'mejiro', 'mogura', 'momonga', 'mukudori', 'nagare', 'niji', 'niji2',
  'niwasuzume', 'ryuuseigun', 'saiun', 'sakana', 'saru', 'shabon', 'shimaenaga',
  'shirasagi', 'tancho', 'tenshi', 'tobiuo', 'tonbi', 'tonbo', 'tsubame',
  'tsubamenosu', 'umigame', 'yadokari'
]);
const particlesInView = (list, kind) => list.some(f => (!kind || f.k === kind) &&
  inView(f.x, 5) && f.y > 8*S && f.y < H - 4*S);
function visibleEvent(id) {
  if (drawEvents.has(id)) return drawnThisFrame.has(id);

  switch (id) {
    case 'hoshi': case 'kumoma': return firstStarVisible();
    case 'kumo': return season !== 'aki' || ss(5, 12, quiet) > .4;
    case 'nyudo': return ss(0, 8, quiet) > .4;
    case 'fukurou': return ss(0, 5, since(id)) > .45;
    case 'kaze': case 'kazanari': return gust > .55;
    case 'iki': return puffs.some(p => p.t > .15 && p.t < 1.7);
    case 'yuyake': return place !== 'umibe' || day.weather === 'くもり' || drawnThisFrame.has(id);
    case 'karasu': return crows.some(c => inView(c.x, 11));
    case 'wataridori': return geese.some(c => inView(c.x, 10));
    case 'shika': return deer.st === 'here';
    case 'risu': return risu.st === 'sit';
    case 'chou': return bfly.st === 'come' && bfly.a > .4 && inView(bfly.x, 8);
    case 'wata': return particlesInView(fluff);
    case 'sakura': return particlesInView(fall, 'petal');
    case 'ochiba': return particlesInView(fall, 'leaf');
    case 'kazahana': return !amb('yuki') && particlesInView(fall, 'snow');
    case 'yuki': return particlesInView(fall, 'snow');
    case 'akari': case 'yamori': case 'ga': return akariGlow > .45;
    case 'yakouchu': return seaGlow > .3;
    case 'oonami': return surgeNow() > .45;
    case 'toudai': case 'ashiato': case 'kabuto': return ss(0, 4, since(id)) > .4;
    case 'kitsutsuki': return now - kit.at < .7;
    case 'ginga': return ss(350, 400, ph) > .4;
    case 'fuyuboshi': return ss(350, 380, ph) > .4;
    case 'kirehare': return fogK() < .65;
    case 'kitsuneame': return kitsuneAme() > .15;
    case 'neko': case 'mimi': case 'shippo': case 'negoto': case 'kezukuroi': case 'meaatta': return cat.st === 'sleep';
    case 'kotori': case 'kamome': return bird.st === 'perch';
    case 'kani': return crab.st !== 'away' && crab.x > 10*S;
    case 'usagi': return rabbit.st !== 'away' && rabbit.x > 8*S && rabbit.x < W-8*S;
    case 'kitsune': return fox.st === 'walk' && fox.x > 10*S && fox.x < W-10*S;
    case 'inu': return since(id) > 13*(40+16*S)/(W+80) && since(id) < 13;
    case 'tanuki': return tanu.peek < .35;
    case 'akubi': return cat.st === 'sleep' && yawnNow() > .12;
    case 'kaeru': return frog.st === 'here';
    default: return true;
  }
}
function recordEvent(e, action = false) {
  if (seen(e.id)) return;
  day.lines.push(e.id);
  day.quiet = quiet;
  firstCheck(day, e.id);
  const text = catText(day, e.id, sayOf(day, e));
  if (action) sayAction(text);
  else if (now >= actionUntil) say(text);
  if (e.w >= day.w) { day.w = e.w; snapAt = quiet + (action ? .55 : 4); }
  store();
}
const animalEvents = new Set(['neko','koneko','mimi','shippo','negoto','kezukuroi','meaatta','kotori','kamome','kani','usagi','kitsune','inu','tanuki','akubi','kaeru']);
// 月の出は描画開始の時刻。山、木、雲も描いた後で、光っている側を確認する。
const moonEvents = new Set(['tsuki', 'jugoya', 'tsukigasa', 'yozakura']);
let nextMoonCheck = 0;
const skyProbe = document.createElement('canvas').getContext('2d', {willReadFrequently:true});
// 雲に隠れた一番星は、見えるまで字幕を待つ。
let nextStarCheck = 0;
function firstStarVisible() {
  if (quiet < nextStarCheck) return false;
  nextStarCheck = quiet + .5;
  const x = Math.round(W * .22 * DPR), y = Math.round(H * .2 * DPR);
  const r = Math.max(1, Math.round(1.5*S*DPR));
  skyProbe.canvas.width = skyProbe.canvas.height = 1;
  skyProbe.drawImage(cv, x-r, y-r, 2*r, 2*r, 0, 0, 1, 1);
  return skyProbe.getImageData(0,0,1,1).data[1] > 150;
}
function moonVisible({x, y, r, age}) {
  // 本画面の読み戻しを避け、月の周囲だけを等倍で調べる。
  const R = Math.ceil(r * DPR), size = 2 * R + 6, mid = R + 3;
  const left = Math.round(x*DPR) - mid, top = Math.round(y*DPR) - mid;
  if (left < 0 || top < 0 || left + size > cv.width || top + size > cv.height) return false;
  skyProbe.canvas.width = skyProbe.canvas.height = size;
  skyProbe.drawImage(cv, left, top, size, size, 0, 0, size, size);
  const data = skyProbe.getImageData(0, 0, size, size).data;
  const side = age > MOON_P / 2 ? -1 : 1;
  const light = (dx, dy) => data[4 * ((mid + dy) * size + mid + side * dx) + 1];
  // 細い三日月でも拾えるよう、中央ではなく明るい弧とそのすぐ外の明るさを比べる。
  let clear = 0;
  for (let i = -4; i <= 4; i++) {
    const dy = Math.round(R * i / 5);
    const edge = Math.floor(Math.sqrt(R*R - dy*dy));
    const rim = Math.max(light(edge, dy), light(edge-1, dy), light(edge-2, dy));
    if (rim > 125 && rim - light(edge+2, dy) > 36) clear++;
  }
  return clear >= 8;
}
function checkMoonEvents(moon) {
  if (moon.t < .04 || quiet < nextMoonCheck || now < actionUntil) return;
  nextMoonCheck = quiet + .75;
  const e = evList().find(e => moonEvents.has(e.id) && has(e.id) && !seen(e.id) && quiet >= evT(e)
    && (e.id !== 'tsukigasa' || (since(e.id) >= 5 && moon.t > .4)));
  if (e && moonVisible(moon)) {
    recordEvent(e, true);
    nextMoonCheck = quiet + 4;
  }
}
// ---- ループ ----
function frame(ms) {
  now = ms / 1000; const dt = Math.min(.1, now - (prevNow || now)); prevNow = now;
  if (mode === 'play' && day) {
    // さわっているあいだ、世界の時間はとまって、あなたを待っている
    const calm = ss(1.5, 3.5, now - lastInput);
    if (!day.done) quiet += dt * calm;
    ph = quiet;
    if (snapAt && quiet >= snapAt && calm > .99) { snapAt = 0; snap(); }
    if (!day.done && quiet >= DAY_END) {
      day.done = true; day.quiet = quiet; day.end = (seen('yume') ? 'そのまま、眠ってしまった。' : '') + pick(ENDS);
      if (!day.img) snap(); store(); say('今日は、もうおやすみ。', 8); endAt = now + 9;
    }
    if (endAt && now > endAt) { endAt = 0; openDiary(true); }
    if (now - savedAt > 5) { savedAt = now; day.quiet = quiet; store(); }
  } else if (mode === 'title') { ph = lerp(ph, 0, Math.min(1, dt)); }
  drawnThisFrame.clear();
  if (mode === 'memory') memoryTime += dt;
  const moon = draw(dt);
  sfx.tick();
  if (mode === 'play' && day && !day.done) {
    for (const e of evList()) {
      const id = e.id;
      if (!has(id) || seen(id) || id.startsWith('inu_') || moonEvents.has(id)) continue;
      if (quiet < evT(e) || !visibleEvent(id)) continue;
      recordEvent(e, animalEvents.has(id) || drawEvents.has(id));
    }
    checkMoonEvents(moon);
  }
  requestAnimationFrame(frame);
}
function saveProgress() {
  if (day && mode === 'play') { day.quiet = quiet; store(); }
}
addEventListener('pagehide', saveProgress);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveProgress();
});
$('ver').textContent = self.APP_VERSION || '';
refreshTitle();
setSeason(REAL); resize(); makeClouds(5);
requestAnimationFrame(frame);

// ---- PWA：一度ひらけば、オフラインでも ----
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost'))
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).then(reg => {
      // ホーム画面のアプリは、ひらきなおしても「つづき」になりやすいので、もどってくるたびに、あたらしい版をたしかめる
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => {});
    // あたらしい版がとどいたら、タイトル画面にいるときだけ、そっと読みなおす（あそんでいるときは、じゃましない）
    let reloaded = false, pending = false; const had = !!navigator.serviceWorker.controller; // はじめての訪問では、読みなおさない
    const swap = () => { if (reloaded || !had) return; if (mode === 'title') { reloaded = true; location.reload(); } else pending = true; };
    navigator.serviceWorker.addEventListener('controllerchange', swap);
    $('homeBtn').addEventListener('click', () => { if (pending) swap(); });
  });
