"""Chromium の Web Audio で追加音だけを描き出し、定位・距離・無音区間を検証。"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

SCENARIOS = """async () => {
  const check = (ok, msg) => { if (!ok) throw Error(msg); };
  const rate = 44100;
  async function render(scene, mono=false) {
    const c = new OfflineAudioContext(2,rate*5,rate);
    if (mono) Object.defineProperty(c,'createStereoPanner',{value:undefined});
    const master = c.createGain();
    master.connect(c.destination);
    const sound = Object.assign(Object.create(sfx), {ctx:c,master,on:true,space:makeSoundscape(c,master)});
    mode = 'play'; place = 'oka'; layout();
    dog.x = L.px - 40*S; dog.mode = 'home';
    bird.st = 'away'; bird.calls = 0;
    function update() {
      const t = c.currentTime;
      now = t+10; ph = 50;
      let rain=0;
      if (scene==='roof') {
        place = t<1 ? 'oka' : 'engawa';
        rain = t<3 ? 1 : 0;
      } else if (scene==='bird') {
        bird.st = 'come'; bird.t = Math.min(1,t/3.5);
        bird.x = W*(.08+.84*ss(0,1,bird.t));
      } else {
        ph = t<1 ? 288 : 325;
        mode = scene==='near' ? 'memory' : 'play';
        nearProgress = mode==='memory' ? 1 : 0;
        if(t>3.9) sound.on = false;
      }
      return sound.space.tick(sound,t<.5 ? 1 : 0,rain);
    }
    update();
    const steps = [];
    for (let i=1;i<100;i++) steps.push(c.suspend(i*.05).then(() => {
      const hush = update();
      if(i===30) check(hush<.5,'wind did not subside');
      return c.resume();
    }));
    const buf = await c.startRendering();
    await Promise.all(steps);
    if(scene==='bird') check(bird.calls===2,'call count');
    return (from,to,ch=0) => {
      let sum=0;
      const frames=buf.getChannelData(ch).subarray(rate*from,rate*to);
      for(const v of frames) { check(Number.isFinite(v) && Math.abs(v)<.15,'peak'); sum+=v*v; }
      return Math.sqrt(sum/frames.length);
    };
  }
  const birdLevel = await render('bird'), rain = await render('roof');
  const sleep = await render('sleep'), near = await render('near');
  const mono = await render('bird',true);
  const farL=birdLevel(.5,1), farR=birdLevel(.5,1,1);
  const nearL=birdLevel(2.4,3), nearR=birdLevel(2.4,3,1);
  check(farL>farR && nearR>nearL && nearR>farL*1.5,'bird position/distance');
  check(mono(.5,1)>0 && mono(.5,1)===mono(.5,1,1),'mono fallback');
  check(rain(0,.9)===0 && rain(1.2,3)>.0001 && rain(3.3,5)===0,'roof timing');
  check(sleep(0,.9)===0 && sleep(1,3.8)>.0001 && sleep(4.7,5)<.00001,'breath timing');
  check(near(1,3.8)>1.7*sleep(1,3.8),'near breath');
  return {farL,farR,nearL,nearR,roof:rain(1.2,3),sleep:sleep(1,3.8),close:near(1,3.8)};
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page(locale='ja-JP')
    page.route('https://**', lambda route: route.abort())
    page.add_init_script("""let seed = 42;
        Math.random = () => (seed = (Math.imul(1664525,seed)+1013904223) >>> 0)/4294967296;
        window.requestAnimationFrame = () => 1;""")
    page.goto((Path(__file__).resolve().parents[1] / 'index.html').as_uri())
    print(page.evaluate(SCENARIOS))
    browser.close()
