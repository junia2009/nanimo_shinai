// なにもしない ― ねこのおみやげ
// ねこがきた日は、帰りぎわに、なにかひとつ置いていく。集めなくていい。ただ、のこるだけ。

const GIFTS = {
  hanabira: 'さくらの花びら', clover: 'よつばのクローバー', nukegara: 'セミのぬけがら', donguri: 'どんぐり', momiji: 'あかいもみじ',
  matsubokkuri: 'まつぼっくり', biidama: 'ビー玉', mikan: 'みかん', sakuragai: 'さくら貝', makigai: 'まき貝', seaglass: 'シーグラス',
  hane: 'とりのはね', tsubaki: 'つばきの花', kaki: 'ちいさなかき', nagaregi: 'ながれぎ'
};
const GIFT_BY = {
  oka: {haru: ['hanabira', 'hanabira', 'clover'], natsu: ['nukegara', 'nukegara', 'clover'], aki: ['donguri', 'momiji'], fuyu: ['matsubokkuri']},
  engawa: {haru: ['tsubaki'], natsu: ['biidama', 'nukegara'], aki: ['kaki', 'momiji'], fuyu: ['mikan']},
  umibe: {haru: ['sakuragai'], natsu: ['makigai', 'seaglass'], aki: ['seaglass', 'makigai'], fuyu: ['nagaregi', 'seaglass']},
  mori: {haru: ['hane', 'hane', 'clover'], natsu: ['hane', 'nukegara'], aki: ['donguri', 'matsubokkuri', 'momiji'], fuyu: ['matsubokkuri']}
};
const pickGift = (pl, se) => pick(GIFT_BY[pl][se]);
// 絵日記の言葉に（かなで）
const GIFT_KANA = {hanabira: 'さくらのはなびら', sakuragai: 'さくらがい', makigai: 'まきがい', tsubaki: 'つばきのはな', biidama: 'ビーだま'};
const giftLine = d => `${COATS[d.coat] ? COATS[d.coat].name : 'ねこ'}が、かえりぎわに、${GIFT_KANA[d.gift] || GIFTS[d.gift]}をおいていった。`;

// おみやげの絵（c: 描く先、x,y: まんなか、s: 大きさ）
function drawGift(c, key, x, y, s) {
  const C = (col) => { c.fillStyle = col; }, E2 = (ex, ey, rx, ry, col, r = 0) => { C(col); c.beginPath(); c.ellipse(x + ex * s, y + ey * s, rx * s, ry * s, r, 0, Math.PI * 2); c.fill(); };
  const St = (col, w) => { c.strokeStyle = col; c.lineWidth = w * s; c.lineCap = 'round'; };
  c.save();
  switch (key) {
    case 'hanabira': E2(0, 0, 5, 3.4, '#f6c0cc', -.4); E2(-1, -.5, 3, 1.8, '#fde4ea', -.4); break;
    case 'clover': St('#4f8a3c', 1); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2 * s, y + 4 * s, x + 1 * s, y + 8 * s); c.stroke();
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; E2(Math.cos(a) * 3, Math.sin(a) * 3 - 1, 3, 2.4, '#5fae48', a); } break;
    case 'nukegara': E2(0, 0, 3.4, 5.6, '#b08048'); E2(0, -5, 3, 2.4, '#9a6a3a'); St('#8a5a2a', .7);
      for (const d of [-1, 1]) for (const k of [-1, 1, 3]) { c.beginPath(); c.moveTo(x + d * 3 * s, y + k * s); c.lineTo(x + d * 5.5 * s, y + (k + 1.5) * s); c.stroke(); } break;
    case 'donguri': E2(0, 1.5, 3.6, 4.6, '#b8743a'); E2(0, -2.6, 4, 2.2, '#7a5430'); St('#6a4628', 1); c.beginPath(); c.moveTo(x, y - 4.6 * s); c.lineTo(x + .6 * s, y - 6.4 * s); c.stroke();
      E2(-1.2, 1, .9, 2, 'rgba(255,230,190,.5)'); break;
    case 'momiji': C('#d8442e'); c.beginPath(); for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 2.2 : 6) * s; c.lineTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r); }
      c.closePath(); c.fill(); St('#a8321e', .8); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 5 * s); c.stroke(); break;
    case 'matsubokkuri': E2(0, 0, 4, 5.4, '#8a5a32'); St('#5a3a1e', .8);
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x - 4 * s, y + i * 2 * s); c.quadraticCurveTo(x, y + (i * 2 + 1.4) * s, x + 4 * s, y + i * 2 * s); c.stroke(); } break;
    case 'biidama': E2(0, 0, 4.4, 4.4, 'rgba(150,210,235,.85)'); St('#3aa070', 1.1); c.beginPath(); c.arc(x, y, 2.2 * s, .3, 2.6); c.stroke();
      St('#e05a4a', 1.1); c.beginPath(); c.arc(x, y, 2.2 * s, 3.4, 5.6); c.stroke(); E2(-1.6, -1.8, 1.1, .8, 'rgba(255,255,255,.9)'); break;
    case 'mikan': E2(0, 0, 5, 4.4, '#f09a2a'); E2(-1.6, -1.6, 1.4, 1, 'rgba(255,230,170,.7)'); E2(.6, -4.2, 1.8, .9, '#4f8a3c', .3); break;
    case 'sakuragai': E2(0, 0, 5, 3.6, '#f4b8c4'); St('rgba(220,130,150,.6)', .5); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x, y + 3 * s); c.lineTo(x + i * 1.8 * s, y - 2.6 * s); c.stroke(); } break;
    case 'makigai': E2(0, 1, 4, 3.4, '#ead2b0', -.3); C('#e2c49a'); c.beginPath(); c.moveTo(x + 2 * s, y - 1 * s); c.lineTo(x + 6 * s, y - 5 * s); c.lineTo(x - 1 * s, y - 1 * s); c.fill();
      St('#b08a6a', .6); c.beginPath(); for (let a = 0; a < 9; a += .3) c.lineTo(x - .5 * s + Math.cos(a) * a * .35 * s, y + 1 * s + Math.sin(a) * a * .3 * s); c.stroke(); break;
    case 'seaglass': C('rgba(130,210,190,.9)'); c.beginPath(); c.moveTo(x - 4 * s, y - 2 * s); c.lineTo(x + 1 * s, y - 4 * s); c.lineTo(x + 5 * s, y); c.lineTo(x + 1 * s, y + 4 * s); c.lineTo(x - 4 * s, y + 2 * s); c.closePath(); c.fill();
      E2(-1, -1.4, 1.4, .7, 'rgba(255,255,255,.7)', -.3); break;
    case 'hane': St('#e8e4dc', 1); c.beginPath(); c.moveTo(x - 5 * s, y + 4 * s); c.lineTo(x + 5 * s, y - 4 * s); c.stroke();
      E2(1, -1, 5, 2, '#d8d0c0', -.68); E2(1.6, -1.6, 3.4, 1.2, '#8a8a9a', -.68); break;
    case 'tsubaki': for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; E2(Math.cos(a) * 2.6, Math.sin(a) * 2.6, 3, 2.4, '#d0303a', a); } E2(0, 0, 1.8, 1.8, '#f2d040'); break;
    case 'kaki': E2(0, .5, 4.6, 4, '#ec7a26'); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .3; E2(Math.cos(a) * 2, -3.4 + Math.sin(a) * .7, 2.2, .9, '#4f6a2c', a); }
      E2(0, -3.6, .8, .8, '#3a4a22'); break;
    case 'nagaregi': St('#b8a48a', 2.6); c.beginPath(); c.moveTo(x - 6 * s, y + 2 * s); c.quadraticCurveTo(x, y - 1 * s, x + 6 * s, y - 2 * s); c.stroke();
      St('#a8947a', 1.2); c.beginPath(); c.moveTo(x - 1 * s, y); c.lineTo(x + 2 * s, y + 3 * s); c.stroke(); break;
  }
  c.restore();
}
