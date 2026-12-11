// なにもしない ― データ：場所・季節・できごと・色

// できごと（t: 起きるまでの「なにもしない時間」秒 / p: その日に起きる確率 / w: 絵日記の絵に選ばれやすさ / hide: 日記には書かない）
const E = (t, id, p, w, say, line, o = {}) => ({t, id, p, w, say, line, ...o});

// どこでも、季節をこえて
const kumo = E(5, 'kumo', 1, 1, '雲が、ゆっくり流れていく。', 'くもが、ゆっくりながれていた。', {hide: 1});
const urokoEv = E(5, 'kumo', 1, 2, 'うろこ雲が、空にひろがっている。', 'うろこぐもが、そらいっぱいにならんでいた。');
const yuyake = E(95, 'yuyake', 1, 4, '空が、だんだん色づいていく。', 'そらが、オレンジいろになった。');
const hoshi = E(160, 'hoshi', 1, 4, '一番星、みつけた。', 'いちばんぼしを、みつけた。');
const yume = E(300, 'yume', 1, 4, 'なんだか、ねむくなってきた……', 'なんだか、ねむくなって、うとうとした。');
const nagare = (t, p) => E(t, 'nagare', p, 5, 'あ、流れ星。', 'ながれぼしが、ひとつながれた。');
const karasu = p => E(125, 'karasu', p, 3, 'カラスが山へ帰っていく。', 'カラスが、山へかえっていった。');
const neko = (p, say, line) => E(60, 'neko', p, 6, say, line);
const chou = (t, p) => E(t, 'chou', p, 2, 'ちょうちょが、ひらひら。', 'ちょうちょが、ひらひらとんできた。');
const uguisu = E(30, 'kotori', .8, 3, 'うぐいすが鳴いた。ホーホケキョ。', 'うぐいすが、ホーホケキョってないた。');
const suzume = E(30, 'kotori', .8, 3, 'すずめが、まるくふくらんでいる。', 'すずめが、まんまるにふくらんでいた。');
const kotori = (t, p) => E(t, 'kotori', p, 3, '小鳥が枝にとまって、うたっている。', 'ことりが、木のえだでうたっていた。');
const semi = E(12, 'semi', 1, 2, 'セミが鳴いている。', 'セミが、ミーンミーンないていた。');
const nyudo = E(6, 'nyudo', 1, 2, '遠くに、大きな入道雲。', 'とおくに、おおきなにゅうどうぐもがあった。');
const hotaru = p => E(215, 'hotaru', p, 6, 'ホタルが、ふわりと光る。', 'ホタルが、ふわふわひかっていた。');
const hanabi = p => E(235, 'hanabi', p, 7, '遠くで、花火があがった。', 'とおくで、はなびがあがった。ドーンって、おとがした。');
const ginga = p => E(360, 'ginga', p, 7, '空いっぱいに、天の川。', 'そらいっぱいに、あまのがわがみえた。');
const ochiba = E(15, 'ochiba', 1, 3, '葉っぱが、くるくる落ちてくる。', 'あかやきいろのはっぱが、くるくるおちてきた。');
const mushi = E(210, 'mushi', 1, 4, '虫の声が、きこえてくる。', 'むしが、リーンリーンとないていた。');
const iki = E(20, 'iki', 1, 2, '吐く息が、白い。', 'はくいきが、しろかった。');
const yuki = p => E(175, 'yuki', p, 6, '雪が、ふってきた。', 'ゆきが、しんしんとふってきた。');
const fuyuboshi = E(360, 'fuyuboshi', .7, 7, '冬の星が、きらきら。オリオン座だ。', 'ふゆのほしが、いつもよりきらきらしていた。オリオンざをみつけた。');
const tanuki = p => E(270, 'tanuki', p, 6, 'あ、たぬきが、こっちを見ている。', 'たぬきが、おかのむこうから、そっとこっちをみていた。');
const tsuki = {
  haru: E(190, 'tsuki', 1, 5, 'ぼんやりした月が、のぼってきた。', 'おぼろづきが、ぼんやりひかっていた。'),
  natsu: E(190, 'tsuki', 1, 5, '月がのぼってきた。', 'まるいおつきさまが、のぼった。'),
  aki: E(190, 'tsuki', 1, 6, 'まんまるの月。お月見だ。', 'まんまるのおつきさまで、おつきみをした。'),
  fuyu: E(190, 'tsuki', 1, 5, 'つめたい空に、月がのぼった。', 'つめたいそらに、おつきさまがひかっていた。')
};

// えんがわで
const ocha = E(8, 'ocha', 1, 1, 'お茶のゆげが、ゆらゆら。', 'おちゃのゆげが、ゆらゆらしていた。');
const akari = E(175, 'akari', 1, 4, 'へやのあかりが、しょうじをてらす。', 'へやのあかりが、しょうじをぽっとてらしていた。');
const nekoEngawa = neko(.65, 'ねこがやってきて、ざぶとんでまるくなった。', 'ねこがきて、ざぶとんのうえでまるくなった。');

// うみべで
const nami = E(3, 'nami', 1, 1, '波の音が、よせてはかえす。', 'なみが、よせてはかえしていた。');
const umineko = E(20, 'kamome', .85, 3, 'ウミネコが、くいにとまった。', 'ウミネコが、くいのうえでミャーミャーないていた。');
const kani = E(45, 'kani', .7, 4, 'カニが、よこあるきしている。', 'カニが、よこあるきで、ちかくまできた。');
const nekoUmi = neko(.35, 'ねこがやってきて、すなの上でまるくなった。', 'ねこがきて、すなのうえでまるくなった。');
const yuhi = E(95, 'yuyake', 1, 5, '夕日が、海にしずんでいく。', 'ゆうひが、うみにしずんでいった。');
const toudai = E(170, 'toudai', 1, 4, '灯台のあかりが、まわりはじめた。', 'とうだいのあかりが、くるくるまわっていた。');
const tsukiUmi = E(195, 'tsuki', 1, 6, '月の光が、海に道をつくっている。', 'つきのひかりが、うみにみちをつくっていた。');
const umiCommon = [nami, umineko, kani, nekoUmi, yuhi, hoshi, toudai, tsukiUmi, nagare(250, .6), yume];

const PLACES = {
  oka: {name: 'おか', ev: {
    haru: [kumo, E(10, 'sakura', 1, 3, 'さくらの花びらが、ひらひら。', 'さくらのはなびらが、ひらひらちっていた。'), chou(18, .8), uguisu,
      E(45, 'wata', .6, 2, '綿毛が、風にのってきた。', 'たんぽぽのわたげが、とんでいった。'),
      neko(.65, 'ねこがやってきて、となりでまるくなった。', 'ねこがきて、となりでまるくなってねた。'), yuyake, karasu(.5), hoshi, tsuki.haru, nagare(245, .5), tanuki(.4), yume,
      E(360, 'yozakura', .6, 7, '月あかりに、さくらが白くひかっている。', 'よるのさくらが、しろくひかって、きれいだった。')],
    natsu: [nyudo, semi, chou(18, .7), kotori(30, .6),
      neko(.65, 'ねこがやってきて、こかげでのびている。', 'ねこがきて、こかげでながーくなってねた。'), yuyake, hoshi, tsuki.natsu, hotaru(.7), hanabi(.6), nagare(265, .5), yume, ginga(.6)],
    aki: [urokoEv, ochiba, E(35, 'tonbo', .75, 3, '赤とんぼが、すいすい。', 'あかとんぼが、すいすいとんでいた。'), kotori(50, .6),
      neko(.65, 'ねこがやってきて、落ち葉の上でまるくなった。', 'ねこがきて、おちばのうえでまるくなってねた。'), yuyake, karasu(.85), hoshi, tsuki.aki,
      E(200, 'usagi', .6, 6, 'うさぎが、月の下ではねている。', 'おつきさまのしたで、うさぎがぴょんぴょんはねていた。'), mushi, nagare(245, .6), tanuki(.5), yume, ginga(.4)],
    fuyu: [kumo, iki, suzume, neko(.65, 'ねこがやってきて、ぴったりくっついてきた。', 'ねこがきて、ぴったりくっついてねた。あったかかった。'),
      E(80, 'usagi', .6, 6, 'まっしろなうさぎが、雪の上をはねている。', 'まっしろなうさぎが、ゆきのうえをはねていた。'), yuyake, karasu(.6), hoshi, yuki(.5), tsuki.fuyu, nagare(245, .6), tanuki(.4), yume, fuyuboshi]
  }},
  engawa: {name: 'えんがわ', ev: {
    haru: [kumo, ocha, E(10, 'ume', 1, 3, '梅の花が、ほころんでいる。', 'うめのはながさいていた。いいにおいがした。'), chou(18, .7), uguisu, nekoEngawa,
      yuyake, hoshi, akari, tsuki.haru, nagare(250, .4), yume],
    natsu: [kumo, ocha, E(10, 'furin', 1, 3, '風鈴が、ちりんと鳴った。', 'ふうりんが、ちりんちりんとなっていた。'), semi,
      E(40, 'kaeru', .7, 4, 'カエルが、ふみ石にのっている。', 'カエルが、ふみいしのうえで、ケロケロないた。'), nekoEngawa,
      E(70, 'katatsumuri', .6, 4, 'かたつむりが、柱をのぼりはじめた。', 'かたつむりが、はしらをゆっくりのぼっていた。'),
      yuyake, hoshi, akari, tsuki.natsu, hotaru(.6), nagare(250, .4), yume],
    aki: [kumo, ocha, E(12, 'hoshigaki', 1, 3, 'のき下で、ほしがきがゆれている。', 'のきしたで、ほしがきがゆれていた。'), ochiba,
      E(35, 'kotori', .7, 3, '小鳥が、かきをつつきにきた。', 'ことりが、かきをつつきにきた。'), nekoEngawa, yuyake, karasu(.7), hoshi, akari,
      E(190, 'tsuki', 1, 6, 'まんまるの月。おだんごをそなえて、お月見。', 'おだんごをそなえて、おつきみをした。'), mushi, nagare(250, .4), yume],
    fuyu: [kumo, ocha, E(12, 'tsurara', 1, 3, 'のき下に、つららがさがっている。', 'のきしたに、つららがさがっていた。'), iki, suzume, nekoEngawa,
      yuyake, karasu(.5), hoshi, akari, yuki(.5), tsuki.fuyu, nagare(250, .4), yume]
  }},
  umibe: {name: 'うみべ', ev: {
    haru: [...umiCommon, kumo, E(30, 'kai', .8, 2, 'さくら色の貝がらが、おちている。', 'すなのうえに、さくらいろのかいがらがあった。')],
    natsu: [...umiCommon, nyudo, hanabi(.6),
      E(225, 'yakouchu', .6, 7, '波が、青く光っている……夜光虫だ。', 'なみが、あおくひかっていた。やこうちゅうだって。')],
    aki: [...umiCommon, urokoEv, E(130, 'wataridori', .8, 4, 'わたり鳥が、海をこえていく。', 'わたりどりが、うみのむこうへとんでいった。')],
    fuyu: [...umiCommon, kumo, iki, yuki(.4), fuyuboshi]
  }}
};
for (const p of Object.values(PLACES)) for (const s in p.ev) p.ev[s].sort((a, b) => a.t - b.t);
const ALL_EV = Object.values(PLACES).flatMap(p => Object.values(p.ev).flat());

const SEASONS = {
  haru: {name: 'はる', weather: ['はれ', 'はれ', 'くもりときどきはれ']},
  natsu: {name: 'なつ', weather: ['はれ', 'はれ', 'はれ']},
  aki: {name: 'あき', weather: ['はれ', 'はれ', 'はれ', 'くもりときどきはれ']},
  fuyu: {name: 'ふゆ', weather: ['はれ', 'はれ', 'ゆき']}
};
const DAY_END = 430;
const ENDS = ['なんにもしなかったけど、いい日だった。', 'きょうは、それだけ。でも、それでいい。', 'またあした、ここにこよう。'];
const seasonOf = m => m >= 3 && m <= 5 ? 'haru' : m >= 6 && m <= 8 ? 'natsu' : m >= 9 && m <= 11 ? 'aki' : 'fuyu';
const REAL = seasonOf(new Date().getMonth() + 1);

// タイトル画面で見える、その場所と季節の気配
const TITLE_AMB = {
  oka: {haru: ['sakura'], natsu: ['nyudo'], aki: ['ochiba', 'kumo'], fuyu: ['yuki']},
  engawa: {haru: ['ume', 'ocha'], natsu: ['furin', 'ocha'], aki: ['hoshigaki', 'ochiba', 'ocha'], fuyu: ['tsurara', 'ocha', 'yuki']},
  umibe: {haru: ['nami'], natsu: ['nami', 'nyudo'], aki: ['nami', 'kumo'], fuyu: ['nami', 'yuki']}
};

// 季節の色（午後・夕方・宵・夜）
const BASE = {sky: ['#5aa7e0', '#d4ecf7'], far1: ['#8fb3cf', '#a58aa8', '#57497a', '#1a1c3c'], far2: ['#79a874', '#7f7e6a', '#3e3c5a', '#14172f'],
  hillT: ['#8cc46a', '#a2a05a', '#4a5a4c', '#18242a'], hillB: ['#5e9a4a', '#6a7040', '#2c3a36', '#0e161c'],
  leaf: ['#4f8f3e', '#5f6e34', '#2a3b32', '#0b1519'], leaf2: ['#6cae4f', '#8a8a42', '#36483a', '#121e22'], grass: ['#4f8a3c', '#5c6a34', '#273630', '#0a1216'],
  hedge: ['#3f7a38', '#55602f', '#25332c', '#0a1317'], hedge2: ['#5a9a48', '#76803c', '#304236', '#0f1a1c'],
  seaH: ['#a6d2e8', '#f0c4a0', '#7a6a8e', '#1a2040'], seaN: ['#3f86b8', '#5a7aa0', '#343c66', '#0c1430'],
  sand: ['#ecdcb4', '#e0bf98', '#6e6478', '#22233a'], sandB: ['#e2cfa2', '#cfa984', '#57506a', '#1a1b2e'],
  bird: ['#6d8fb8', '#f3e2c2', 1], gh: 1, tree: 'leaf'};
const PALS = {
  haru: {sky: ['#6db3e4', '#e2eef6'], hillT: ['#9fd07a', '#a9a65e', '#4a5a4c', '#18242a'], hillB: ['#6aa552', '#6a7040', '#2c3a36', '#0e161c'],
    leaf: ['#eeb0c2', '#d9a0a6', '#6a5266', '#2a2438'], leaf2: ['#fbd5df', '#efc0bc', '#8a7088', '#3e3650'], bird: ['#8f9a5a', '#e0d8a8', 1]},
  natsu: {sky: ['#3f98e2', '#cfe8f7'], hillT: ['#7cc05a', '#9aa058', '#45574a', '#16222a'], hillB: ['#4e9440', '#647040', '#2a3834', '#0d151c'],
    leaf: ['#3a8232', '#55682f', '#25372e', '#0b1519'], leaf2: ['#58a443', '#7a8a3e', '#33463a', '#121e22'], gh: 1.3,
    seaH: ['#9fd4f0', '#f4c09a', '#7a6a8e', '#1a2040'], seaN: ['#2a86c8', '#4f78a8', '#30406c', '#0a1432']},
  aki: {sky: ['#5a9fd8', '#e6eef0'], far2: ['#a39a6a', '#8a7462', '#463c56', '#15172e'], hillT: ['#cbb45e', '#c09858', '#57503f', '#1c1f26'], hillB: ['#9a8a40', '#7a6438', '#38342c', '#0e131a'],
    leaf: ['#d0662e', '#b8553a', '#4f3436', '#16121a'], leaf2: ['#eaa03c', '#d27a40', '#644238', '#1e1820'], grass: ['#a08a44', '#8a6a3a', '#3a3428', '#0e1216'],
    hedge: ['#4a7a3a', '#5e5c30', '#283028', '#0a1215']},
  fuyu: {sky: ['#79aedb', '#e8f0f5'], far1: ['#c4d2e4', '#c6aec4', '#5e5684', '#262a4c'], far2: ['#dfe7ef', '#d4c0c8', '#6a6c90', '#2c3356'],
    hillT: ['#f2f6f9', '#ecd6d4', '#8a8eb0', '#3e4670'], hillB: ['#d8e1ea', '#cbb6bc', '#5e6386', '#262d4e'], grass: ['#a3a48e', '#8e8a7e', '#4d5264', '#1c2234'],
    hedge: ['#355c40', '#4a5040', '#262e3a', '#0c1420'], seaH: ['#b4cce0', '#e2c4c0', '#6e6a90', '#1a2244'], seaN: ['#4a7898', '#5a6c8c', '#2e3a62', '#0a1430'],
    sand: ['#e8e6e0', '#dccac0', '#6a6a84', '#22253e'], sandB: ['#d8d6d0', '#c8b4aa', '#555670', '#1a1c32'],
    bird: ['#8a6448', '#efe6d6', 1.3], gh: .55, tree: 'bare'}
};
// えんがわの庭の木：春は梅、秋は柿
const UME = {leaf: ['#f4d6de', '#e6c0c0', '#6e6070', '#26222e'], leaf2: ['#fdf0f3', '#f2d4cc', '#857888', '#322c3c']};

const LEAF_C = ['#d0662e', '#e8a03a', '#c0442e', '#d9b040'];
const FIRE_C = ['#ffb36b', '#ff7a8a', '#9fe0ff', '#fff1a0', '#c9a0ff'];
const NYUDO = [[0, 0, 95], [80, -20, 70], [-80, -10, 70], [20, -100, 80], [-40, -170, 60], [40, -200, 55], [-5, -250, 45]];
const ORION = [[-.9, -1.1, 2.6, '#ffc890'], [.65, -1, 2], [-.25, .05, 1.8], [0, 0, 1.8], [.25, -.05, 1.8], [-.7, 1.2, 1.9], [.8, 1.1, 2.6, '#cfe0ff']];
const BLOBS = [[-110, -200, 62], [-40, -250, 78], [50, -240, 74], [110, -190, 56], [0, -180, 70], [-70, -170, 52], [70, -170, 52]];
const KAKI = [[-95, -185], [-35, -215], [45, -205], [95, -175], [-60, -150], [20, -160], [70, -225], [-10, -240]];
