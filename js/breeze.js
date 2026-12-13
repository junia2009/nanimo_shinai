// 風は左から右へ。過去の風を少しずつ遅らせて、草・枝・水面で共有する。
const breeze = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const history = new Float32Array(64);
  let tick = 0, residual = 0, strength = 0;
  function reset() {
    history.fill(0);
    capturedAt = -Infinity;
    tick = residual = strength = 0;
  }
  function update(dt) {
    residual += Math.min(.1, dt);
    while (residual >= .05) {
      residual -= .05;
      strength += (gust - strength) * .22;
      tick = (tick + 1) % history.length;
      history[tick] = strength;
    }
  }
  function at(x, lag = 0) {
    if (reduced.matches) return 0;
    const delay = clamp(x / W, 0, 1) * 1.85 + lag;
    const offset = clamp((delay - residual) * 20 + 1, 0, history.length - 2);
    const index = (tick + history.length - Math.floor(offset)) % history.length;
    const pulse = lerp(history[index], history[(index + 63) % 64], offset % 1);
    const t = now - delay;
    return pulse + .34 * Math.sin(t * 1.37) + .16 * Math.sin(2.73 * t + .9) + .09 * Math.sin(4.1 * t);
  }
  // 近くの草ほど大きくし、根元を残して穂先だけを傾ける。
  function blades(night) {
    if (season === 'fuyu') return;
    g.save();
    const count = Math.min(420, Math.ceil(W / 3));
    for (let pass = 0; pass < 2; pass++) {
      g.beginPath();
      for (let i = pass; i < count; i += 2) {
        const x = hh(i + 419) * W, depth = hh(i + 273) ** .7;
        const y = lerp(hill(x) + 34*S, H + 8*S, depth);
        const h = S * (4 + 19 * depth) * (.4 + hh(i + 901)) * P.gh;
        const angle = at(x, depth*.35) * .48 + (hh(i + 75) - .5) * .7;
        for (let j = -1; j <= 1; j++) {
          const a = angle + j*.33, length = h * (j ? .72 : 1);
          const dx = Math.sin(a)*length, dy = Math.cos(a)*length;
          g.moveTo(x, y);
          g.quadraticCurveTo(x + dx*.19, y - dy*.62, x + dx, y - dy);
          g.lineTo(x + (1 + depth)*S, y);
        }
      }
      g.globalAlpha = (pass ? .23 : .18) * (1 - night*.89);
      g.fillStyle = pass ? '#fff4b6' : '#183f36';
      g.fill();
    }
    g.restore();
  }

  // 空と向こう岸だけを縮小して一度写す。水面の帯ごとに波の位相と奥行きをずらす。
  const mirror = document.createElement('canvas');
  const ctx = mirror.getContext('2d');
  let capturedAt = -Infinity, lastPhase = 0, lastEdge = 0;
  function reflect(stream, night) {
    const edge = stream ? L.back : L.hz;
    const height = stream ? H - edge : H*.155;
    const sample = stream ? Math.min(edge, 350*S) : edge;
    const width = Math.min(960, Math.ceil(W)), rows = Math.min(360, Math.ceil(sample));
    // 雲や木立の更新は毎秒12回まで。さざ波は毎フレーム動かす。
    const resized = mirror.width !== width || mirror.height !== rows || lastEdge !== edge;
    if (resized || now - capturedAt >= 1/12 || Math.abs(ph-lastPhase) > .5) {
      if (resized) {
        mirror.width = width;
        mirror.height = rows;
      }
      ctx.setTransform(1, 0, 0, -1, 0, rows);
      ctx.drawImage(cv, 0, (edge - sample)*DPR, cv.width, sample*DPR, 0, 0, width, rows);
      capturedAt = now;
      lastPhase = ph;
      lastEdge = edge;
    }
    const rain = rainNow(), time = reduced.matches ? 0 : now;
    const chop = .7 + .72*Math.abs(at(W*.48)) + rain*.65;
    const bands = clamp(Math.ceil(height/2), 30, 90);
    g.save();
    for (let i = 0; i < bands; i++) {
      const t = i / bands, y = edge + t*height;
      const wave = Math.sin(59*t - time*2.1) + .54*Math.sin(129*t + time*2.7)
        + .4*Math.sin(221*t - time*1.6);
      const dx = wave * (1 + t*6)*chop*S;
      const v = stream ? t : .44*t + .56*t*t;
      const sy = clamp(rows*v + wave*t*chop*rows*.034, 0, rows-1);
      const sh = Math.min(rows-sy, rows/bands*(stream ? 1 : .44+1.12*t));
      const b = stream ? brook(clamp((y-edge-2*S)/(height+20*S),0,1)) : null;
      const pad = 16*S + W/bands;
      const from = stream ? Math.max(0,b.x-b.w-pad) : 0;
      const to = stream ? Math.min(W,b.x+b.w+pad) : W;
      const shift = stream ? clamp(dx, -from, W-to) : dx;
      // 水平線の近くでは岬と灯台の位置を合わせ、手前ほど広く揺らす。
      const margin = stream ? 0 : Math.min(W*.12,(1+t*6)*chop*S*2);
      g.globalAlpha = (stream ? .55-.21*t : .54-.28*t) * (1-rain*.38) * (1-night*.19);
      g.drawImage(mirror, (from+margin+shift)*width/W, sy, (to-from-2*margin)*width/W, sh,
        from, y, to-from, height/bands + .28);
    }
    g.restore();
  }
  return {at, update, reset, blades, reflect};
})();

// 雨の余韻。濡れ具合は一日の時刻から求め、再開や絵日記でも同じ広さにする。
const afterRain = (() => {
  const sky = document.createElement('canvas'), ctx = sky.getContext('2d');
  sky.width = 320; sky.height = 120;
  let captured = -Infinity, phase = 0, source = null;
  function wetness() {
    if (!day || mode === 'title') return 0;
    const rain = has('ame') ? (.28 + .72*ss(0,28,quiet)) * (1-ss(8,112,since('niji'))) : 0;
    const shower = has('kitsuneame') ? .46*ss(0,17,since('kitsuneame'))*(1-ss(42,89,since('kitsuneame'))) : 0;
    return Math.max(rain, shower);
  }
  function capture(wet) {
    if (!wet || (mode === 'memory' && nearProgress > 0)) return;
    if (day === source && now-captured < .125 && Math.abs(ph-phase) < 1) return;
    source = day; captured = now; phase = ph;
    ctx.setTransform(1,0,0,-1,0,sky.height);
    ctx.drawImage(cv,0,0,cv.width,cv.height*.56,0,0,sky.width,sky.height);
  }
  function pool(x,y,r,h,k,seed,rain,night) {
    if (k < .025) return;
    const wind = breeze.at(x,.09), time = stillCamera.matches ? 0 : now;
    const w = r*Math.sqrt(k), depth = h*(.3+.7*k);
    g.save(); g.translate(x,y);
    // くぼみの縁、濡れた土、空を映す浅い水の順に重ねる。
    g.beginPath();
    for (let j=0;j<=64;j++) {
      const a = j*Math.PI/32;
      const f = 1 + .09*Math.sin(5*a+seed) + .08*Math.cos(3*a) + .045*Math.sin(11*a+seed);
      g.lineTo(w*Math.cos(a)*f,depth*Math.sin(a)*f);
    }
    g.closePath();
    g.globalAlpha = ss(0,.32,k);
    g.lineWidth = 4*S; g.strokeStyle = '#2e34402b'; g.stroke();
    g.fillStyle = '#21364969'; g.fill();
    g.clip();
    const fade = mode === 'memory' ? ss(0,.35,nearProgress) : 0;
    if (fade < 1) {
      const left = clamp(x/W*320-74,4,168);
      g.globalAlpha *= (.56-.21*rain)*(1-fade);
      for (let i=0;i<12;i++) {
        const offset = (1.5+Math.abs(wind)*2+rain*3)*Math.sin(time*2+i*3+seed);
        g.drawImage(sky,left+8+offset,i*10,132,10,-1.25*w,depth*(i/5-1.2),2.5*w,.2*depth+.5);
      }
    }
    g.globalAlpha = ss(0,.32,k)*(.26+.24*fade);
    const sheen = g.createLinearGradient(0,-depth,0,depth);
    sheen.addColorStop(0,ramp([[0,'#f3fcff'],[140,'#ffd296'],[230,'#4c5382']],ph));
    sheen.addColorStop(1,ramp([[0,'#5385a9'],[140,'#915e67'],[230,'#1c2333']],ph));
    g.fillStyle = sheen; g.fillRect(-1.3*w,-1.3*depth,2.6*w,2.6*depth);
    const sun = (1-rain)*(1-night);
    for (let j=0;j<13;j++) {
      const u = hh(seed+j*7), v = hh(seed+j*3+19);
      const flicker = .5+.5*Math.sin(time*2.4+wind*4+u*31);
      g.globalAlpha = ss(.02,.45,k)*(.13 + .68*sun*flicker**4);
      ell((u-.5)*w*2+wind*3*S,(v-.5)*depth*2,(.025+.13*flicker)*w,.7*S,'#fff7d8');
    }
    for (let j=0;j<4 && rain>0;j++) {
      const t = time*1.22+hh(j+seed), a = t%1, m = Math.floor(t)+seed+j*21;
      g.globalAlpha = rain*k*(1-a)*.8;
      g.lineWidth = S; g.strokeStyle = '#edfbff'; g.beginPath();
      g.ellipse((hh(m)-.5)*w*1.6,(hh(m+9)-.5)*depth*1.4,a*w*.35,a*depth*.6,0,0,Math.PI*2); g.stroke();
    }
    g.restore();
  }
  function ground(wet,night) {
    if (wet <= .005) return;
    const yard = place === 'engawa', woods = place === 'mori', sea = place === 'umibe';
    const end = yard ? L.x0 - 13*S : W;
    const rain = Math.max(rainNow(),kitsuneAme());
    const edge = x => yard ? L.gy+36*S : sea ? L.shore(x)+32*S : L.ground(x)+2*S;
    g.save(); g.beginPath(); g.moveTo(0,H);
    for (let i=0;i<=48;i++) { const x=end*i/48; g.lineTo(x,edge(x)); }
    g.lineTo(end,H); g.closePath(); g.clip();
    const wash = g.createLinearGradient(0,H*.69,0,H);
    wash.addColorStop(0,'#142a4100'); wash.addColorStop(.52,'#10244144'); wash.addColorStop(1,'#131f375c');
    g.globalAlpha=wet; g.fillStyle=wash; g.fillRect(0,0,end,H);
    g.globalAlpha=1;
    const x = end * (yard ? .44 : woods ? .61 : sea ? .39 : .34);
    const w = Math.min(end * (yard ? .26 : woods ? .12 : sea ? .21 : .16), (sea ? 178 : 127)*S);
    const y = lerp(edge(x),H,yard ? .55 : woods ? .48 : .55);
    const depth = Math.min((H-y)*.22, (yard ? 12 : sea ? 10 : 17)*S);
    pool(x,y,w,depth,wet,yard ? 4 : woods ? 35 : sea ? 11 : 17,rain,night);
    const side = woods || sea ? -1 : 1;
    pool(x+side*w*.92,y+depth*1.8,w*.29,5*S,wet*1.24-.24,74,rain,night);
    if (!yard) pool(W*.83,H*(woods ? .95 : .917),w*.52,sea ? 6*S : 10*S,wet*1.42-.42,28,rain,night);
    g.restore();
  }
  return {wetness,capture,ground};
})();
