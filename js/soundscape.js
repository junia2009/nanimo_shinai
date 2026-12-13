// 胸のふくらみと、息を吸う音・吐く音の位相を共有する。
const breathPhase = t => t*1.64 + .19*Math.sin(t*.67) + .12*Math.sin(t*.31);

function makeSoundscape(c, master) {
  // 定位に対応しない環境では、同じ音を中央で鳴らす。
  function lane() {
    const gain = c.createGain();
    gain.gain.value = 0;
    const pan = c.createStereoPanner?.();
    if (pan) gain.connect(pan).connect(master);
    else gain.connect(master);
    return {gain, pan};
  }
  const voice = lane(), roof = lane(), sleep = lane();
  const distance = c.createBiquadFilter();
  distance.type = 'lowpass';
  distance.connect(voice.gain);

  // 短い雨粒と寝息は同じ雑音素材を違う帯域・位置から読む。
  const noise = c.createBuffer(1, c.sampleRate*4, c.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i=0; i<samples.length; i++) samples[i] = Math.random()*2-1;
  function band(freq, q) {
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    return filter;
  }
  const air = c.createBufferSource(), nose = band(780,1.25);
  air.buffer = noise; air.loop = true;
  air.connect(nose).connect(sleep.gain);
  air.start();

  function drop(t) {
    const src = c.createBufferSource(), env = c.createGain();
    src.buffer = noise;
    const body = band(rnd(490,1050),3.1), edge = band(rnd(1900,3650),2);
    const stop = t+rnd(.075,.15);
    const peak = rnd(.026,.064);
    env.gain.setValueAtTime(0,t);
    env.gain.linearRampToValueAtTime(peak,t+.003);
    env.gain.exponentialRampToValueAtTime(.00001,stop);
    src.connect(body).connect(env);
    src.connect(edge).connect(env);
    const pan = c.createStereoPanner?.();
    if (pan) {
      pan.pan.value = rnd(-.38,.82);
      env.connect(pan).connect(roof.gain);
    } else env.connect(roof.gain);
    src.start(t,rnd(0,3),stop-t);
  }

  let nextDrop = 0, hush = 0, lastWind = 0, previousDay;
  function tick(sound, passing, rain) {
    const t = c.currentTime;
    const live = sound.on && !document.hidden && (mode === 'play' || mode === 'memory');
    const close = mode === 'memory' ? ss(0,1,nearProgress) : 0;
    if (previousDay !== day) {
      nextDrop = t; lastWind = hush = 0; previousDay = day;
    }

    const flying = bird.st === 'come', perched = bird.st === 'perch';
    const near = flying ? ss(0,1,bird.t) : 1;
    const x = bird.x ?? L.perch[0];
    voice.pan?.pan.setTargetAtTime(clamp((2*x/W-1)*.8,-.85,.85),t,.06);
    distance.frequency.setTargetAtTime(lerp(1650,7200,near),t,.09);
    voice.gain.gain.setTargetAtTime(live && (flying || perched) ? (.23+.64*near)*(1-.25*close) : 0,t,.08);
    // 飛来中に二度。着地したら通常の季節の声に引き継ぐ。
    if (flying && bird.t >= (bird.calls ? .69 : .16) && bird.calls < 2) {
      bird.calls++;
      if (live && ph < 160) sound.chirp();
    }

    const underRoof = live && place === 'engawa' ? rain : 0;
    roof.gain.gain.setTargetAtTime(underRoof,t,.12);
    if (underRoof > .03 && nextDrop <= t) {
      drop(t);
      nextDrop = t+rnd(.065,.23)/Math.sqrt(underRoof);
    }

    const asleep = live && dog.mode === 'home' ? ss(306,311,ph) : 0;
    const cycle = Math.cos(breathPhase(now));
    const level = Math.pow(Math.abs(cycle),1.8)*(cycle > 0 ? .62 : 1);
    nose.frequency.setTargetAtTime(cycle > 0 ? 1090 : 590,t,.17);
    sleep.pan?.pan.setTargetAtTime(dog.x < L.px ? -.24 : .29,t,.16);
    sleep.gain.gain.setTargetAtTime(asleep*level*(.047+.045*close),t,.08);

    // 一陣の風が抜けた時だけ、しばらく風の底音を下げる。
    if (live && passing>.78) lastWind = now;
    if (live && lastWind && passing<.24 && now-lastWind<5) {
      hush = now; lastWind = 0;
    }
    return live && hush ? 1-.62*ss(0,.6,now-hush)*(1-ss(1.5,4,now-hush)) : 1;
  }
  return {tick, birdInput:distance};
}
