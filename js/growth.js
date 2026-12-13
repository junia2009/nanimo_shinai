// 端末の暦で何日経ったか。日付の境目は現地時間、差分は夏時間の影響を受けない。
function calendarDay(date) {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year,month-1,day)/86400000;
}
const familyKey = d => dPlace(d)+'/'+d.coat;
function rememberKitten(d) {
  if (!d.lines.includes('koneko') || !COATS[d.coat]) return;
  const families = book.families ||= {};
  const first = calendarDay(d.date);
  if (Number.isFinite(first)) families[familyKey(d)] ??= first;
}
function grow(d) {
  const today = calendarDay(d.date);
  const beds = book.beds ||= {};
  const key = d.place+'/'+d.season;
  const bed = beds[key] ??= {start:today, last:0};
  d.garden = Math.max(bed.last,today-bed.start);
  if (bed.last < 1 && d.garden >= 1) d.plan.push('firstBloom');
  bed.last = d.garden;

  if (!d.plan.includes('neko')) return;
  const first = book.families?.[familyKey(d)];
  if (!d.plan.includes('koneko') && Math.random() < (first == null ? .13 : .57)) d.plan.push('koneko');
  if (d.plan.includes('koneko')) d.kittenDays = first == null ? 0 : clamp(today-first,0,30);
}

// つぼみから、一輪ずつ。咲き終えた茎の隣には次のつぼみが育つ。
function bloom(age,i) {
  const elapsed = age - [1,3,6,9,12][i];
  if (elapsed < 0) return 0;
  const t = elapsed % 15;
  return t < 10 ? (.72+.28*ss(0,3,t))*(1-ss(7,10,t)) : 0;
}
const petals = {
  haru:['#fff1ee','#ef92a7','#f6c65a',5],
  natsu:['#ffe673','#ec9436','#835035',10],
  aki:['#ffb7b3','#c05174','#ffcf58',8],
  fuyu:['#faf8e6','#d0dce6','#efad40',6]
};
function drawGarden(night) {
  if (day?.garden == null) return;
  const age = day.garden, pot = place === 'engawa', forest = place === 'mori';
  const x = L.px + (pot ? -79 : forest ? 60 : -87)*S;
  const y = L.ground(x)+(pot ? -16 : forest ? 56 : 27)*S;
  const [light,shade,heart,count] = petals[season];
  const tint = col => mix(col,'#18162e',night*.86+ss(90,155,ph)*.12);
  const leaf = tint(season==='fuyu' ? '#497768' : '#567838'), stem = tint('#415d36');
  g.save();
  g.translate(x,y); g.scale(S,S);
  ell(1,pot?16:1,pot?16:25,3,'#281c2736');
  if (pot) {
    g.fillStyle=tint('#af6244'); g.beginPath();
    g.moveTo(-11,0);g.lineTo(11,0);g.lineTo(8,16);g.lineTo(-8,16);g.fill();
    ell(0,0,12,3,tint('#da8657')); ell(0,0,10,2,tint('#4d362a'));
  }
  // 丘では咲いた花の色が、日を追って木の根元にも少しずつ残る。
  if (place === 'oka' && age > 3) {
    for (let j=0;j<Math.min(14,age-3);j++) {
      const offset = (L.tx-x)/S + (hh(j+117)-.5)*85;
      const row = (hill(x+offset*S)-y)/S + 18 + hh(j+53)*28;
      ell(offset,row,3.2,1.25,tint(j%2 ? light : shade),hh(12+j)*1.7-.85);
    }
  }
  const wind = breeze.at(x,.18);
  for(let i=0;i<5;i++) {
    const spread = [0,-12,14,-21,23][i]*(pot ? .68 : 1), root = spread*(pot ? .29 : .64);
    const open = bloom(age,i), h = [32,24,27,17,15][i]+open*4;
    const tip = spread + wind*h*.13 - (pot ? 3 : 0), top = -h;
    g.strokeStyle=stem; g.lineWidth=1.25; g.beginPath();
    g.moveTo(root,0);g.quadraticCurveTo(root-1,-h*.65,tip,top);g.stroke();
    for(const side of [-1,1]) ell(root+side*4+.18*(tip-root),-h*(.33+side*.09),6,2.1,leaf,-side*.65);
    ell(tip,top+1,3,4.4,leaf);
    if (!open) { ell(tip,top-1.4,2.45,3.5,tint(shade),.12*wind); continue; }
    if (inView(x+tip*S,4) && open>.6) shown('firstBloom');
    g.save();g.translate(tip,top);g.rotate(wind*.13+i*.56);
    for(let j=0;j<count;j++) {
      g.rotate(2*Math.PI/count);
      ell(0,-4.2*open,(count===5?3.6:2.3)*open,4.5*open,tint(j%3 ? light : shade));
    }
    circ(0,0,2.5*open,tint(heart));g.restore();
  }
  g.restore();
}

function drawKitten() {
  const leaving = cat.st === 'stretch' || cat.st === 'leave';
  if (!amb('koneko') || (cat.st !== 'sleep' && !(leaving && seen('koneko')))) return;
  const age = day.kittenDays || 0, size = 1+.48*Math.sqrt(age/30);
  // 旧版・再開した絵日記では、すでに出会った子を歩き直させない。
  const k = seen('koneko') || day.kittenDays == null ? 1 : ss(0,4,since('koneko'));
  const x = lerp(W+36*S,cat.x+(45+2*(size-1))*S,k), y = L.ground(x);
  if (x>W+35*S) return;
  const C = COATS[day.coat] || COATS.chatora, fur = r3(C.fur);
  const walk = leaving ? ss(1.6,2.6,cat.t) : 1-ss(.86,1,k);
  const step = Math.sin(now*11)*2*walk;
  const lift = walk*4, breath = Math.sin(now*2.2)*.4;
  g.save();g.translate(x,y);g.scale(leaving && walk>.5 ? -size*S : size*S,size*S);
  ell(0,0,12,2.1,'#36212838');
  g.strokeStyle=fur;g.lineWidth=2.5;g.lineCap='round';
  if (walk>0) for (const side of [-1,1]) line(side*5,-7,side*(5+step),-1);
  g.beginPath();g.moveTo(7,-6-lift);
  g.quadraticCurveTo(16,-5-lift,12,-3-14*walk+Math.sin(now*2));g.stroke();
  const bodyY=-6-lift, height=6.4+breath-walk;
  ell(0,bodyY,10,height,fur);catMarks(C,0,bodyY,10,height);
  g.translate(-8,-8-lift*1.5);
  circ(0,0,5.4,fur);
  g.fillStyle=fur;g.beginPath();g.moveTo(-4,-2);g.lineTo(-3,-8);g.lineTo(0,-4);
  g.lineTo(3,-8);g.lineTo(4,-2);g.fill();
  const eye = C===COATS.kuro ? '#baa78c' : '#33252a';
  if (walk>.2) circ(-2,0,.95,eye);
  else {g.strokeStyle=eye;g.lineWidth=.9;g.beginPath();g.arc(-2,0,1.3,.2,Math.PI-.2);g.stroke();}
  g.restore();
  if (!leaving && k===1 && inView(x,6)) shown('koneko');
}
