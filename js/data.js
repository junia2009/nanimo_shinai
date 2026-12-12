// なにもしない ― データ：場所・季節・できごと・色

// できごと（t: 起きるまでの「なにもしない時間」秒 / p: その日に起きる確率 / w: 絵日記の絵に選ばれやすさ / hide: 日記には書かない）
const E = (t, id, p, w, say, line, o = {}) => ({t, id, p, w, say, line, ...o});

// どこでも、季節をこえて
const kumo = E(5, 'kumo', 1, 1, '雲が、ゆっくり流れていく。', '雲が、ゆっくり流れていた。', {hide: 1});
const urokoEv = E(5, 'kumo', 1, 2, 'うろこ雲が、空に広がっている。', 'うろこ雲が、空いっぱいに並んでいた。');
const yuyake = E(95, 'yuyake', 1, 4, '空が、だんだん色づいていく。', '空が、オレンジ色になった。');
const hoshi = E(160, 'hoshi', 1, 4, '一番星、見つけた。', '一番星を、見つけた。');
const yume = E(300, 'yume', 1, 4, 'なんだか、眠くなってきた……', 'なんだか眠くなって、うとうとした。');
const nagare = (t, p) => E(t, 'nagare', p, 5, 'あ、流れ星。', '流れ星が、ひとつ流れた。');
const karasu = p => E(125, 'karasu', p, 3, 'カラスが山へ帰っていく。', 'カラスが、山へ帰っていった。');
const neko = (p, say, line) => E(60, 'neko', p, 6, say, line);
const chou = (t, p) => E(t, 'chou', p, 2, 'ちょうちょが、ひらひら。', 'ちょうちょが、ひらひら飛んできた。');
const uguisu = E(30, 'kotori', .8, 3, 'うぐいすが鳴いた。ホーホケキョ。', 'うぐいすが、ホーホケキョって鳴いた。');
const suzume = E(30, 'kotori', .8, 3, 'すずめが、丸くふくらんでいる。', 'すずめが、まんまるにふくらんでいた。');
const kotori = (t, p) => E(t, 'kotori', p, 3, '小鳥が枝にとまって、歌っている。', '小鳥が、木の枝で歌っていた。');
const semi = E(12, 'semi', 1, 2, 'セミが鳴いている。', 'セミが、ミーンミーン鳴いていた。');
const nyudo = E(6, 'nyudo', 1, 2, '遠くに、大きな入道雲。', '遠くに、大きな入道雲があった。');
const hotaru = p => E(215, 'hotaru', p, 6, 'ホタルが、ふわりと光る。', 'ホタルが、ふわふわ光っていた。');
const hanabi = p => E(235, 'hanabi', p, 7, '遠くで、花火が上がった。', '遠くで、花火が上がった。ドーンって、音がした。');
const ginga = p => E(360, 'ginga', p, 7, '空いっぱいに、天の川。', '空いっぱいに、天の川が見えた。');
const ochiba = E(15, 'ochiba', 1, 3, '葉っぱが、くるくる落ちてくる。', '赤や黄色の葉っぱが、くるくる落ちてきた。');
const mushi = E(210, 'mushi', 1, 4, '虫の声が、聞こえてくる。', '虫が、リーンリーンと鳴いていた。');
const iki = E(20, 'iki', 1, 2, '吐く息が、白い。', '吐く息が、白かった。');
const yuki = p => E(175, 'yuki', p, 6, '雪が、降ってきた。', '雪が、しんしんと降ってきた。');
const fuyuboshi = E(360, 'fuyuboshi', .7, 7, '冬の星が、きらきら。オリオン座だ。', '冬の星が、いつもよりきらきらしていた。オリオン座を見つけた。');
const tanuki = p => E(270, 'tanuki', p, 6, 'あ、たぬきが、こっちを見ている。', 'たぬきが、丘の向こうから、そっとこっちを見ていた。');
const tsuki = {
  haru: E(190, 'tsuki', 1, 5, 'ぼんやりした月が、昇ってきた。', 'おぼろ月が、ぼんやり光っていた。'),
  natsu: E(190, 'tsuki', 1, 5, '月が昇ってきた。', 'まるいお月さまが、昇った。'),
  aki: E(190, 'tsuki', 1, 6, 'まんまるの月。お月見だ。', 'まんまるのお月さまで、お月見をした。'),
  fuyu: E(190, 'tsuki', 1, 5, '冷たい空に、月が昇った。', '冷たい空に、お月さまが光っていた。')
};

// えんがわで
const ocha = E(8, 'ocha', 1, 1, 'お茶の湯気が、ゆらゆら。', 'お茶の湯気が、ゆらゆらしていた。');
const akari = E(175, 'akari', 1, 4, '部屋の明かりが、障子を照らす。', '部屋の明かりが、障子をぽっと照らしていた。');
const nekoEngawa = neko(.65, '猫がやってきて、座布団で丸くなった。', '猫が来て、座布団の上で丸くなった。');

// うみべで
const nami = E(3, 'nami', 1, 1, '波の音が、寄せては返す。', '波が、寄せては返していた。');
const umineko = E(20, 'kamome', .85, 3, 'ウミネコが、杭にとまった。', 'ウミネコが、杭の上でミャーミャー鳴いていた。');
const kani = E(45, 'kani', .7, 4, 'カニが、横歩きしている。', 'カニが、横歩きで、近くまで来た。');
const nekoUmi = neko(.35, '猫がやってきて、砂の上で丸くなった。', '猫が来て、砂の上で丸くなった。');
const yuhi = E(95, 'yuyake', 1, 5, '夕日が、海に沈んでいく。', '夕日が、海に沈んでいった。');
const toudai = E(170, 'toudai', 1, 4, '灯台の明かりが、回りはじめた。', '灯台の明かりが、くるくる回っていた。');
const tsukiUmi = E(195, 'tsuki', 1, 6, '月の光が、海に道をつくっている。', '月の光が、海に道をつくっていた。');
const umiCommon = [nami, umineko, kani, nekoUmi, yuhi, hoshi, toudai, tsukiUmi, nagare(250, .6), yume];
const iruka = E(140, 'iruka', .35, 6, '沖で、イルカが跳ねた。', '沖で、イルカが跳ねていた。');

// もりで
const seseragi = E(3, 'seseragi', 1, 1, '小川が、さらさら流れている。', '小川が、さらさら流れていた。');
const komorebi = E(5, 'komorebi', 1, 2, '木もれ日が、揺れている。', '木もれ日が、きらきら揺れていた。');
const kitsutsuki = E(40, 'kitsutsuki', .6, 3, 'どこかで、キツツキが木を叩いている。', 'キツツキが、コンコンコンって木を叩いていた。');
const nekoMori = neko(.4, '猫がやってきて、切り株のそばで丸くなった。', '猫が来て、切り株のそばで丸くなった。');
const shika = p => E(110, 'shika', p, 6, '鹿が、小川の水を飲みに来た。', '鹿が、小川に水を飲みに来た。');
const yuyakeMori = E(95, 'yuyake', 1, 4, '木のあいだから、夕日が差しこむ。', '木のあいだから、夕日が差しこんだ。');
const hoshiMori = E(165, 'hoshi', 1, 4, '梢のすきまに、星がひとつ。', '梢のすきまに、星が光っていた。');
const fukurou = p => E(205, 'fukurou', p, 6, 'ふくろうが、ホウ、ホウと鳴いた。', 'ふくろうが、ホウホウと鳴いていた。');
const moriCommon = [seseragi, kitsutsuki, nekoMori, yuyakeMori, hoshiMori, yume];

// 雨の日（はれるまで）
const ame = E(2, 'ame', 0, 2, '雨が、しとしと降っている。', '雨が、しとしと降っていた。');
const niji = E(78, 'niji', 0, 7, '雨が上がって、虹が出た。', '雨がやんで、虹が出た。');
// たまにしか、おきないこと
const RARE = [E(70, 'hikoukigumo', .25, 4, '飛行機雲が、空に一本。', '飛行機雲が、空にまっすぐ伸びていった。'),
  E(85, 'fusen', .15, 6, '赤い風船が、空に昇っていく。', '赤い風船が、空へ昇っていった。'),
  E(140, 'kikyu', .12, 6, '遠くに、気球が浮かんでいる。', '遠くに、気球が浮かんでいた。')];
const shabon = E(40, 'shabon', .2, 5, 'しゃぼん玉が、どこからか、飛んできた。', 'どこからか、しゃぼん玉が飛んできた。');
const tentou = E(25, 'tentou', .5, 3, 'てんとう虫が、草の先まで登っていく。', 'てんとう虫が、草の先っぽまで登っていた。');

const PLACES = {
  oka: {name: '丘', ev: {
    haru: [kumo, tentou, E(10, 'sakura', 1, 3, '桜の花びらが、ひらひら。', '桜の花びらが、ひらひら散っていた。'), chou(18, .8), uguisu,
      E(45, 'wata', .6, 2, '綿毛が、風に乗ってきた。', 'たんぽぽの綿毛が、飛んでいった。'),
      neko(.65, '猫がやってきて、隣で丸くなった。', '猫が来て、隣で丸くなって寝た。'), yuyake, karasu(.5), hoshi, tsuki.haru, nagare(245, .5), tanuki(.4), yume,
      E(360, 'yozakura', .6, 7, '月明かりに、桜が白く光っている。', '夜の桜が、白く光って、きれいだった。')],
    natsu: [nyudo, semi, tentou, chou(18, .7), kotori(30, .6),
      neko(.65, '猫がやってきて、木陰で伸びている。', '猫が来て、木陰でながーくなって寝た。'), yuyake, hoshi, tsuki.natsu, hotaru(.7), hanabi(.6), nagare(265, .5), yume, ginga(.6)],
    aki: [urokoEv, ochiba, E(35, 'tonbo', .75, 3, '赤とんぼが、すいすい。', '赤とんぼが、すいすい飛んでいた。'), kotori(50, .6),
      neko(.65, '猫がやってきて、落ち葉の上で丸くなった。', '猫が来て、落ち葉の上で丸くなって寝た。'), yuyake, karasu(.85), hoshi, tsuki.aki,
      E(200, 'usagi', .6, 6, 'うさぎが、ぴょんぴょん跳ねてきた。', 'うさぎが、ぴょんぴょん跳ねてきた。'), mushi, nagare(245, .6), tanuki(.5), yume, ginga(.4), fukurou(.4)],
    fuyu: [kumo, iki, suzume, neko(.65, '猫がやってきて、ぴったりくっついてきた。', '猫が来て、ぴったりくっついて寝た。あったかかった。'),
      E(80, 'usagi', .6, 6, '真っ白なうさぎが、雪の上を跳ねている。', '真っ白なうさぎが、雪の上を跳ねていた。'), yuyake, karasu(.6), hoshi, yuki(.5), tsuki.fuyu, nagare(245, .6), tanuki(.4), yume, fuyuboshi, fukurou(.4)]
  }},
  engawa: {name: '縁側', ev: {
    haru: [kumo, ocha, E(10, 'ume', 1, 3, '梅の花が、ほころんでいる。', '梅の花が咲いていた。いい匂いがした。'), chou(18, .7), uguisu, nekoEngawa,
      yuyake, hoshi, akari, tsuki.haru, nagare(250, .4), yume],
    natsu: [kumo, ocha, E(10, 'furin', 1, 3, '風鈴が、ちりんと鳴った。', '風鈴が、ちりんちりんと鳴っていた。'), semi,
      E(40, 'kaeru', .7, 4, 'カエルが、踏み石に乗っている。', 'カエルが、踏み石の上で、ケロケロ鳴いた。'), nekoEngawa,
      E(70, 'katatsumuri', .6, 4, 'かたつむりが、柱を登りはじめた。', 'かたつむりが、柱をゆっくり登っていた。'),
      yuyake, hoshi, akari, tsuki.natsu, hotaru(.6), nagare(250, .4), yume,
      E(200, 'yamori', .6, 4, '障子に、やもりの影が映った。', '障子に、やもりの影が映っていた。')],
    aki: [kumo, ocha, E(12, 'hoshigaki', 1, 3, '軒下で、干し柿が揺れている。', '軒下で、干し柿が揺れていた。'), ochiba,
      E(35, 'kotori', .7, 3, '小鳥が、柿をつつきに来た。', '小鳥が、柿をつつきに来た。'), nekoEngawa, yuyake, karasu(.7), hoshi, akari,
      E(190, 'tsuki', 1, 6, 'まんまるの月。お団子を供えて、お月見。', 'お団子を供えて、お月見をした。'), mushi, nagare(250, .4), yume],
    fuyu: [kumo, ocha, E(12, 'tsurara', 1, 3, '軒下に、つららが下がっている。', '軒下に、つららが下がっていた。'), iki, suzume, nekoEngawa,
      yuyake, karasu(.5), hoshi, akari, yuki(.5), tsuki.fuyu, nagare(250, .4), yume]
  }},
  umibe: {name: '海辺', ev: {
    haru: [...umiCommon, kumo, E(30, 'kai', .8, 2, '桜色の貝がらが、落ちている。', '砂の上に、桜色の貝がらがあった。')],
    natsu: [...umiCommon, nyudo, hanabi(.6), iruka,
      E(225, 'yakouchu', .6, 7, '波が、青く光っている……夜光虫だ。', '波が、青く光っていた。夜光虫だって。')],
    aki: [...umiCommon, urokoEv, iruka, E(130, 'wataridori', .8, 4, '渡り鳥が、海を越えていく。', '渡り鳥が、海の向こうへ飛んでいった。')],
    fuyu: [...umiCommon, kumo, iki, yuki(.4), fuyuboshi]
  }},
  mori: {name: '森', ev: {
    haru: [...moriCommon, komorebi, E(10, 'wakaba', 1, 3, '若葉の緑が、まぶしい。', '若葉の緑が、まぶしかった。'), chou(18, .6), uguisu,
      shika(.4), tsuki.haru, fukurou(.5)],
    natsu: [...moriCommon, komorebi, semi, kotori(30, .6), shika(.4), tsuki.natsu, fukurou(.5), hotaru(.85),
      E(180, 'kabuto', .5, 6, '木の幹に、カブトムシがいる。', '木の幹に、カブトムシがいた。')],
    aki: [...moriCommon, komorebi, ochiba, E(30, 'kinoko', .8, 3, '木の根もとに、きのこが生えている。', '木の根もとに、きのこが生えていた。'),
      E(50, 'risu', .7, 5, 'りすが、どんぐりを抱えている。', 'りすが、どんぐりを抱えて、ほっぺをふくらませていた。'), shika(.6), tsuki.aki, mushi, fukurou(.6)],
    fuyu: [...moriCommon, iki, E(30, 'ashiato', .8, 4, '雪の上に、小さな足あとが続いている。', '雪の上に、小さな足あとが続いていた。'), suzume,
      shika(.7), yuki(.6), tsuki.fuyu, fukurou(.6)]
  }}
};
// 動く自然と、いきもの（場所・季節ごとに足す）
const L2 = {
  kaze: E(55, 'kaze', .5, 2, '風が、さあっと吹きぬけた。', '風が、さあっと吹きぬけていった。'),
  kumokage: E(25, 'kumokage', .5, 2, '雲の影が、地面をすべっていく。', '雲の影が、地面をすうっとすべっていった。'),
  inazuma: E(135, 'inazuma', .35, 6, '遠くの入道雲が、ぴかっと光った。', '遠くの入道雲が、ぴかっと光った。ゴロゴロって、聞こえた。'),
  kiri: E(240, 'kiri', .5, 5, '夜の森に、霧が立ちこめてきた。', '夜の森に、霧がふわりと立ちこめた。'),
  kazahana: E(50, 'kazahana', .4, 4, '晴れているのに、雪がちらちら。風花だ。', '晴れているのに、雪がちらちら舞っていた。風花だって。'),
  oonami: E(60, 'oonami', .5, 3, 'ときどき、大きな波が、ざぶんと寄せる。', 'ときどき、大きな波が、ざぶんと寄せてきた。'),
  daisankaku: E(360, 'daisankaku', .5, 7, '夏の大三角が、きらきら。', '夏の大三角を、見つけた。'),
  sakana: E(60, 'sakana', .5, 4, '小川で、魚がぴちゃんと跳ねた。', '小川で、魚がぴちゃんと跳ねた。'),
  tsubame: E(35, 'tsubame', .5, 3, 'ツバメが、すいーっと低く飛んでいく。', 'ツバメが、すいーっと低く飛んでいた。'),
  tonbi: E(50, 'tonbi', .45, 3, 'トンビが、空で輪をかいている。ピーヒョロロ。', 'トンビが、ピーヒョロロって、空で輪をかいていた。'),
  koumori: E(150, 'koumori', .5, 4, 'コウモリが、ひらひら飛びまわっている。', '夕方、コウモリがひらひら飛びまわっていた。'),
  higurashi: E(110, 'higurashi', .6, 3, 'ヒグラシが、カナカナカナ……と鳴いている。', 'ヒグラシが、カナカナ鳴いていた。'),
  mukudori: E(115, 'mukudori', .5, 5, 'ムクドリの大群が、空でうねっている。', 'たくさんのムクドリが、空でぐるぐるうねっていた。'),
  hakucho: E(100, 'hakucho', .5, 6, '白鳥が、並んで飛んでいく。', '白鳥が、並んで飛んでいった。'),
  kitsune: E(125, 'kitsune', .4, 6, 'キツネが、そっと通りすぎていく。', 'キツネが、とことこ、通りすぎていった。'),
  inu: E(80, 'inu', .3, 4, '遠くを、犬が駆けていった。', '遠くを、犬が元気に駆けていった。'),
  kawasemi: E(75, 'kawasemi', .35, 6, 'カワセミが、小川の上を、青く飛んでいった。', 'カワセミが、青く光って、小川の上を飛んでいった。'),
  kamo: E(70, 'kamo', .5, 5, 'カモの親子が、小川を流れていく。', 'カモの親子が、小川をすいすい流れていった。'),
  yadokari: E(70, 'yadokari', .4, 4, 'ヤドカリが、のそのそ歩いている。', 'ヤドカリが、貝を背負って、のそのそ歩いていた。'),
  niwasuzume: E(50, 'niwasuzume', .5, 3, '庭で、すずめがぴょんぴょん跳ねている。', '庭で、すずめがぴょんぴょん跳ねていた。'),
  mitsubachi: E(20, 'mitsubachi', .5, 2, 'ミツバチが、花のまわりでぶんぶん。', 'ミツバチが、花のまわりでぶんぶんいっていた。'),
  ari: E(45, 'ari', .4, 3, 'アリが、一列になって歩いている。', 'アリが、一列になって、せっせと歩いていた。'),
  akubi: E(150, 'akubi', .6, 3, '猫が、大きなあくびをした。', '猫が、大きなあくびをした。')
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
  hibari: E(30, 'hibari', .5, 4, 'ひばりが、空高く昇りながら鳴いている。', 'ひばりが、空高くでピーチクパーチク鳴いていた。'),
  kiji: E(70, 'kiji', .3, 5, 'キジが、のっしのっしと歩いている。ケーン。', 'キジが、のっしのっしと歩いていた。ケーンって鳴いた。'),
  batta: E(30, 'batta', .5, 3, 'バッタが、ぴょーんと跳ねた。', 'バッタが、ぴょーんぴょーんと跳ねていた。'),
  kamakiri: E(40, 'kamakiri', .4, 4, 'カマキリが、草の上でゆらゆらしている。', 'カマキリが、草の上で、ゆらゆらしていた。'),
  mogura: E(90, 'mogura', .25, 6, '土がもこもこ……もぐらが、顔を出した。', '土がもこもこして、もぐらが顔を出した。'),
  kingyo: E(15, 'kingyo', .6, 4, '金魚鉢の金魚が、すいすい。', '金魚鉢の金魚が、すいすい泳いでいた。'),
  mejiro: E(45, 'mejiro', .5, 4, 'メジロが、枝から枝へ。チー、チー。', 'メジロが、枝から枝へ、ちょこちょこ動いていた。'),
  hato: E(60, 'hato', .4, 3, 'ハトが、首をふりふり歩いている。', 'ハトが、首をふりふり、庭を歩いていた。'),
  kumonosu: E(30, 'kumonosu', .5, 3, '軒下のくもの巣が、きらっと光った。', '軒下のくもの巣が、きらきら光っていた。'),
  chidori: E(40, 'chidori', .5, 4, 'チドリが、波に合わせて、ちょこちょこ走る。', 'チドリが、波に合わせて、ちょこちょこ走っていた。'),
  hitode: E(20, 'hitode', .5, 2, '砂の上に、ヒトデがいる。', '砂の上に、ヒトデがいた。'),
  kujira: E(110, 'kujira', .15, 7, '沖で、くじらが潮を吹いた。', '沖で、くじらが潮を吹いていた。'),
  azarashi: E(80, 'azarashi', .15, 7, '海から、アザラシがひょっこり顔を出した。', '海から、アザラシがひょっこり顔を出した。'),
  momonga: E(260, 'momonga', .4, 6, 'ももんがが、木から木へ、すうっと飛んだ。', 'ももんがが、木から木へ、すうっと飛んでいった。'),
  kakkou: E(45, 'kakkou', .5, 3, '遠くで、カッコウが鳴いている。', '遠くで、カッコウが、カッコーって鳴いていた。'),
  kaerugassho: E(170, 'kaerugassho', .6, 3, 'カエルの合唱が、始まった。', '夜になると、カエルが合唱していた。'),
  amagaeru: E(95, 'amagaeru', 0, 5, '雨上がりに、雨蛙が、ちょこんといる。', '雨上がりに、雨蛙が、ちょこんと座っていた。')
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
  ga: E(185, 'ga', .5, 3, '障子の明かりに、ガが集まってきた。', '障子の明かりに、ガがパタパタ集まってきた。'),
  hakubishin: E(280, 'hakubishin', .3, 6, '生垣の上を、ハクビシンがそろそろ歩いていく。', '生垣の上を、ハクビシンがそろそろ歩いていった。'),
  inoshishi: E(140, 'inoshishi', .3, 7, 'イノシシの親子が、通りすぎていく。うりぼうだ。', 'イノシシの親子が通った。うりぼうが、ちょこちょこついていった。'),
  tsubamenosu: E(25, 'tsubamenosu', .5, 6, '軒下のツバメの巣で、ヒナが口を開けている。', '軒下のツバメの巣で、ヒナが大きな口を開けていた。'),
  shirasagi: E(50, 'shirasagi', .4, 5, '小川に、白いサギが立っている。', '小川に、白いサギが、じっと立っていた。'),
  kame: E(40, 'kame', .4, 4, '小川の石の上で、カメがひなたぼっこ。', '小川の石の上で、カメがひなたぼっこしていた。'),
  ageha: E(70, 'ageha', .35, 4, 'アゲハチョウが、ふわりと飛んできた。', '大きなアゲハチョウが、ふわりと飛んできた。'),
  umigame: E(280, 'umigame', .12, 8, '子ガメたちが、海に向かって歩いていく。', 'ウミガメの子どもたちが、海に向かってよちよち歩いていった。'),
  tobiuo: E(55, 'tobiuo', .3, 5, '海の上を、トビウオがすーっと飛んだ。', '海の上を、トビウオがすーっと飛んだ。'),
  ushi: E(20, 'ushi', .35, 3, '遠くの丘で、牛がのんびり草を食べている。', '遠くの丘で、牛がのんびり草を食べていた。'),
  shimaenaga: E(40, 'shimaenaga', .45, 6, 'シマエナガが、枝に並んでいる。まんまるだ。', 'まんまるのシマエナガが、枝に並んでいた。'),
  tancho: E(90, 'tancho', .15, 8, 'タンチョウが、雪の上で踊っている。', 'タンチョウが、雪の上で、羽を広げて踊っていた。'),
  saru: E(70, 'saru', .3, 5, 'サルが、木の上からじっとこっちを見ている。', 'サルが、木の上から、じっとこっちを見ていた。'),
  hototogisu: E(80, 'hototogisu', .4, 3, 'ホトトギスが、トッキョキョカキョクと鳴いた。', 'ホトトギスが、トッキョキョカキョクって鳴いた。'),
  aobazuku: E(230, 'aobazuku', .4, 3, '夜の木の上で、アオバズクがホッホッと鳴く。', '夜、アオバズクがホッホッと鳴いていた。'),
  kirigirisu: E(60, 'kirigirisu', .4, 3, '草むらで、キリギリスがギーッチョン。', '草むらで、キリギリスがギーッチョンと鳴いていた。')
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

// ---- ことばのバリエーション：同じできごとも、日によってすこしちがう言いかた ----
// [言いかた（いまの画面）, 絵日記の一文] を、もとの文にくわえる
const VOBJ = [
  [yuyake, ['空が、オレンジ色に染まってきた。', '夕方の光が、やわらかい。'], ['空が、だんだんオレンジ色に染まっていった。', '夕方の光が、やわらかかった。']],
  [hoshi, ['星が、ひとつ光った。', 'あ、星が出てる。'], ['星が、ひとつ、ぽつんと光った。', '気がついたら、星が出ていた。']],
  [yume, ['まぶたが、重くなってきた……', 'ふわあ。あくびが出た。'], ['まぶたが、だんだん重くなった。', 'ふわあって、あくびが出て、眠くなった。']],
  [ocha, ['お茶から、ほわほわ湯気。', 'お茶が、まだあったかい。'], ['お茶から、ほわほわ湯気が出ていた。', 'お茶が、ずっとあったかかった。']],
  [akari, ['障子が、ぽうっと明るくなった。', '部屋に、明かりがともった。'], ['障子が、ぽうっと明るくなった。', '部屋に、明かりがついた。']],
  [nami, ['ざざーん……ざざーん……', '波が、来ては、戻っていく。'], ['ざざーん、ざざーんって、波の音がしていた。', '波が、来ては、戻っていった。']],
  [umineko, ['ウミネコが、くいの上でひと休み。', 'ミャーオ。ウミネコが鳴いた。'], ['ウミネコが、杭の上でひと休みしていた。', 'ウミネコが、ミャーオって鳴いた。']],
  [kani, ['小さなカニが、遊びに来た。', 'カニが、ちょこちょこ歩いている。'], ['小さなカニが、遊びに来た。', 'カニが、ちょこちょこ歩いていた。']],
  [yuhi, ['海に、夕日が溶けていく。', '夕日の道が、海に伸びている。'], ['海に、夕日が溶けていくみたいだった。', '夕日の道が、海に伸びていた。']],
  [toudai, ['灯台が、光りはじめた。', 'くるり、くるり。灯台の光。'], ['灯台が、光りはじめた。', '灯台の光が、くるり、くるりと回っていた。']],
  [tsukiUmi, ['海の上に、月の光が揺れている。', '月が、海を照らしている。'], ['海の上で、月の光が揺れていた。', '月が、海を照らしていた。']],
  [seseragi, ['さらさら、さらさら。小川の音。', '小川の水が、きらきらしている。'], ['さらさら、小川の音がしていた。', '小川の水が、きらきらしていた。']],
  [komorebi, ['葉っぱのすきまから、光が落ちてくる。', '地面に、光の水玉もよう。'], ['葉っぱのすきまから、光が落ちてきた。', '地面に、光の水玉もようができていた。']],
  [kitsutsuki, ['コンコンコン。誰かが木を叩いている。', 'キツツキの音が、森に響く。'], ['コンコンコンって、誰かが木を叩いていた。キツツキだった。', 'キツツキの音が、森に響いていた。']],
  [yuyakeMori, ['森が、夕日の色になった。', '木の影が、長く伸びていく。'], ['森が、夕日の色になった。', '木の影が、ながーく伸びていた。']],
  [hoshiMori, ['葉っぱのあいだに、星がのぞいている。', '森の上に、星が出た。'], ['葉っぱのあいだから、星がのぞいていた。', '森の上に、星が出ていた。']],
  [tsuki.haru, ['月が、かすんで見える。', 'やわらかい月が、昇ってきた。'], ['月が、かすんで見えた。', 'やわらかい月が、昇ってきた。']],
  [tsuki.natsu, ['夏の月が、明るい。', '月が、昇ってきた。涼しい。'], ['夏の月が、明るかった。', '月が昇って、少し涼しくなった。']],
  [tsuki.aki, ['月が、まんまる。うさぎがいるみたい。', 'お月さまが、こっちを見ている。'], ['月がまんまるで、うさぎがいるみたいだった。', 'お月さまが、こっちを見ていた。']],
  [tsuki.fuyu, ['冬の月が、しんと光っている。', '月のまわりが、きらきら。'], ['冬の月が、しんと光っていた。', '月のまわりが、きらきらしていた。']]
];
const VID = { // どの場所でもつかえる言いかた
  neko: [['猫が、どこからかやってきた。', '猫が来て、すぐに眠ってしまった。'], ['猫が、どこからかやってきて、すぐ眠った。', '猫が来て、隣でくうくう眠った。']],
  nagare: [['すーっと、星が流れた。', 'いま、星が流れた。'], ['すーっと、星が流れた。', '星がひとつ、すーっと流れた。']],
  karasu: [['カラスが、カアと鳴いて帰っていく。', 'カラスも、おうちに帰るみたい。'], ['カラスが、カアって鳴いて、帰っていった。', 'カラスも、おうちに帰っていった。']],
  chou: [['ちょうちょが、ふわふわ。', 'ちょうちょが、遊びに来た。'], ['ちょうちょが、ふわふわ飛んでいた。', 'ちょうちょが、遊びに来た。']],
  semi: [['ミーンミーン。夏の音。', 'セミが、一生懸命鳴いている。'], ['ミーンミーンって、夏の音がしていた。', 'セミが、一生懸命鳴いていた。']],
  nyudo: [['もくもくの入道雲。', '空に、大きな雲の山。'], ['もくもくの入道雲が、出ていた。', '空に、雲の山ができていた。']],
  hotaru: [['ホタルが、ひとつ、ふたつ。', '小さな光が、ふわふわしている。'], ['ホタルが、ひとつ、ふたつ、光っていた。', '小さな光が、ふわふわしていた。ホタルだった。']],
  hanabi: [['ドーン。遠くで花火。', '空に、小さな花が開いた。'], ['ドーンって、遠くで花火が上がった。', '空に、小さな花が開いた。花火だった。']],
  ochiba: [['葉っぱが、ひらひら。', '葉っぱが、一枚、また一枚。'], ['葉っぱが、ひらひら落ちてきた。', '葉っぱが、一枚、また一枚と落ちてきた。']],
  mushi: [['リーン、リーン。虫の音。', '草むらで、虫が歌っている。'], ['リーン、リーンと、虫の声がしていた。', '草むらで、虫が歌っていた。']],
  iki: [['はあっ。息が白い。', '冷たい空気。'], ['はあってしたら、息が白かった。', '空気が、冷たかった。']],
  yuki: [['ちらちら、雪。', '雪が、静かに降ってきた。'], ['雪が、ちらちら降ってきた。', '雪が、静かに降ってきた。']],
  kaze: [['ふわっと、風。', '風が、草をなでていった。'], ['ふわっと、風が吹いた。', '風が、草をなでていった。']],
  kumokage: [['あ、雲の影。', '地面が、少しだけ暗くなった。'], ['雲の影が、通りすぎていった。', '地面が、少しだけ暗くなって、また明るくなった。']],
  tsubame: [['ツバメが、すいっ。', 'ツバメが、低く飛んでいる。'], ['ツバメが、すいっと飛んでいった。', 'ツバメが、ひくーく飛んでいた。']],
  tonbi: [['ピーヒョロロ。', '空の高いところで、トンビが回っている。'], ['ピーヒョロロって、トンビが鳴いていた。', '空の高いところで、トンビが回っていた。']],
  higurashi: [['カナカナカナ……', 'ヒグラシの声が、涼しい。'], ['カナカナカナって声がしていた。', 'ヒグラシの声が、涼しかった。']],
  akubi: [['猫が、ふわあっとあくび。', '猫が、口を大きく開けた。'], ['猫が、ふわあっとあくびをした。', '猫が、大きな口であくびをした。']],
  ame: [['しとしと、雨の音。', '雨の匂いがする。'], ['しとしと、雨の音がしていた。', '雨の匂いがした。']],
  niji: [['虹が、かかっている。', '雨のあとの、虹。'], ['虹が、空にかかっていた。', '雨のあとに、虹が出た。']]
};
for (const [e, sa, li] of VOBJ) { e.says = [e.say, ...sa]; e.lines = [e.line, ...li]; }
for (const e of ALL_EV) if (VID[e.id] && !e.says) { e.says = [e.say, ...VID[e.id][0]]; e.lines = [e.line, ...VID[e.id][1]]; }

// 天気の見せかた（中のなまえは、かなのまま）
const WX_NAME = {'はれ': '晴れ', 'くもりときどきはれ': '曇りときどき晴れ', 'あめのちはれ': '雨のち晴れ', 'ゆき': '雪', 'くもり': '曇り', 'かぜ': '風', 'きりのちはれ': '霧のち晴れ'};
const SEASONS = {
  haru: {name: '春', weather: ['はれ', 'はれ', 'はれ', 'くもりときどきはれ', 'あめのちはれ']},
  natsu: {name: '夏', weather: ['はれ', 'はれ', 'はれ', 'はれ', 'あめのちはれ']},
  aki: {name: '秋', weather: ['はれ', 'はれ', 'はれ', 'くもりときどきはれ', 'あめのちはれ']},
  fuyu: {name: '冬', weather: ['はれ', 'はれ', 'ゆき']}
};
const RAIN_SKIP = ['kumo', 'kumokage', 'hibari', 'batta', 'ageha', 'kame', 'tobiuo', 'tonbi', 'mitsubachi', 'ari', 'inu', 'chou', 'tonbo', 'wata', 'shabon', 'hikoukigumo', 'fusen', 'komorebi', 'tentou']; // 雨の日には、おきないこと
const DAY_END = 430;
const ENDS = ['何もしなかったけど、いい日だった。', '今日は、それだけ。でも、それでいい。', 'また明日、ここに来よう。'];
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
  chatora: {name: '茶トラの猫', fur: ['#d98b45', '#7a4a3a', '#241a22'], dark: ['#b06a30', '#1a1219']},
  mike: {name: '三毛猫', fur: ['#f6efe4', '#a09aa8', '#44465e'], dark: ['#3a2e2a', '#141018'], patch: ['#d98b45', '#2a1c22'], patch2: ['#3a2e2a', '#141018']},
  kuro: {name: '黒猫', fur: ['#3a343e', '#241f2a', '#0e0c14'], dark: ['#1e1a22', '#08070c']},
  shiro: {name: '白猫', fur: ['#faf7f0', '#b0aabc', '#54587a'], dark: ['#ddd2c4', '#3a3c56']},
  saba: {name: 'サバトラの猫', fur: ['#a8a49c', '#6a6470', '#22202c'], dark: ['#4e4a44', '#121018'], stripe: ['#5a564e', '#14121a']}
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
