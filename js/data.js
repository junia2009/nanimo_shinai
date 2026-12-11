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
const iruka = E(140, 'iruka', .35, 6, '沖で、イルカがはねた。', 'おきで、イルカがはねていた。');

// もりで
const seseragi = E(3, 'seseragi', 1, 1, '小川が、さらさら流れている。', 'おがわが、さらさらながれていた。');
const komorebi = E(5, 'komorebi', 1, 2, '木もれ日が、ゆれている。', 'こもれびが、きらきらゆれていた。');
const kitsutsuki = E(40, 'kitsutsuki', .6, 3, 'どこかで、キツツキが木をたたいている。', 'キツツキが、コンコンコンって木をたたいていた。');
const nekoMori = neko(.4, 'ねこがやってきて、切り株のそばでまるくなった。', 'ねこがきて、きりかぶのそばでまるくなった。');
const shika = p => E(110, 'shika', p, 6, 'しかが、小川の水をのみにきた。', 'しかが、おがわにみずをのみにきた。');
const yuyakeMori = E(95, 'yuyake', 1, 4, '木のあいだから、夕日がさしこむ。', '木のあいだから、ゆうひがさしこんだ。');
const hoshiMori = E(165, 'hoshi', 1, 4, 'こずえのすきまに、星がひとつ。', 'こずえのすきまに、ほしがひかっていた。');
const fukurou = p => E(205, 'fukurou', p, 6, 'ふくろうが、ホウ、ホウと鳴いた。', 'ふくろうが、ホウホウとないていた。');
const moriCommon = [seseragi, kitsutsuki, nekoMori, yuyakeMori, hoshiMori, yume];

// 雨の日（はれるまで）
const ame = E(2, 'ame', 0, 2, '雨が、しとしとふっている。', 'あめが、しとしとふっていた。');
const niji = E(78, 'niji', 0, 7, '雨があがって、虹がでた。', 'あめがやんで、にじがでた。');
// たまにしか、おきないこと
const RARE = [E(70, 'hikoukigumo', .25, 4, '飛行機雲が、空に一本。', 'ひこうきぐもが、そらにまっすぐのびていった。'),
  E(85, 'fusen', .15, 6, '赤い風船が、空にのぼっていく。', 'あかいふうせんが、そらへのぼっていった。'),
  E(140, 'kikyu', .12, 6, '遠くに、気球がうかんでいる。', 'とおくに、ききゅうがうかんでいた。')];
const shabon = E(40, 'shabon', .2, 5, 'しゃぼん玉が、どこからか、とんできた。', 'どこからか、しゃぼんだまがとんできた。');
const tentou = E(25, 'tentou', .5, 3, 'てんとうむしが、草の先までのぼっていく。', 'てんとうむしが、くさのさきっぽまでのぼっていた。');

const PLACES = {
  oka: {name: 'おか', ev: {
    haru: [kumo, tentou, E(10, 'sakura', 1, 3, 'さくらの花びらが、ひらひら。', 'さくらのはなびらが、ひらひらちっていた。'), chou(18, .8), uguisu,
      E(45, 'wata', .6, 2, '綿毛が、風にのってきた。', 'たんぽぽのわたげが、とんでいった。'),
      neko(.65, 'ねこがやってきて、となりでまるくなった。', 'ねこがきて、となりでまるくなってねた。'), yuyake, karasu(.5), hoshi, tsuki.haru, nagare(245, .5), tanuki(.4), yume,
      E(360, 'yozakura', .6, 7, '月あかりに、さくらが白くひかっている。', 'よるのさくらが、しろくひかって、きれいだった。')],
    natsu: [nyudo, semi, tentou, chou(18, .7), kotori(30, .6),
      neko(.65, 'ねこがやってきて、こかげでのびている。', 'ねこがきて、こかげでながーくなってねた。'), yuyake, hoshi, tsuki.natsu, hotaru(.7), hanabi(.6), nagare(265, .5), yume, ginga(.6)],
    aki: [urokoEv, ochiba, E(35, 'tonbo', .75, 3, '赤とんぼが、すいすい。', 'あかとんぼが、すいすいとんでいた。'), kotori(50, .6),
      neko(.65, 'ねこがやってきて、落ち葉の上でまるくなった。', 'ねこがきて、おちばのうえでまるくなってねた。'), yuyake, karasu(.85), hoshi, tsuki.aki,
      E(200, 'usagi', .6, 6, 'うさぎが、月の下ではねている。', 'おつきさまのしたで、うさぎがぴょんぴょんはねていた。'), mushi, nagare(245, .6), tanuki(.5), yume, ginga(.4), fukurou(.4)],
    fuyu: [kumo, iki, suzume, neko(.65, 'ねこがやってきて、ぴったりくっついてきた。', 'ねこがきて、ぴったりくっついてねた。あったかかった。'),
      E(80, 'usagi', .6, 6, 'まっしろなうさぎが、雪の上をはねている。', 'まっしろなうさぎが、ゆきのうえをはねていた。'), yuyake, karasu(.6), hoshi, yuki(.5), tsuki.fuyu, nagare(245, .6), tanuki(.4), yume, fuyuboshi, fukurou(.4)]
  }},
  engawa: {name: 'えんがわ', ev: {
    haru: [kumo, ocha, E(10, 'ume', 1, 3, '梅の花が、ほころんでいる。', 'うめのはながさいていた。いいにおいがした。'), chou(18, .7), uguisu, nekoEngawa,
      yuyake, hoshi, akari, tsuki.haru, nagare(250, .4), yume],
    natsu: [kumo, ocha, E(10, 'furin', 1, 3, '風鈴が、ちりんと鳴った。', 'ふうりんが、ちりんちりんとなっていた。'), semi,
      E(40, 'kaeru', .7, 4, 'カエルが、ふみ石にのっている。', 'カエルが、ふみいしのうえで、ケロケロないた。'), nekoEngawa,
      E(70, 'katatsumuri', .6, 4, 'かたつむりが、柱をのぼりはじめた。', 'かたつむりが、はしらをゆっくりのぼっていた。'),
      yuyake, hoshi, akari, tsuki.natsu, hotaru(.6), nagare(250, .4), yume,
      E(200, 'yamori', .6, 4, 'しょうじに、やもりのかげがうつった。', 'しょうじに、やもりのかげがうつっていた。')],
    aki: [kumo, ocha, E(12, 'hoshigaki', 1, 3, 'のき下で、ほしがきがゆれている。', 'のきしたで、ほしがきがゆれていた。'), ochiba,
      E(35, 'kotori', .7, 3, '小鳥が、かきをつつきにきた。', 'ことりが、かきをつつきにきた。'), nekoEngawa, yuyake, karasu(.7), hoshi, akari,
      E(190, 'tsuki', 1, 6, 'まんまるの月。おだんごをそなえて、お月見。', 'おだんごをそなえて、おつきみをした。'), mushi, nagare(250, .4), yume],
    fuyu: [kumo, ocha, E(12, 'tsurara', 1, 3, 'のき下に、つららがさがっている。', 'のきしたに、つららがさがっていた。'), iki, suzume, nekoEngawa,
      yuyake, karasu(.5), hoshi, akari, yuki(.5), tsuki.fuyu, nagare(250, .4), yume]
  }},
  umibe: {name: 'うみべ', ev: {
    haru: [...umiCommon, kumo, E(30, 'kai', .8, 2, 'さくら色の貝がらが、おちている。', 'すなのうえに、さくらいろのかいがらがあった。')],
    natsu: [...umiCommon, nyudo, hanabi(.6), iruka,
      E(225, 'yakouchu', .6, 7, '波が、青く光っている……夜光虫だ。', 'なみが、あおくひかっていた。やこうちゅうだって。')],
    aki: [...umiCommon, urokoEv, iruka, E(130, 'wataridori', .8, 4, 'わたり鳥が、海をこえていく。', 'わたりどりが、うみのむこうへとんでいった。')],
    fuyu: [...umiCommon, kumo, iki, yuki(.4), fuyuboshi]
  }},
  mori: {name: 'もり', ev: {
    haru: [...moriCommon, komorebi, E(10, 'wakaba', 1, 3, 'わかばの緑が、まぶしい。', 'わかばのみどりが、まぶしかった。'), chou(18, .6), uguisu,
      shika(.4), tsuki.haru, fukurou(.5)],
    natsu: [...moriCommon, komorebi, semi, kotori(30, .6), shika(.4), tsuki.natsu, fukurou(.5), hotaru(.85),
      E(180, 'kabuto', .5, 6, '木のみきに、カブトムシがいる。', '木のみきに、カブトムシがいた。')],
    aki: [...moriCommon, komorebi, ochiba, E(30, 'kinoko', .8, 3, '木の根もとに、きのこがはえている。', '木のねもとに、きのこがはえていた。'),
      E(50, 'risu', .7, 5, 'りすが、どんぐりをかかえている。', 'りすが、どんぐりをかかえて、ほっぺをふくらませていた。'), shika(.6), tsuki.aki, mushi, fukurou(.6)],
    fuyu: [...moriCommon, iki, E(30, 'ashiato', .8, 4, '雪の上に、ちいさな足あとがつづいている。', 'ゆきのうえに、ちいさなあしあとがつづいていた。'), suzume,
      shika(.7), yuki(.6), tsuki.fuyu, fukurou(.6)]
  }}
};
// 動く自然と、いきもの（場所・季節ごとに足す）
const L2 = {
  kaze: E(55, 'kaze', .5, 2, '風が、さあっとふきぬけた。', 'かぜが、さあっとふきぬけていった。'),
  kumokage: E(25, 'kumokage', .5, 2, '雲のかげが、地面をすべっていく。', 'くものかげが、じめんをすうっとすべっていった。'),
  inazuma: E(135, 'inazuma', .35, 6, '遠くの入道雲が、ぴかっと光った。', 'とおくのにゅうどうぐもが、ぴかっとひかった。ゴロゴロって、きこえた。'),
  kiri: E(240, 'kiri', .5, 5, '夜の森に、きりがたちこめてきた。', 'よるのもりに、きりがふわりとたちこめた。'),
  kazahana: E(50, 'kazahana', .4, 4, '晴れているのに、雪がちらちら。風花だ。', 'はれているのに、ゆきがちらちらまっていた。かざはなだって。'),
  oonami: E(60, 'oonami', .5, 3, 'ときどき、大きな波が、ざぶんとよせる。', 'ときどき、おおきななみが、ざぶんとよせてきた。'),
  daisankaku: E(360, 'daisankaku', .5, 7, '夏の大三角が、きらきら。', 'なつのだいさんかくを、みつけた。'),
  sakana: E(60, 'sakana', .5, 4, '小川で、さかながぴちゃんとはねた。', 'おがわで、さかながぴちゃんとはねた。'),
  tsubame: E(35, 'tsubame', .5, 3, 'ツバメが、すいーっと低くとんでいく。', 'ツバメが、すいーっとひくくとんでいた。'),
  tonbi: E(50, 'tonbi', .45, 3, 'トンビが、空でわをかいている。ピーヒョロロ。', 'トンビが、ピーヒョロロって、そらでわをかいていた。'),
  koumori: E(150, 'koumori', .5, 4, 'コウモリが、ひらひらとびまわっている。', 'ゆうがた、コウモリがひらひらとびまわっていた。'),
  higurashi: E(110, 'higurashi', .6, 3, 'ヒグラシが、カナカナカナ……と鳴いている。', 'ヒグラシが、カナカナないていた。'),
  mukudori: E(115, 'mukudori', .5, 5, 'ムクドリの大群が、空でうねっている。', 'たくさんのムクドリが、そらでぐるぐるうねっていた。'),
  hakucho: E(100, 'hakucho', .5, 6, '白鳥が、ならんでとんでいく。', 'はくちょうが、ならんでとんでいった。'),
  kitsune: E(125, 'kitsune', .4, 6, 'キツネが、そっととおりすぎていく。', 'キツネが、とことこ、とおりすぎていった。'),
  inu: E(80, 'inu', .3, 4, 'とおくを、いぬがかけていった。', 'とおくを、いぬがげんきにかけていった。'),
  kawasemi: E(75, 'kawasemi', .35, 6, 'カワセミが、小川の上を、青くとんでいった。', 'カワセミが、あおくひかって、おがわのうえをとんでいった。'),
  kamo: E(70, 'kamo', .5, 5, 'カモの親子が、小川をながれていく。', 'カモのおやこが、おがわをすいすいながれていった。'),
  yadokari: E(70, 'yadokari', .4, 4, 'ヤドカリが、のそのそ歩いている。', 'ヤドカリが、かいをせおって、のそのそあるいていた。'),
  niwasuzume: E(50, 'niwasuzume', .5, 3, '庭で、すずめがぴょんぴょんはねている。', 'にわで、すずめがぴょんぴょんはねていた。'),
  mitsubachi: E(20, 'mitsubachi', .5, 2, 'ミツバチが、花のまわりでぶんぶん。', 'ミツバチが、はなのまわりでぶんぶんいっていた。'),
  ari: E(45, 'ari', .4, 3, 'アリが、一列になって歩いている。', 'アリが、いちれつになって、せっせとあるいていた。'),
  akubi: E(150, 'akubi', .6, 3, 'ねこが、大きなあくびをした。', 'ねこが、おおきなあくびをした。')
};
const ADD = { // 場所 → 季節 → 足すもの
  oka: {haru: 'kaze kumokage tsubame tonbi inu mitsubachi', natsu: 'kaze kumokage tsubame tonbi inu inazuma koumori higurashi ari daisankaku',
    aki: 'kaze kumokage tonbi inu mukudori', fuyu: 'kaze kumokage tonbi hakucho kitsune kazahana'},
  engawa: {haru: 'kaze tsubame niwasuzume mitsubachi', natsu: 'kaze tsubame niwasuzume koumori higurashi', aki: 'kaze niwasuzume', fuyu: 'kaze kazahana'},
  umibe: {haru: 'kaze kumokage tsubame tonbi inu oonami yadokari', natsu: 'kaze kumokage tsubame tonbi inu oonami yadokari inazuma higurashi daisankaku',
    aki: 'kaze kumokage tonbi inu oonami mukudori', fuyu: 'kaze kumokage tonbi oonami hakucho kazahana'},
  mori: {haru: 'kaze kumokage sakana kawasemi kiri', natsu: 'kaze kumokage sakana kawasemi koumori higurashi daisankaku',
    aki: 'kaze kumokage sakana kamo kitsune kiri', fuyu: 'kaze kumokage kamo kitsune'}
};
// もっと、いきもの
const L3 = {
  hibari: E(30, 'hibari', .5, 4, 'ひばりが、空高くのぼりながら鳴いている。', 'ひばりが、そらたかくでピーチクパーチクないていた。'),
  kiji: E(70, 'kiji', .3, 5, 'キジが、のっしのっしと歩いている。ケーン。', 'キジが、のっしのっしとあるいていた。ケーンってないた。'),
  batta: E(30, 'batta', .5, 3, 'バッタが、ぴょーんとはねた。', 'バッタが、ぴょーんぴょーんとはねていた。'),
  kamakiri: E(40, 'kamakiri', .4, 4, 'カマキリが、草の上でゆらゆらしている。', 'カマキリが、くさのうえで、ゆらゆらしていた。'),
  mogura: E(90, 'mogura', .25, 6, '土がもこもこ……もぐらが、顔をだした。', 'つちがもこもこして、もぐらがかおをだした。'),
  kingyo: E(15, 'kingyo', .6, 4, '金魚鉢の金魚が、すいすい。', 'きんぎょばちのきんぎょが、すいすいおよいでいた。'),
  mejiro: E(45, 'mejiro', .5, 4, 'メジロが、枝から枝へ。チー、チー。', 'メジロが、えだからえだへ、ちょこちょこうごいていた。'),
  hato: E(60, 'hato', .4, 3, 'ハトが、くびをふりふり歩いている。', 'ハトが、くびをふりふり、にわをあるいていた。'),
  kumonosu: E(30, 'kumonosu', .5, 3, 'のき下のくもの巣が、きらっと光った。', 'のきしたのくものすが、きらきらひかっていた。'),
  chidori: E(40, 'chidori', .5, 4, 'チドリが、波にあわせて、ちょこちょこ走る。', 'チドリが、なみにあわせて、ちょこちょこはしっていた。'),
  hitode: E(20, 'hitode', .5, 2, 'すなの上に、ヒトデがいる。', 'すなのうえに、ヒトデがいた。'),
  kujira: E(110, 'kujira', .15, 7, '沖で、くじらが潮をふいた。', 'おきで、くじらがしおをふいていた。'),
  azarashi: E(80, 'azarashi', .15, 7, '海から、アザラシがひょっこり顔をだした。', 'うみから、アザラシがひょっこりかおをだした。'),
  momonga: E(260, 'momonga', .4, 6, 'ももんがが、木から木へ、すうっととんだ。', 'ももんがが、木から木へ、すうっととんでいった。'),
  kakkou: E(45, 'kakkou', .5, 3, '遠くで、カッコウが鳴いている。', 'とおくで、カッコウが、カッコーってないていた。'),
  kaerugassho: E(170, 'kaerugassho', .6, 3, 'カエルの合唱が、はじまった。', 'よるになると、カエルががっしょうしていた。'),
  amagaeru: E(95, 'amagaeru', 0, 5, '雨あがりに、あまがえるが、ちょこんといる。', 'あめあがりに、あまがえるが、ちょこんとすわっていた。')
};
const ADD2 = {
  oka: {haru: 'hibari kiji mogura amagaeru', natsu: 'batta amagaeru', aki: 'batta kamakiri mogura amagaeru', fuyu: ''},
  engawa: {haru: 'mejiro hato', natsu: 'kingyo kumonosu', aki: 'kumonosu hato', fuyu: 'mejiro hato'},
  umibe: {haru: 'chidori hitode kujira', natsu: 'chidori hitode', aki: 'chidori azarashi', fuyu: 'chidori kujira azarashi'},
  mori: {haru: 'kakkou kaerugassho momonga amagaeru', natsu: 'kakkou kaerugassho amagaeru', aki: 'momonga amagaeru', fuyu: 'momonga'}
};
for (const p in ADD2) for (const s in ADD2[p]) if (ADD2[p][s]) PLACES[p].ev[s].push(...ADD2[p][s].split(' ').map(k => L3[k]));
// 夜のいきもの・親子・まだまだ
const L4 = {
  ga: E(185, 'ga', .5, 3, '障子のあかりに、ガがあつまってきた。', 'しょうじのあかりに、ガがパタパタあつまってきた。'),
  hakubishin: E(280, 'hakubishin', .3, 6, '生垣の上を、ハクビシンがそろそろ歩いていく。', 'いけがきのうえを、ハクビシンがそろそろあるいていった。'),
  inoshishi: E(140, 'inoshishi', .3, 7, 'イノシシの親子が、とおりすぎていく。うりぼうだ。', 'イノシシのおやこがとおった。うりぼうが、ちょこちょこついていった。'),
  tsubamenosu: E(25, 'tsubamenosu', .5, 6, 'のき下のツバメの巣で、ヒナが口をあけている。', 'のきしたのツバメのすで、ヒナがおおきなくちをあけていた。'),
  shirasagi: E(50, 'shirasagi', .4, 5, '小川に、白いサギが立っている。', 'おがわに、しろいサギが、じっとたっていた。'),
  kame: E(40, 'kame', .4, 4, '小川の石の上で、カメがひなたぼっこ。', 'おがわのいしのうえで、カメがひなたぼっこしていた。'),
  ageha: E(70, 'ageha', .35, 4, 'アゲハチョウが、ふわりととんできた。', 'おおきなアゲハチョウが、ふわりととんできた。'),
  umigame: E(280, 'umigame', .12, 8, '子ガメたちが、海にむかって歩いていく。', 'ウミガメのこどもたちが、うみにむかってよちよちあるいていった。'),
  tobiuo: E(55, 'tobiuo', .3, 5, '海の上を、トビウオがすーっととんだ。', 'うみのうえを、トビウオがすーっととんだ。'),
  ushi: E(20, 'ushi', .35, 3, 'とおくの丘で、うしがのんびり草を食べている。', 'とおくのおかで、うしがのんびりくさをたべていた。'),
  shimaenaga: E(40, 'shimaenaga', .45, 6, 'シマエナガが、枝にならんでいる。まんまるだ。', 'まんまるのシマエナガが、えだにならんでいた。'),
  tancho: E(90, 'tancho', .15, 8, 'タンチョウが、雪の上でおどっている。', 'タンチョウが、ゆきのうえで、はねをひろげておどっていた。'),
  saru: E(70, 'saru', .3, 5, 'サルが、木の上からじっとこっちを見ている。', 'サルが、木のうえから、じっとこっちをみていた。'),
  hototogisu: E(80, 'hototogisu', .4, 3, 'ホトトギスが、トッキョキョカキョクと鳴いた。', 'ホトトギスが、トッキョキョカキョクってないた。'),
  aobazuku: E(230, 'aobazuku', .4, 3, '夜の木の上で、アオバズクがホッホッと鳴く。', 'よる、アオバズクがホッホッとないていた。'),
  kirigirisu: E(60, 'kirigirisu', .4, 3, '草むらで、キリギリスがギーッチョン。', 'くさむらで、キリギリスがギーッチョンとないていた。')
};
const ADD3 = {
  oka: {haru: 'ushi', natsu: 'ushi ageha hototogisu kirigirisu', aki: 'ushi', fuyu: 'shimaenaga tancho'},
  engawa: {haru: 'tsubamenosu hakubishin', natsu: 'tsubamenosu ga hakubishin ageha aobazuku', aki: 'ga hakubishin', fuyu: ''},
  umibe: {haru: '', natsu: 'tobiuo umigame', aki: '', fuyu: ''},
  mori: {haru: 'shirasagi kame', natsu: 'shirasagi kame inoshishi ageha hototogisu aobazuku', aki: 'shirasagi inoshishi saru', fuyu: 'shimaenaga saru'}
};
for (const p in ADD3) for (const s in ADD3[p]) if (ADD3[p][s]) PLACES[p].ev[s].push(...ADD3[p][s].split(' ').map(k => L4[k]));
for (const p in ADD) for (const s in ADD[p]) PLACES[p].ev[s].push(...ADD[p][s].split(' ').map(k => L2[k]), L2.akubi);
for (const p of Object.values(PLACES)) for (const s in p.ev) p.ev[s].push(...RARE, ...(s === 'haru' || s === 'natsu' ? [shabon] : []), ...(s === 'fuyu' ? [] : [ame, niji]));
for (const p of Object.values(PLACES)) for (const s in p.ev) p.ev[s].sort((a, b) => a.t - b.t);
const ALL_EV = Object.values(PLACES).flatMap(p => Object.values(p.ev).flat());

const SEASONS = {
  haru: {name: 'はる', weather: ['はれ', 'はれ', 'はれ', 'くもりときどきはれ', 'あめのちはれ']},
  natsu: {name: 'なつ', weather: ['はれ', 'はれ', 'はれ', 'はれ', 'あめのちはれ']},
  aki: {name: 'あき', weather: ['はれ', 'はれ', 'はれ', 'くもりときどきはれ', 'あめのちはれ']},
  fuyu: {name: 'ふゆ', weather: ['はれ', 'はれ', 'ゆき']}
};
const RAIN_SKIP = ['kumo', 'kumokage', 'hibari', 'batta', 'ageha', 'kame', 'tobiuo', 'tonbi', 'mitsubachi', 'ari', 'inu', 'chou', 'tonbo', 'wata', 'shabon', 'hikoukigumo', 'fusen', 'komorebi', 'tentou']; // 雨の日には、おきないこと
const DAY_END = 430;
const ENDS = ['なんにもしなかったけど、いい日だった。', 'きょうは、それだけ。でも、それでいい。', 'またあした、ここにこよう。'];
const seasonOf = m => m >= 3 && m <= 5 ? 'haru' : m >= 6 && m <= 8 ? 'natsu' : m >= 9 && m <= 11 ? 'aki' : 'fuyu';
const REAL = seasonOf(new Date().getMonth() + 1);

// タイトル画面で見える、その場所と季節の気配
const TITLE_AMB = {
  oka: {haru: ['sakura'], natsu: ['nyudo'], aki: ['ochiba', 'kumo'], fuyu: ['yuki']},
  engawa: {haru: ['ume', 'ocha'], natsu: ['furin', 'ocha'], aki: ['hoshigaki', 'ochiba', 'ocha'], fuyu: ['tsurara', 'ocha', 'yuki']},
  umibe: {haru: ['nami'], natsu: ['nami', 'nyudo'], aki: ['nami', 'kumo'], fuyu: ['nami', 'yuki']},
  mori: {haru: ['komorebi', 'seseragi'], natsu: ['komorebi', 'seseragi'], aki: ['komorebi', 'ochiba', 'seseragi'], fuyu: ['yuki', 'seseragi']}
};

// ねこの毛色（その日に、だれがくるか）
const COATS = {
  chatora: {name: 'ちゃとらのねこ', fur: ['#d98b45', '#7a4a3a', '#241a22'], dark: ['#b06a30', '#1a1219']},
  mike: {name: 'みけねこ', fur: ['#f6efe4', '#a09aa8', '#44465e'], dark: ['#3a2e2a', '#141018'], patch: ['#d98b45', '#2a1c22'], patch2: ['#3a2e2a', '#141018']},
  kuro: {name: 'くろねこ', fur: ['#3a343e', '#241f2a', '#0e0c14'], dark: ['#1e1a22', '#08070c']},
  shiro: {name: 'しろねこ', fur: ['#faf7f0', '#b0aabc', '#54587a'], dark: ['#ddd2c4', '#3a3c56']},
  saba: {name: 'さばとらのねこ', fur: ['#a8a49c', '#6a6470', '#22202c'], dark: ['#4e4a44', '#121018'], stripe: ['#5a564e', '#14121a']}
};

// もりの色
const MORI = {
  floor: {haru: [['#86b55e', '#8e8c50', '#3e4c40', '#121c20'], ['#4f8040', '#5e6038', '#28342e', '#0a1216']],
    natsu: [['#62a048', '#6e7440', '#34463a', '#101a1e'], ['#3c7034', '#4e5432', '#222e2a', '#0a1214']],
    aki: [['#b88e4a', '#a87a44', '#4e4036', '#16161c'], ['#86603a', '#76563a', '#352c2a', '#0c0e14']]},
  crown: {haru: [['#9fd07a', '#a8a860', '#4a5a48', '#121e22'], ['#c6e69a', '#c0b878', '#5e6c58', '#1a262a']],
    natsu: [['#3f8a36', '#556a30', '#25372e', '#0b1519'], ['#5aa646', '#768a3c', '#33463a', '#121e22']],
    aki: [['#cc5a2c', '#b04a34', '#4a3034', '#16121a'], ['#e8a03a', '#d07a40', '#604238', '#1e1820'], ['#d2b440', '#b8903a', '#5a4a34', '#1c1a1c']]},
  conif: ['#5a8a7a', '#7a7486', '#363c56', '#10162c'], conif2: ['#3e6a58', '#5a5466', '#262c44', '#0a1022'],
  water: ['#a4d6ec', '#f0c49c', '#6a6890', '#1a2244'], water2: ['#5a9ec4', '#8a7ea4', '#3a406c', '#0c1432'],
  bark: ['#5e4636', '#4e3e3a', '#28222c', '#0c0a12']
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
