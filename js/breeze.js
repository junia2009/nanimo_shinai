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
