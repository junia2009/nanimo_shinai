"""ブラウザ上で字幕と絵日記の早出し・欠落・重複を検査する。
python -m pip install playwright && python -m playwright install chromium
python tests/event-timing.py
"""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

SCENARIOS = """() => {
  const check = (ok, msg) => { if (!ok) throw Error(msg); };
  const start = (id, placeId, seasonId) => {
    mode = 'title';
    place = placeId;
    $('season').value = seasonId;
    titleScene();
    mode = 'play';
    enterDay(true);
    day.plan = [id];
    day.lines = [];
    day.weather = 'はれ';
    day.w = 99;
    actionUntil = 0;
    clouds = [];
    quiet = ph = evOfT(id);
    check(quiet < DAY_END, 'unknown: ' + id);
    lastInput = now + 100;
    prevNow = now;
    return quiet;
  };
  const step = t => { quiet = t; frame((now + .05) * 1000); };
  const verify = (id, t) => {
    step(t);
    check(seen(id) && $('say').textContent === sayOf(day, evList().find(e => e.id === id)), 'missing: ' + id);
    step(t+.1);
    check(day.lines.filter(x => x === id).length === 1, 'repeat: ' + id);
  };
  const delayed = [
    ['fune','umibe','haru',28], ['densha','oka','haru',10],
    ['kikyu','oka','haru',9], ['kamihikouki','oka','haru',3],
    ['hikoukigumo','oka','haru',8], ['toudai','umibe','haru',3],
    ['niji','oka','haru',6], ['ginga','oka','natsu',20],
    ['momonga','mori','haru',7], ['iruka','umibe','natsu',1],
    ['kujira','umibe','haru',1.5], ['inoshishi','mori','aki',11],
    ['mogura','oka','haru',5], ['tsubamenosu','engawa','haru',2],
    ['yuyake','umibe','haru',69]
  ];
  for (const [id,p,s,dt] of delayed) {
    const t = start(id,p,s);
    step(t);
    check(!seen(id), 'early: '+id);
    verify(id,t+dt);
  }
  let t = start('hanabi','oka','natsu');
  Math.random = () => .6;
  step(t+3);
  check(!seen('hanabi'), 'no rocket');
  bursts.push({x: W*.22, y: H*.3, r: 40*S, t: .5, c:'#ffffff', n:30, boom:false});
  step(t+4);
  check(!seen('hanabi'), 'during launch');
  bursts[0].t = .99;
  verify('hanabi',t+5);
  t = start('nagare','oka','natsu');
  day.plan.push('ryuuseigun');
  step(300);
  check(!seen('nagare') && !seen('ryuuseigun'), 'empty sky');
  const meteor = event => shoot.push({event, x:W*.4, y:H*.2, t:0});
  meteor('ryuuseigun');
  step(301);
  check(!seen('nagare') && !seen('ryuuseigun'), 'single meteor');
  meteor('ryuuseigun');
  verify('ryuuseigun',302);
  check(!seen('nagare'), 'wrong meteor');
  meteor('nagare');
  verify('nagare',303);
  for (const [id,p,s] of [['shika','mori','natsu'],['risu','mori','aki'],['karasu','oka','aki']]) {
    t = start(id,p,s);
    step(t);
    check(!seen(id), 'before arrival: ' + id);
    if (id === 'shika') deer.st = 'here';
    if (id === 'risu') risu.t = 1;
    if (id === 'karasu') crows[0].x = W/4;
    verify(id,t+2);
  }
  t = start('hoshi','oka','haru');
  const render = draw;
  draw = dt => { const m = render(dt); g.fillStyle = '#234'; g.fillRect(0,0,W,H); return m; };
  step(t);
  check(!seen('hoshi'), 'covered star');
  draw = render;
  verify('hoshi',t+3);
  t = start('kitsutsuki','mori','haru');
  let drum = 0;
  sfx.drum = () => drum++;
  step(t);
  check(!drum && !seen('kitsutsuki'), 'early sound');
  verify('kitsutsuki',t+2);
  check(drum === 1, 'missing sound');
  t = start('greenflash','umibe','natsu');
  step(165);
  check(!seen('greenflash'), 'early flash');
  for (let q=165; q<175 && !seen('greenflash'); q+=.25) step(q);
  check(seen('greenflash'), 'missing flash');
  return 'OK';
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for w, h in [(390, 844), (960, 540)]:
        page = browser.new_page(viewport={'width': w, 'height': h}, locale='ja-JP')
        page.route('https://**', lambda route: route.abort())
        page.add_init_script("""let seed = 42;
            Math.random = () => (seed = (Math.imul(1664525,seed)+1013904223) >>> 0)/4294967296;
            window.requestAnimationFrame = () => 1;""")
        page.goto((Path(__file__).resolve().parents[1] / 'index.html').as_uri())
        print(w, h, page.evaluate(SCENARIOS))
        page.close()
    browser.close()
