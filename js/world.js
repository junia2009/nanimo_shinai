// なにもしない ― 世界のおくゆき：ほんとうの月・こよみ・めったにないこと・とおくのくらし・におい

// ---- ほんとうの月：きょうの月齢で、かたちも、のぼる時間も、かわる ----
const MOON_P = 29.530589;
const moonAge = (d = new Date()) => { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 20); // その日の夜八時
  const x = (t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5; return ((x % MOON_P) + MOON_P) % MOON_P; };
const moonName = a => a < 1.5 || a > 28 ? 'shingetsu' : a < 5.5 ? 'mika' : a < 9.5 ? 'jougen' : a < 13.5 ? 'juusan' : a < 16 ? 'mangetsu' : a < 20 ? 'machi' : a < 24 ? 'kagen' : 'ariake';
const MOON_RISE = {shingetsu: 1e9, mika: 158, jougen: 168, juusan: 180, mangetsu: 190, machi: 240, kagen: 320, ariake: 385}; // 欠けていく月は、夜おそくにのぼる
const moonRiseT = a => MOON_RISE[moonName(a)];
const moonLit = a => (1 - Math.cos(a / MOON_P * Math.PI * 2)) / 2;
const MOON_TXT = {
  mika: [['西の空に、ほそい三日月。', '三日月が、空にひっかかっている。'], ['にしのそらに、ほそいみかづきがでていた。', 'みかづきが、そらにひっかかっているみたいだった。']],
  jougen: [['半分の月が、でている。', '月が、半分だけひかっている。'], ['はんぶんのおつきさまが、でていた。', 'つきが、はんぶんだけひかっていた。']],
  juusan: [['もうすこしで、まんまるの月。', 'ふっくらした月が、のぼってきた。'], ['もうすこしで、まんまるになりそうなつきだった。', 'ふっくらしたおつきさまが、のぼってきた。']],
  machi: [['夜がふけてから、月がのぼってきた。', 'すこし欠けた月が、やっとのぼってきた。'], ['よるがふけてから、つきがのぼってきた。', 'すこしかけたおつきさまが、やっとのぼってきた。']],
  kagen: [['夜おそく、半分の月がのぼった。', 'まよなかの、半分の月。'], ['よなかに、はんぶんのつきがのぼってきた。', 'まよなかに、はんぶんのおつきさまがでていた。']],
  ariake: [['明けがたちかく、ほそい月がのぼってきた。', '夜のおわりに、ほそい月。'], ['あけがたちかくに、ほそいつきがのぼってきた。', 'よるのおわりに、ほそいおつきさまがでていた。']]
};
for (const e of ALL_EV) if (e.id === 'tsuki') e.dyn = d => d.moon != null ? MOON_TXT[moonName(d.moon)] || null : null; // まんげつの日は、季節のことばのまま

function drawMoonDisc(x, y, r, age, col) {
  const th = age / MOON_P * Math.PI * 2, c = Math.cos(th), lit = moonLit(age);
  if (lit < .97) circ(x, y, r, 'rgba(200,205,235,.08)'); // かげの部分も、うっすら
  g.save(); g.translate(x, y); if (th > Math.PI) g.scale(-1, 1);
  g.fillStyle = col; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
  g.ellipse(0, 0, Math.max(.01, Math.abs(r * c)), r, 0, Math.PI / 2, -Math.PI / 2, c > 0); g.fill(); g.restore();
  if (lit > .9) { circ(x - r * .3, y - r * .2, r * .18, '#ece1b8'); circ(x + r * .25, y + r * .3, r * .12, '#ece1b8'); }
}

// ---- あたらしい、できごと ----
const V = (t, id, p, w, says, lines, o = {}) => E(t, id, p, w, says[0], lines[0], {says, lines, ...o});
const ALLP = ['oka', 'engawa', 'umibe', 'mori'], ALLS = ['haru', 'natsu', 'aki', 'fuyu'], NOWIN = ['haru', 'natsu', 'aki'];
const WEV = [];
const addW = (ps, ss_, e) => { for (const p of ps) for (const s of ss_) PLACES[p].ev[s].push(e); WEV.push(e); return e; };

// 月のない夜
addW(ALLP, ALLS, V(200, 'yami', 0, 5, ['月のない夜。星が、こぼれそう。', '今夜は、月がおやすみ。星が、いっぱい。'],
  ['つきのないよるで、ほしがこぼれそうなくらいみえた。', 'こんやは、おつきさまがおやすみだった。ほしが、いっぱいでていた。']));

// こよみ：その日にしか、おきないこと（いまの季節であそんでいるときだけ）
addW(['oka', 'engawa', 'umibe'], ['fuyu'], V(20, 'shogatsu', 0, 6, ['空に、たこがあがっている。お正月だ。', 'たこが、空たかく、ゆれている。'], ['そらに、たこがあがっていた。おしょうがつだ。', 'たこが、そらたかくゆれていた。']));
addW(['mori'], ['fuyu'], V(20, 'shogatsu', 0, 5, ['お正月。森は、いつもとおなじ。'], ['おしょうがつ。もりは、いつもとおなじだった。']));
addW(ALLP, ['fuyu'], V(180, 'setsubun', 0, 4, ['どこかの家から、「おにはそと」の声。'], ['どこかのいえから、「おにはそと」ってこえがきこえた。']));
addW(['oka', 'engawa'], ['haru'], V(15, 'koinobori', 0, 5, ['とおくで、こいのぼりがおよいでいる。', 'こいのぼりが、風にふくらんでいる。'], ['とおくで、こいのぼりがおよいでいた。', 'こいのぼりが、かぜでふくらんでいた。']));
addW(['engawa'], ['natsu'], V(30, 'tanabata', 0, 7, ['ささかざりが、風にゆれている。たなばただ。'], ['ささかざりが、かぜにゆれていた。きょうは、たなばた。']));
addW(['oka', 'umibe', 'mori'], ['natsu'], V(30, 'tanabata', 0, 5, ['今日は、たなばた。天の川、見えるかな。'], ['きょうは、たなばた。あまのがわ、みえるかな。']));
addW(ALLP, ['natsu'], V(200, 'bon', 0, 4, ['とおくから、ぼんおどりの太鼓がきこえる。'], ['とおくから、ぼんおどりのたいこが、ドンドンってきこえた。']));
addW(ALLP, ALLS, V(290, 'ryuuseigun', .03, 8, ['流れ星が、つぎつぎにながれていく。', 'あっ、また。流れ星が、いくつも。'], ['ながれぼしが、つぎつぎにながれた。りゅうせいぐんだって。', 'ながれぼしが、いくつもいくつもながれた。']));
addW(['oka', 'mori'], ['aki'], V(10, 'higanbana', 0, 5, ['ひがんばなが、まっかにさいている。'], ['ひがんばなが、まっかにさいていた。']));
addW(ALLP, ['fuyu'], V(160, 'toji', 0, 4, ['今日は、一年でいちばん夜がながい日。'], ['きょうは、とうじ。いちねんでいちばん、よるがながいひだった。']));
addW(ALLP, ['fuyu'], V(200, 'seiya', 0, 5, ['どこかで、シャンシャンと、すずの音。'], ['どこかで、シャンシャンって、すずのおとがした。']));
addW(ALLP, ['fuyu'], V(340, 'joya', 0, 6, ['ゴーン……除夜の鐘が、きこえる。'], ['よなかに、じょやのかねがきこえた。ことしも、おしまい。']));
const KOYOMI = [[101, 103, 'shogatsu'], [203, 203, 'setsubun'], [420, 505, 'koinobori'], [707, 707, 'tanabata'], [813, 816, 'bon'], [811, 813, 'ryuuseigun'],
  [1213, 1215, 'ryuuseigun'], [103, 104, 'ryuuseigun'], [915, 930, 'higanbana'], [1221, 1222, 'toji'], [1224, 1225, 'seiya'], [1231, 1231, 'joya']];

// とおくの、だれかのくらし
addW(['oka'], ALLS, V(140, 'densha', .35, 4, ['丘のむこうを、ちいさな電車がとおっていく。', 'ガタンゴトン。とおくを、電車がはしっていく。'], ['おかのむこうを、ちいさなでんしゃがとおっていった。', 'とおくを、でんしゃがガタンゴトンってはしっていった。']));
addW(['umibe'], NOWIN, V(30, 'fune', .45, 3, ['沖を、船がゆっくりとおっていく。', '水平線を、船がすすんでいく。'], ['おきを、ふねがゆっくりとおっていった。', 'すいへいせんを、ふねがすすんでいった。']));
addW(ALLP, ALLS, V(92, 'chime', .45, 3, ['とおくで、夕方のチャイムがなった。', 'チャイムがなった。もう、ゆうがた。'], ['とおくで、ゆうがたのチャイムがなっていた。', 'チャイムがなって、もうゆうがただった。']));
addW(['mori', 'engawa'], ALLS, V(120, 'kane', .35, 4, ['ゴーン……とおくで、お寺の鐘。', '鐘の音が、ゆっくりひろがっていく。'], ['とおくで、おてらのかねが、ゴーンってなった。', 'かねのおとが、ゆっくりひろがっていった。']));
addW(['engawa'], NOWIN, V(105, 'tofu', .3, 3, ['パープー。とうふやさんのラッパ。'], ['とうふやさんのラッパが、パープーってきこえた。']));
addW(['engawa', 'oka'], ['fuyu'], V(115, 'yakiimo', .35, 3, ['とおくから、やきいもやさんの声。', '「いしやーきいもー」って、きこえる。'], ['とおくから、やきいもやさんのこえがきこえた。', '「いしやーきいもー」って、こえがした。おなかがすいた。']));
addW(['oka', 'umibe', 'engawa'], NOWIN, V(55, 'kamihikouki', .07, 6, ['どこからか、紙ひこうきがとんできた。'], ['どこからか、かみひこうきがとんできた。']));

// におい
addW(['oka', 'engawa'], ['aki'], V(25, 'kinmokusei', .55, 3, ['どこからか、きんもくせいの、あまいにおい。'], ['どこからか、きんもくせいのいいにおいがした。']));
addW(['engawa'], ['haru'], V(25, 'jinchouge', .5, 3, ['じんちょうげの、いいにおいがする。'], ['じんちょうげの、いいにおいがした。']));
addW(['oka', 'engawa'], ALLS, V(135, 'curry', .2, 3, ['どこかの家から、カレーのにおい。'], ['どこかのいえから、カレーのにおいがしてきた。']));
addW(['engawa'], ['aki'], V(125, 'sanma', .3, 3, ['さんまをやく、いいにおいがしてきた。'], ['どこかで、さんまをやく、いいにおいがした。']));
addW(['oka', 'mori'], ['natsu'], V(40, 'kusa', .35, 2, ['草の、青いにおいがする。'], ['くさの、あおいにおいがした。']));
addW(['umibe'], ALLS, V(15, 'shio', .35, 2, ['しおかぜの、においがする。'], ['しおかぜの、においがした。']));
addW(['oka', 'mori', 'engawa'], NOWIN, V(70, 'tsuchi', 0, 3, ['雨あがりの、土のにおい。'], ['あめあがりの、つちのにおいがした。']));
addW(['engawa'], ['natsu'], V(150, 'katorisenkou', .55, 3, ['かとりせんこうの煙が、ゆらゆら。'], ['かとりせんこうのけむりが、ゆらゆらしていた。なつのにおい。']));

// めったにないこと
addW(ALLP, NOWIN, V(45, 'saiun', .05, 8, ['雲が、にじ色にひかっている……彩雲だ。'], ['くもが、にじいろにひかっていた。さいうんっていうんだって。']));
addW(ALLP, ALLS, V(15, 'higasa', .05, 8, ['お日さまのまわりに、大きな光の輪。'], ['おひさまのまわりに、おおきなひかりのわができていた。']));
addW(ALLP, ALLS, V(75, 'tenshi', .12, 6, ['雲のすきまから、光のすじがおりてくる。'], ['くものすきまから、ひかりのすじが、なんぼんもおりてきた。']));
addW(ALLP, NOWIN, V(84, 'niji2', 0, 9, ['あ、虹がふたつ！'], ['にじが、ふたつもでた！']));
addW(['umibe'], ALLS, V(165, 'greenflash', .06, 9, ['しずむ瞬間、お日さまが、みどりに光った。'], ['ゆうひがしずむしゅんかん、みどりいろにひかった。']));
addW(ALLP, NOWIN, V(50, 'kitsuneame', .05, 7, ['晴れているのに、雨。きつねのよめいりだ。'], ['はれているのに、あめがふった。きつねのよめいりだって。']));
addW(ALLP, ['haru', 'fuyu'], V(250, 'tsukigasa', .1, 6, ['月のまわりに、うすい光の輪。'], ['おつきさまのまわりに、うっすらひかりのわができていた。']));

// ねこと、となりの人
addW(ALLP, ALLS, V(90, 'koneko', .07, 9, ['ねこが、こねこをつれてきた。'], ['ねこが、こねこをつれてきた。ちいさかった。']));
addW(ALLP, ALLS, V(240, 'negoto', .3, 3, ['ねこが、ねごとをいった。むにゃ。', 'ねこのひげが、ぴくぴく。ゆめをみているのかな。'], ['ねこが、むにゃむにゃねごとをいっていた。', 'ねこが、ゆめをみているみたいだった。']));
addW(ALLP, ['haru', 'fuyu'], V(70, 'kushami', .2, 3, ['はっくしょん。', 'くしゅん。'], ['はっくしょんって、くしゃみがでた。', 'くしゅんって、くしゃみがでた。']));

// 赤い風船は、ときどき青や黄色
RARE[1].says = ['赤い風船が、空にのぼっていく。', '青い風船が、空にのぼっていく。', '黄色い風船が、空にのぼっていく。'];
RARE[1].lines = ['あかいふうせんが、そらへのぼっていった。', 'あおいふうせんが、そらへのぼっていった。', 'きいろいふうせんが、そらへのぼっていった。'];
const FUSEN_C = ['#e2483e', '#4a86d8', '#f0c040'];

// ---- 天気：くもり・風のつよい日・霧のち晴れ ----
for (const [se, ws] of [['haru', ['かぜ', 'きりのちはれ']], ['natsu', ['くもり', 'きりのちはれ']], ['aki', ['かぜ', 'きりのちはれ', 'くもり']], ['fuyu', ['かぜ', 'くもり']]]) SEASONS[se].weather.push(...ws);
addW(ALLP, ALLS, V(3, 'kumorizora', 0, 2, ['空は、いちめんの雲。しずかな日。', 'くもり空。お日さまは、雲のうしろ。'], ['そらは、いちめんくもっていた。しずかなひだった。', 'くもりのひだった。おひさまは、くものうしろにいた。']));
addW(ALLP, ALLS, V(165, 'kumoma', 0, 5, ['雲のきれまから、星がのぞいた。'], ['よるになって、くものきれまから、ほしがのぞいた。']));
addW(ALLP, ALLS, V(3, 'kyoufuu', 0, 3, ['きょうは、風がつよい。', 'びゅうっと、風。草が、ずっとなびいている。'], ['かぜのつよいひだった。', 'かぜがびゅうびゅうふいて、くさがずっとなびいていた。']));
addW(ALLP, ALLS, V(120, 'kazanari', 0, 3, ['ひゅうう……と、風が鳴る。'], ['ひゅううって、かぜがないていた。']));
addW(ALLP, NOWIN, V(2, 'asagiri', 0, 3, ['きりで、まわりがまっしろ。しずか。'], ['きりで、まわりがまっしろだった。']));
addW(ALLP, NOWIN, V(45, 'kirehare', 0, 5, ['きりが、すうっとはれてきた。'], ['きりが、すうっとはれて、けしきがでてきた。']));
const WX_EV = {'くもり': ['kumorizora', 'kumoma'], 'かぜ': ['kyoufuu', 'kazanari'], 'きりのちはれ': ['asagiri', 'kirehare']};
const CLOUDY_SKIP = ['nyudo', 'kumokage', 'komorebi', 'hikoukigumo', 'higasa', 'saiun', 'kitsuneame', 'hibari'];
const overcastK = () => day && day.weather === 'くもり' ? 1 - ss(140, 180, quiet) : 0; // 夜には、雲がきれる
const windK = () => day && day.weather === 'かぜ' ? 1 : 0;
const fogK = () => day && day.weather === 'きりのちはれ' ? 1 - ss(25, 55, quiet) : 0;
for (const e of ALL_EV) if (e.id === 'yuyake') e.dyn = d => d.weather === 'くもり' ? [['雲が、うっすらピンクにそまった。'], ['くものむこうで、そらがうっすらピンクになった。']] : null;
function drawFog(night) {
  const k = fogK(); if (k <= .01) return;
  const c = ramp([[0, '#eef0f2'], [100, '#f2e2d8'], [160, '#8a8aa0']], ph);
  g.fillStyle = c; g.globalAlpha = .7 * k; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const x = ((hh(i + 300) * W + now * (6 + i * 2) * S * (i % 2 ? 1 : -1)) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2;
    g.globalAlpha = .22 * k; ell(x, H * (.3 + .1 * i), W * .35, 34 * S, c); }
  g.globalAlpha = 1;
}

// ---- ねこの、その日のくせ ----
addW(ALLP, ALLS, V(66, 'kezukuroi', .35, 4, ['ねこが、ていねいに顔をあらっている。', 'ねこが、毛づくろいをはじめた。'], ['ねこが、ていねいにかおをあらっていた。', 'ねこが、ぺろぺろけづくろいしていた。']));
addW(ALLP, ALLS, V(130, 'shippo', .4, 3, ['ねこのしっぽが、ぱたん、ぱたん。', 'ねてるのに、しっぽだけ、うごいている。'], ['ねこのしっぽが、ぱたん、ぱたんってうごいていた。', 'ねてるのに、しっぽだけうごいていた。']));
addW(ALLP, ALLS, V(100, 'mimi', .4, 3, ['ねこの耳が、ぴくっ。何か聞こえたのかな。'], ['ねこのみみが、ぴくってうごいた。なにかきこえたのかな。']));
addW(ALLP, ALLS, V(170, 'meaatta', .3, 5, ['ねこと、目があった。……また、ねた。'], ['ねこと、めがあった。でも、すぐまたねた。']));
const CAT_EV = ['koneko', 'negoto', 'kezukuroi', 'shippo', 'mimi', 'meaatta'];
const catKuse = () => { const w = (id, a, b) => amb(id) ? ss(0, 1, since(id)) * (1 - ss(a, b, since(id))) : 0;
  return {groom: w('kezukuroi', 11, 12), thump: amb('shippo') && since('shippo') < 45 ? Math.max(0, Math.sin(now * 2.2)) ** 6 : 0,
    ear: amb('mimi') && since('mimi') < 60 && (now % 4.7) < .22 ? 1 : 0}; };
const purr = () => { if (Math.random() < .6) for (let i = 0; i < 5; i++) sfx.tone(62, 56, .2, .035, i * .24, 'triangle'); }; // ゴロゴロ

// ---- 一年に一度 ----
addW(ALLP, ['fuyu'], V(30, 'risshun', 0, 4, ['こよみの上では、きょうから、はる。'], ['こよみのうえでは、きょうから、はるなんだって。']));
addW(ALLP, ['haru'], V(30, 'hinamatsuri', 0, 4, ['きょうは、ひなまつり。'], ['きょうは、ひなまつりだった。']));
addW(ALLP, ['haru'], V(150, 'shunbun', 0, 4, ['きょうは、ひるとよるが、おなじながさ。'], ['きょうは、しゅんぶん。ひるとよるが、おなじながさなんだって。']));
addW(ALLP, ['natsu'], V(150, 'geshi', 0, 4, ['きょうは、一年でいちばん、ひるがながい日。'], ['きょうは、げし。いちねんでいちばん、ひるがながいひだった。']));
addW(ALLP, ['aki'], V(150, 'shubun', 0, 4, ['きょうは、ひるとよるが、おなじながさ。'], ['きょうは、しゅうぶん。ひるとよるが、おなじながさなんだって。']));
addW(ALLP, ['aki'], V(196, 'jugoya', 0, 8, ['きょうは、十五夜。まんまるの、おつきさま。'], ['きょうは、じゅうごや。まんまるのおつきさまを、ずっとみていた。']));
addW(ALLP, ALLS, V(20, 'kinenbi', 0, 7, ['ここにきて、ちょうど一年。'], ['ここにくるようになって、ちょうどいちねん。'],
  {dyn: d => d.kinen ? [[`ここにきて、ちょうど${d.kinen}年。`], [`ここにくるようになって、ちょうど${d.kinen}ねん。きょうも、なにもしなかった。`]] : null}));
KOYOMI.push([204, 204, 'risshun'], [303, 303, 'hinamatsuri'], [320, 321, 'shunbun'], [621, 622, 'geshi'], [922, 923, 'shubun']);
// ことし、はじめての（いまの季節であそんでいるときだけ）
const FIRST_TXT = {
  semi: [['ことしはじめての、セミの声。'], ['ことしはじめて、セミのこえをきいた。']],
  higurashi: [['ことしはじめての、ヒグラシ。カナカナカナ……'], ['ことしはじめて、ヒグラシのこえをきいた。']],
  hotaru: [['ことしはじめての、ホタル。'], ['ことしはじめて、ホタルをみた。']],
  yuki: [['はつゆきだ。'], ['ことしはじめての、ゆきがふった。はつゆきだ。']],
  tonbo: [['ことしはじめての、赤とんぼ。'], ['ことしはじめて、あかとんぼをみた。']],
  sakura: [['ことしはじめての、さくら。'], ['ことしはじめて、さくらがさいているのをみた。']],
  ume: [['梅が、さいている。ことしはじめての梅。'], ['ことしはじめて、うめのはなをみた。']],
  tsubame: [['ツバメだ。ことしも、きてくれた。'], ['ことしはじめて、ツバメをみた。ことしも、きてくれた。']],
  kinmokusei: [['ことしはじめての、きんもくせいのにおい。'], ['ことしはじめて、きんもくせいのにおいがした。']],
  iki: [['あ、息が白い。ことしはじめて。'], ['ことしはじめて、はくいきがしろかった。']],
  mushi: [['ことしはじめての、虫の声。'], ['ことしはじめて、あきのむしのこえをきいた。']],
  hanabi: [['ことしはじめての、花火。'], ['ことしはじめて、はなびをみた。']]
};
const FKEY = 'nanimo_firsts', FIRSTDAY = 'nanimo_since';
const seasonYear = d => { const [y, m] = String(d.date).split('-').map(Number); return m <= 2 ? y - 1 : y; };
function firstCheck(d, id) {
  if (!FIRST_TXT[id] || d.season !== REAL) return;
  let f = {}; try { f = JSON.parse(localStorage.getItem(FKEY) || '{}') || {}; } catch (e) {}
  const y = seasonYear(d); if (f[id] === y) return;
  f[id] = y; try { localStorage.setItem(FKEY, JSON.stringify(f)); } catch (e) {}
  d.firsts = [...(d.firsts || []), id];
}
const firstTexts = (d, e) => d.firsts && d.firsts.includes(e.id) && FIRST_TXT[e.id] ? FIRST_TXT[e.id] : null;

RAIN_SKIP.push('saiun', 'higasa', 'kitsuneame', 'kamihikouki', 'kusa');
ALL_EV.push(...WEV);
for (const p of Object.values(PLACES)) for (const s in p.ev) p.ev[s].sort((a, b) => a.t - b.t);

// その日の予定に、世界のおくゆきをたす
function worldPlan(plan, weather, pl, se, date = new Date()) {
  const list = PLACES[pl].ev[se], inList = id => list.some(e => e.id === id), age = moonAge(date);
  if (moonName(age) === 'shingetsu') plan = [...plan.filter(id => id !== 'tsuki' && id !== 'tsukigasa'), 'yami'];
  if (se === REAL) { const md = (date.getMonth() + 1) * 100 + date.getDate();
    for (const [a, b, id] of KOYOMI) if (md >= a && md <= b && inList(id) && !plan.includes(id)) plan.push(id); }
  if (weather === 'あめのちはれ') { if (plan.includes('niji') && Math.random() < .25) plan.push('niji2'); if (inList('tsuchi') && Math.random() < .7) plan.push('tsuchi'); }
  if (WX_EV[weather]) plan.push(...WX_EV[weather].filter(inList));
  if (weather === 'くもり') { plan = plan.filter(id => !CLOUDY_SKIP.includes(id)); if (inList('tenshi') && !plan.includes('tenshi') && Math.random() < .5) plan.push('tenshi'); }
  if (weather === 'かぜ' && inList('kaze') && !plan.includes('kaze')) plan.push('kaze');
  if (!plan.includes('neko')) plan = plan.filter(id => !CAT_EV.includes(id));
  const m = date.getMonth() + 1, dd = date.getDate();
  if (se === REAL && se === 'aki' && moonName(age) === 'mangetsu' && (m === 9 && dd >= 7 || m === 10 && dd <= 8)) plan.push('jugoya');
  let kinen = 0; try { const f = localStorage.getItem(FIRSTDAY); if (!f) localStorage.setItem(FIRSTDAY, `${date.getFullYear()}-${m}-${dd}`);
    else { const [fy, fm, fd] = f.split('-').map(Number); if (fm === m && fd === dd && date.getFullYear() > fy) { kinen = date.getFullYear() - fy; plan.push('kinenbi'); } } } catch (e) {}
  return {plan, moon: age, kinen};
}

// ---- 音 ----
const wd = {done: new Set(), clackAt: 0};
function resetWorld() { wd.done = new Set(); }
const once = (id, win = 4) => amb(id) && since(id) < win && !wd.done.has(id) && !!wd.done.add(id);
const bell = (f = 130, v = .06) => { sfx.tone(f, f * .99, 6, v); sfx.tone(f * 2.01, f * 2, 4.5, v * .4); sfx.tone(f * 3.02, f * 3, 3, v * .2); };
function worldSound() {
  if (once('chime')) [784, 659, 698, 587, 523, 587, 659, 523].forEach((f, i) => { sfx.tone(f, f, .9, .022, i * .55); sfx.tone(f * 2, f * 2, .5, .006, i * .55); });
  if (once('kane') || once('joya')) bell(); if (amb('kane') && since('kane') > 14 && !wd.done.has('kane2')) { wd.done.add('kane2'); bell(); }
  if (once('tofu')) for (const at of [0, 2.2]) { sfx.tone(700, 700, .4, .035, at, 'triangle'); sfx.tone(830, 830, .8, .035, at + .45, 'triangle'); }
  if (once('bon')) for (let r = 0; r < 3; r++) for (const at of [0, .5, .9, 1.1]) sfx.tone(110, 70, .3, .07, r * 2 + at, 'triangle');
  if (once('seiya')) for (let i = 0; i < 8; i++) sfx.tone(i % 2 ? 2600 : 3100, 2500, .25, .012, i * .14);
  if (once('negoto')) sfx.tone(700, 480, .14, .02, 0, 'triangle');
  if (once('kushami')) { sfx.tone(520, 180, .2, .04, .1, 'sawtooth'); }
  if (place === 'oka' && trainOn() && now > wd.clackAt) { wd.clackAt = now + .6; sfx.tone(200, 120, .04, .012, 0, 'square'); sfx.tone(200, 120, .04, .01, .14, 'square'); }
}

// 狐の嫁入り：晴れたまま、すこしだけ雨
const kitsuneAme = () => amb('kitsuneame') ? ss(0, 4, since('kitsuneame')) * (1 - ss(32, 42, since('kitsuneame'))) * .45 : 0;

// ---- 空 ----
function drawWorldSky(dt, live, night, sun, moon) {
  const t = id => since(id); sun0 = sun;
  const oc = overcastK(); if (oc > .01) { const gr = g.createLinearGradient(0, 0, 0, H * .7); // くもり空：うすい雲のまく
    gr.addColorStop(0, `rgba(176,180,190,${.75 * oc * (1 - night * .5)})`); gr.addColorStop(1, `rgba(196,198,204,${.45 * oc * (1 - night * .5)})`); g.fillStyle = gr; g.fillRect(0, 0, W, H * .7); }
  if (amb('tenshi') && ph < 150) { const a = ss(0, 5, t('tenshi')) * (1 - ss(45, 60, t('tenshi'))) * (1 - night); // 天使のはしご
    if (a > 0) { const sx = W * .58, sy = H * .13;
      for (let i = -2; i <= 2; i++) { const an = Math.PI / 2 + i * .13 + Math.sin(now * .2 + i) * .01, d = H;
        g.fillStyle = `rgba(255,248,220,${.07 * a})`; g.beginPath(); g.moveTo(sx + i * 18 * S, sy); g.lineTo(sx + Math.cos(an - .03) * d, sy + Math.sin(an - .03) * d); g.lineTo(sx + Math.cos(an + .03) * d, sy + Math.sin(an + .03) * d); g.fill(); }
      const cc = `rgba(236,236,240,${.95 * a})`; ell(sx, sy, 90 * S, 22 * S, cc); circ(sx - 40 * S, sy - 12 * S, 26 * S, cc); circ(sx + 22 * S, sy - 18 * S, 32 * S, cc); } }
  if (amb('saiun') && sun.on) { const a = ss(0, 6, t('saiun')) * (1 - ss(50, 70, t('saiun'))); // 彩雲
    if (a > 0) { const x = sun.x + 120 * S, y = sun.y - 34 * S, gr = g.createLinearGradient(x - 70 * S, y - 20 * S, x + 70 * S, y + 20 * S);
      [['#ffc0d8', 0], ['#fff0a0', .3], ['#b8f0d0', .55], ['#c0d0ff', .8], ['#f0c8ff', 1]].forEach(([c, o]) => gr.addColorStop(o, rgba(c, .75 * a)));
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 72 * S, 15 * S, -.1, 0, 7); g.fill(); g.beginPath(); g.arc(x - 22 * S, y - 8 * S, 19 * S, 0, 7); g.fill(); g.beginPath(); g.arc(x + 18 * S, y - 10 * S, 23 * S, 0, 7); g.fill(); } }
  if (amb('higasa') && sun.on && ph < 120) { const a = ss(0, 6, t('higasa')) * (1 - ss(80, 110, t('higasa'))); // 日暈
    if (a > 0) { g.lineWidth = 5 * S; g.strokeStyle = `rgba(255,190,170,${.2 * a})`; g.beginPath(); g.arc(sun.x, sun.y, 160 * S, 0, 7); g.stroke();
      g.lineWidth = 9 * S; g.strokeStyle = `rgba(235,240,255,${.16 * a})`; g.beginPath(); g.arc(sun.x, sun.y, 168 * S, 0, 7); g.stroke(); } }
  if (amb('niji2')) { const a = ss(0, 10, t('niji2')) * (1 - ss(150, 185, ph)), R = Math.min(Math.max(W, H * .75) * .8, H * .8) + 34 * S; // ふたつめの虹
    g.lineWidth = 6 * S; ['#b98aff', '#7a7aff', '#6ab0ff', '#7ad67a', '#ffe36a', '#ffa65a', '#ff6a6a'].forEach((c, i) => {
      g.strokeStyle = rgba(c, .17 * a * (1 - night)); g.beginPath(); g.arc(W * .62, H * .9, R + i * 6 * S, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); }); }
  if (amb('tsukigasa') && moon.t > 0) { g.lineWidth = 7 * S; g.strokeStyle = `rgba(225,232,255,${.14 * moon.t * ss(0, 8, t('tsukigasa'))})`; g.beginPath(); g.arc(moon.x, moon.y, 78 * S, 0, 7); g.stroke(); }
  if (amb('ryuuseigun') && live && Math.random() < dt / 1.6) shoot.push({x: rnd(W * .2, W), y: rnd(0, H * .3), t: 0}); // 流星群
  if (amb('shogatsu') && place !== 'mori' && ph < 160) { const a = ss(0, 4, t('shogatsu')) * (1 - ss(140, 160, ph)), x = W * .24 + Math.sin(now * .6) * 14 * S, y = H * .2 + Math.sin(now * .9) * 8 * S; // たこあげ
    g.globalAlpha = a; g.strokeStyle = 'rgba(80,70,70,.45)'; g.lineWidth = .8 * S; g.beginPath(); g.moveTo(x, y + 12 * S); g.quadraticCurveTo(x - 30 * S, y + 170 * S, -10 * S, H * .8); g.stroke();
    g.strokeStyle = day2(['#d84a3a', '#7a4050', '#2a1a24']); g.lineWidth = 2 * S; g.beginPath(); g.moveTo(x, y + 12 * S);
    for (let i = 1; i < 8; i++) g.lineTo(x + Math.sin(now * 3 + i * .8) * 4 * S, y + 12 * S + i * 5 * S); g.stroke();
    g.save(); g.translate(x, y); g.rotate(Math.sin(now * .8) * .15); g.fillStyle = day2(['#f6eedc', '#a8a0b0', '#3a3a50']); g.fillRect(-10 * S, -12 * S, 20 * S, 24 * S);
    circ(0, 0, 6 * S, day2(['#d84a3a', '#7a4050', '#2a1a24'])); g.restore(); g.globalAlpha = 1; }
  if (amb('kamihikouki')) { const k = t('kamihikouki') / 16; // 紙ひこうき
    if (k < 1) { const x = lerp(-.05, .74, k) * W, y = H * .36 + k * H * .2 + Math.sin(k * 9) * 12 * S;
      g.save(); g.translate(x, y); g.rotate(Math.cos(k * 9) * .18 + .15); g.fillStyle = day2(['#ffffff', '#d0c8d8', '#5a5c78']);
      g.beginPath(); g.moveTo(13 * S, 0); g.lineTo(-10 * S, -6 * S); g.lineTo(-7 * S, 0); g.lineTo(-10 * S, 4 * S); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(120,120,140,.5)'; g.lineWidth = .7 * S; line(13 * S, 0, -7 * S, 0); g.restore(); } }
}

// ---- とおく（山や海のきわ） ----
const ridge2 = x => H * .67 - Math.sin(x / W * 3.2 + 2) * 26 * S;
const trainOn = () => amb('densha') && since('densha') < 230 && (since('densha') % 75) < 32;
function drawFar(dt, live, night) {
  if (place === 'oka' && trainOn()) { const k = (since('densha') % 75) / 32, head = lerp(-110 * S, W + 20 * S, k); // 電車
    const body = day2(['#efe6cc', '#8a84a0', '#2a2c44']), stripe = day2(['#3a8a6a', '#3a4a58', '#141a26']), win = night > .3 ? `rgba(255,226,150,${.4 + night * .6})` : day2(['#9ab8d0', '#5a5a78', '#1a1c30']);
    for (let i = 0; i < 4; i++) { const x = head - i * 26 * S, y = ridge2(x) + 1 * S, sl = Math.atan2(ridge2(x + 5) - ridge2(x - 5), 10);
      g.save(); g.translate(x, y); g.rotate(sl); g.fillStyle = body; g.fillRect(-12 * S, -9 * S, 24 * S, 9 * S); g.fillStyle = stripe; g.fillRect(-12 * S, -3.4 * S, 24 * S, 1.6 * S);
      g.fillStyle = win; for (let j = 0; j < 3; j++) g.fillRect(-9 * S + j * 7 * S, -7.4 * S, 4.4 * S, 2.8 * S); g.restore(); } }
  if (place === 'umibe' && amb('fune')) { const k = since('fune') / 170; // 船
    if (k < 1) { const x = lerp(-.06, .66, k) * W, y = L.hz + 1 * S; g.globalAlpha = ss(0, .03, k) * (1 - ss(.9, 1, k));
      g.fillStyle = day2(['#3a4050', '#2a2a3a', '#0e1020']); g.beginPath(); g.moveTo(x - 18 * S, y - 5 * S); g.lineTo(x + 20 * S, y - 5 * S); g.lineTo(x + 15 * S, y); g.lineTo(x - 15 * S, y); g.fill();
      g.fillStyle = day2(['#f2f0ea', '#9a98b0', '#30324a']); g.fillRect(x - 9 * S, y - 10 * S, 14 * S, 5 * S); g.fillStyle = day2(['#c84a3a', '#6a3a48', '#201820']); g.fillRect(x - 5 * S, y - 14 * S, 3 * S, 4 * S);
      if (night > .2) for (const lx of [-6, -1, 3]) circ(x + lx * S, y - 8 * S, 1 * S, `rgba(255,220,150,${night})`); g.globalAlpha = 1; } }
  if (place === 'umibe' && has('greenflash') && sun0.on) { const top = sun0.y - 36 * S; // グリーンフラッシュ
    if (top > L.hz - 6 * S && top < L.hz + 1 * S) { const gl = g.createRadialGradient(sun0.x, L.hz - 1 * S, 0, sun0.x, L.hz - 1 * S, 16 * S); gl.addColorStop(0, 'rgba(140,255,170,.9)'); gl.addColorStop(1, 'rgba(140,255,170,0)');
      g.fillStyle = gl; g.fillRect(sun0.x - 16 * S, L.hz - 17 * S, 32 * S, 17 * S); ell(sun0.x, L.hz - .5 * S, 7 * S, 1.6 * S, 'rgba(160,255,180,.95)'); } }
  if (amb('koinobori') && (place === 'oka' || place === 'engawa')) { const bx = place === 'oka' ? W * .1 : W * .06, by = place === 'oka' ? ridge2(W * .1) + 2 * S : H * .6, hp = place === 'oka' ? 56 * S : 96 * S, k = place === 'oka' ? .7 : 1; // こいのぼり
    g.strokeStyle = day2(['#9a7a5a', '#4a4048', '#1a1820']); g.lineWidth = 2 * S * k; line(bx, by, bx, by - hp); circ(bx, by - hp - 2 * S, 2.6 * S * k, day2(['#e8c050', '#6a5a50', '#1e1a20']));
    ['#2a2a34', '#d84a3a', '#3a6ad0'].forEach((c0, i) => { const s = k * (1 - i * .15), y0 = by - hp + (8 + i * 16) * S * k, len = 34 * S * s, wv = Math.sin(now * 2.4 + i) * 3 * S, col = day2([c0, '#4a4252', '#14121c']);
      g.fillStyle = col; g.beginPath(); g.moveTo(bx + 1 * S, y0 - 5 * S * s); g.quadraticCurveTo(bx + len * .5, y0 - 7 * S * s + wv * .5, bx + len, y0 + wv - 2 * S * s);
      g.lineTo(bx + len + 7 * S * s, y0 + wv - 6 * S * s); g.lineTo(bx + len + 4 * S * s, y0 + wv); g.lineTo(bx + len + 7 * S * s, y0 + wv + 6 * S * s);
      g.lineTo(bx + len, y0 + wv + 2 * S * s); g.quadraticCurveTo(bx + len * .5, y0 + 7 * S * s + wv * .5, bx + 1 * S, y0 + 5 * S * s); g.fill();
      circ(bx + 6 * S * s, y0, 2.6 * S * s, day2(['#ffffff', '#9a98b0', '#3a3c50'])); circ(bx + 6 * S * s, y0, 1.2 * S * s, '#141014'); }); }
}
let sun0 = {on: false};

// ---- てまえ（人やねこのそば） ----
function drawWorldFront(dt, live, night) {
  if (amb('higanbana') && (place === 'oka' || place === 'mori')) for (const fx of place === 'oka' ? [.07, .14, .3, .4] : [.07, .16, .32]) for (let j = 0; j < 3; j++) { // ひがんばな
    const x = W * fx + (j - 1) * 8 * S + hh(j + fx * 100) * 4 * S, gy = L.ground(x) + 6 * S, h = (16 + hh(j * 3 + fx * 50) * 7) * S, y = gy - h, red = day2(['#e0302a', '#7a3040', '#2a1420']);
    g.strokeStyle = day2(['#5a8a3a', '#3a4a3a', '#141a18']); g.lineWidth = 1.4 * S; line(x, gy, x, y);
    for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2 + j, cx = Math.cos(an), sy = Math.sin(an);
      g.strokeStyle = red; g.lineWidth = 2 * S; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + cx * 6 * S, y + sy * 3 * S - 4 * S, x + cx * 9 * S, y + sy * 3 * S + 1 * S); g.stroke();
      g.lineWidth = .6 * S; line(x, y, x + cx * 12 * S, y + sy * 5 * S - 6 * S); } }
  if (place === 'engawa' && amb('tanabata')) { const bx = L.x0 - 36 * S, by = L.field(bx) + 4 * S, tx = bx - 26 * S, ty = H * .3, sw = Math.sin(now * .9) * 6 * S; // ささかざり
    g.strokeStyle = day2(['#6a9a4a', '#3a4a3a', '#141a18']); g.lineWidth = 3 * S; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx - 8 * S, (by + ty) / 2, tx + sw, ty); g.stroke();
    for (let i = 0; i < 9; i++) { const u = .25 + i * .085, x = lerp(bx, tx + sw, u) - 4 * S, y = lerp(by, ty, u), d = i % 2 ? 1 : -1;
      ell(x + d * 12 * S, y + 2 * S, 13 * S, 3.4 * S, day2(['#5a9a48', '#3a4a3a', '#101816']), d * .5);
      if (i > 0) { const c = ['#e85a6a', '#f0c84a', '#5a9ae0', '#9ad06a', '#c08ae0'][i % 5], s2 = Math.sin(now * 1.6 + i) * .12;
        g.save(); g.translate(x - d * 4 * S, y + 4 * S); g.rotate(s2); g.fillStyle = day2([c, '#5a5266', '#1a1824']); g.fillRect(-3.2 * S, 0, 6.4 * S, 19 * S); g.restore(); } } }
  if (place === 'engawa' && amb('katorisenkou')) { const x = L.stone[0] - 58 * S, y = L.stone[1] + 23 * S; // かとりせんこう（ふみ石の上）
    ell(x, y, 13 * S, 3.6 * S, day2(['#6a6a70', '#3a3a48', '#14141c']));
    g.strokeStyle = day2(['#3a6a3a', '#2a3a32', '#0e1614']); g.lineWidth = 1.6 * S; g.beginPath();
    for (let a = 0; a < 14; a += .3) g.lineTo(x + Math.cos(a) * a * .85 * S, y - 3 * S + Math.sin(a) * a * .26 * S); g.stroke();
    const ex = x + Math.cos(14) * 11.9 * S, ey = y - 3 * S + Math.sin(14) * 3.6 * S; circ(ex, ey, 1.2 * S, '#ff7a4a');
    g.strokeStyle = `rgba(235,235,245,${.4 - night * .15})`; g.lineWidth = 1 * S; g.beginPath(); g.moveTo(ex, ey);
    for (let i = 1; i < 16; i++) g.lineTo(ex + Math.sin(now * 1.3 - i * .45) * i * .5 * S, ey - i * 3 * S); g.stroke(); }
  if (amb('koneko') && cat.st === 'come') { const C = COATS[day.coat] || COATS.chatora, fur = r3(C.fur), x = cat.x + 44 * S, cy = L.ground(x), st = Math.sin(now * 11) * 2 * S; // こねこも、とことこ
    g.strokeStyle = fur; g.lineWidth = 2.6 * S; line(x - 5 * S, cy - 7 * S, x - 5 * S + st, cy); line(x + 5 * S, cy - 7 * S, x + 5 * S - st, cy);
    ell(x, cy - 9 * S, 9 * S, 4.6 * S, fur); circ(x - 9 * S, cy - 14 * S, 5 * S, fur);
    g.fillStyle = fur; g.beginPath(); g.moveTo(x - 13 * S, cy - 16 * S); g.lineTo(x - 12 * S, cy - 22 * S); g.lineTo(x - 9 * S, cy - 18 * S); g.lineTo(x - 6 * S, cy - 22 * S); g.lineTo(x - 5 * S, cy - 16 * S); g.fill();
    g.strokeStyle = r3(C.fur); line(x + 8 * S, cy - 10 * S, x + 13 * S, cy - 17 * S); }
  if (amb('koneko') && cat.st === 'sleep') { const C = COATS[day.coat] || COATS.chatora, fur = r3(C.fur), x = cat.x + 48 * S, cy = L.ground(x); // こねこ
    ell(x, cy - 6 * S, 10 * S, 6.4 * S + Math.sin(now * 2.2) * .4 * S, fur); circ(x - 8 * S, cy - 8 * S, 5.4 * S, fur);
    g.fillStyle = fur; g.beginPath(); g.moveTo(x - 12 * S, cy - 10 * S); g.lineTo(x - 11 * S, cy - 16 * S); g.lineTo(x - 8 * S, cy - 12 * S); g.lineTo(x - 5 * S, cy - 16 * S); g.lineTo(x - 4 * S, cy - 10 * S); g.fill();
    g.strokeStyle = '#2a2020'; g.lineWidth = .9 * S; g.beginPath(); g.arc(x - 10 * S, cy - 8 * S, 1.3 * S, .2, Math.PI - .2); g.stroke(); }
  if (amb('meaatta') && since('meaatta') < 3 && !wd.done.has('meaatta') && cat.st === 'sleep') { wd.done.add('meaatta'); cat.stir = 2.2; } // ねこと、目があう
  if (amb('kushami') && since('kushami') < 3 && !wd.done.has('kushamiCat')) { wd.done.add('kushamiCat'); cat.stir = 2.4; } // ねこが、びくっ
}
