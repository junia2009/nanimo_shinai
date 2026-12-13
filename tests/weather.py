"""雨上がりの地面と風が届く時刻を検証する。"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

SCENARIOS = """() => {
  const check = (ok, msg) => { if (!ok) throw Error(msg); };
  mode = 'play';
  for (const pl of Object.keys(PLACES)) {
    place = pl; setSeason('haru'); newDay(); resetScene();
    day.weather = 'あめのちはれ'; day.plan = ['ame','niji']; makeClouds(6);
    const wet = t => { quiet=ph=t; now+=.15; draw(.05); return afterRain.wetness(); };
    check(wet(2) < wet(35), 'filling');
    const peak = wet(60), lingering = wet(92);
    check(rainNow()===0 && lingering>.9 && peak>=lingering, 'after rain');
    mode='memory'; nearProgress=1; nearView=true;
    check(wet(92)===lingering && g.getTransform().a===DPR, 'close up');
    mode='play'; nearView=false; nearProgress=0;
    check(wet(140)<lingering && wet(191)===0, 'dry');
    day.plan = ['kitsuneame'];
    const start=evOfT('kitsuneame');
    if(start<DAY_END) check(wet(start-1)===0 && wet(start+45)>0 && wet(start+90)===0,'shower');
    day.plan = [];
    check(wet(60)===0,'sunny');
    breeze.reset(); gust=1;
    const oldL=breeze.at(0), oldR=breeze.at(W);
    for(let i=0;i<10;i++) breeze.update(.05);
    check(breeze.at(0)>oldL+.7 && breeze.at(W)===oldR,'front');
    for(let i=0;i<38;i++) breeze.update(.05);
    check(breeze.at(W)>oldR+.7,'arrival');
  }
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
