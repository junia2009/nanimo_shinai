// 絵日記の一枚に戻る。空と季節はそのまま、波や生き物の時間だけを進める。
const memoryMoving = new Set([
  'oonami','shabon','kamo','kawasemi','sakana','iruka','kujira','azarashi','tobiuo',
  'batta','kiji','mogura','hato','momonga','tsubamenosu','umigame','inoshishi','hakubishin',
  'mukudori','hakucho','densha','fune','kamihikouki','kikyu','fusen','inu','shippo','mimi',
  'kezukuroi','negoto','meaatta','kushami','kumokage','koneko','hikoukigumo','yadokari'
]);
let memoryTime = 0, memoryChirp = 0, leaveMemory = null, memoryTimer;

// 元の絵を拡大せず、人物の周りを同じキャンバスに描き直す。
let nearView = false, nearProgress = 0, nearStart = 0;
const stillCamera = matchMedia('(prefers-reduced-motion: reduce)');
function setNear(on) {
  nearView = on;
  nearStart = memoryTime;
  $('memoryNear').textContent = on ? '全景に戻る' : 'そばで見る';
  $('memoryNear').setAttribute('aria-pressed', String(on));
}
$('memoryNear').addEventListener('click', () => {
  setNear(!nearView);
  showMemoryBar();
});
function memoryCamera(dt) {
  nearProgress = stillCamera.matches ? Number(nearView) : clamp(nearProgress + (nearView ? dt : -dt)/1.9, 0, 1);
  const k = ss(0, 1, nearProgress);
  if (!k) return;
  const right = place === 'engawa' && inuHome() > L.px;
  const z = Math.min(W / ((right ? 340 : 240)*S), H / (235*S));
  const x = L.px + (right ? 57 : 5)*S, y = L.py - 43*S;
  g.translate(k*clamp(W*.5-z*x, W*(1-z), 0), k*clamp(H*.56-z*y, H*(1-z), 0));
  g.scale(lerp(1,z,k), lerp(1,z,k));
}

function memoryButton(index) {
  return `<button class="revisit" data-page="${index}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20Q6 12 15 8M7 14C2 4 15 6 20 2C20 13 15 19 7 14Z"/></svg>
    <span>この景色に戻る</span></button>`;
}

function showMemoryBar() {
  if (mode !== 'memory') return;
  $('memoryBar').classList.add('visible');
  clearTimeout(memoryTimer);
  memoryTimer = setTimeout(() => $('memoryBar').classList.remove('visible'), 4200);
}

function memorySound(on) {
  sfx.init(on);
  if (on && sfx.ctx?.state === 'suspended') sfx.ctx.resume().catch(() => {});
  $('memorySound').textContent = on ? '音あり' : '音なし';
  $('memorySound').setAttribute('aria-pressed', String(on));
}

function revisit(index, button) {
  const entry = diaryDays[index];
  if (!entry || mode !== 'diary') return;
  // 本編で途中だった動物の動きや、一度きりの音も、戻った時に引き継ぐ。
  const keyboard = button.matches(':focus-visible');
  const original = {day, place, season, quiet, ph, clouds, done:wd.done, openDone, playStart};
  const actors = [cat, bird, dog, bfly, crab, frog, rabbit, tanu, deer, risu, fox, kit];
  const states = actors.map(actor => ({...actor}));
  const scroll = $('diary').querySelector('.book').scrollTop;
  const wasOn = !!sfx.ctx && sfx.on;
  leaveMemory = () => {
    clearTimeout(memoryTimer);
    $('memoryBar').hidden = true;
    $('say').hidden = false;
    mode = 'diary';
    ({day, place, quiet, ph, clouds, openDone, playStart} = original);
    setSeason(original.season);
    resetScene();
    wd.done = original.done;
    actors.forEach((actor, i) => Object.assign(actor, states[i]));
    sfx.set(wasOn);
    $('diary').hidden = false;
    pageIdx = index;
    turn(0, true);
    $('diary').querySelector('.book').scrollTop = scroll;
    button.focus({preventScroll:true});
    leaveMemory = null;
  };

  // 旧版は撮影時刻がないので、その日に最後に保存された時刻を使う。
  const at = entry.sceneAt ?? entry.quiet ?? 0;
  const lines = entry.lines.slice(0, entry.sceneLines ?? entry.lines.length);
  place = dPlace(entry);
  setSeason(dSeason(entry));
  day = {...entry, place, season, done:true, lines, plan:[...(entry.plan || lines)],
    gift: at >= 318 ? entry.gift : null};
  $('say').hidden = true;
  mode = 'memory';
  memoryTime = nearProgress = 0;
  setNear(false);
  memoryChirp = now + 3;
  quiet = ph = clamp(at, 0, DAY_END);
  openDone = true;
  playStart = now - 12;
  makeClouds(day.weather === 'はれ' ? 5 : 9);
  resetScene();
  if (seen('neko')) cat.st = day.gift ? 'gone' : 'sleep';
  if (seen('kotori') || seen('kamome')) bird.st = 'perch';
  if (seen('risu')) risu.st = 'sit';
  if (seen('akari')) akariGlow = 1;
  if (seen('hotaru')) flyGlow = 1;
  $('diary').hidden = true;
  $('memoryBar').hidden = false;
  memorySound($('snd').checked);
  showMemoryBar();
  if (keyboard) $('memoryExit').focus();
}

$('pages').addEventListener('click', e => {
  const button = e.target.closest('.revisit');
  if (button) revisit(Number(button.dataset.page), button);
});
$('memoryExit').addEventListener('click', () => leaveMemory?.());
$('memorySound').addEventListener('click', () => {
  memorySound(!sfx.on);
  showMemoryBar();
});
addEventListener('pointerdown', showMemoryBar);
addEventListener('mousemove', showMemoryBar);
addEventListener('keydown', e => {
  if (mode !== 'memory') return;
  if (e.key === 'Escape') leaveMemory();
  else showMemoryBar();
});
