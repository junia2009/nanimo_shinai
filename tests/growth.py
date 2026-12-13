"""日付を進めて開花と子猫の再会・保存を確認。"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

SCENARIOS = """() => {
  const check = (ok, msg) => { if (!ok) throw Error(msg); };
  const visit = n => {
    const random = Math.random;
    Math.random = () => .04;
    newDay(new Date(2028,1,28+n,12));
    Math.random = random;
    resetScene(); actionUntil = 0; lastInput = now + 100;
    clouds=[]; day.weather='はれ'; day.w=99;
  };
  const step = t => { quiet=t; frame((now+.05)*1000); };
  mode='play';
  for (const pl of ALLP) {
    book = {days:[]}; place=pl; setSeason('haru');
    visit(0);
    check(day.garden===0 && !has('firstBloom'), 'buds');
    const old = day;
    day.coat='mike'; day.lines=['neko','koneko']; day.quiet=130;
    delete day.kittenDays; delete day.garden;
    visit(0);
    check(day.kittenDays===0 && day.garden===0, 'same day');
    visit(1);
    check(day.garden===1 && has('firstBloom') && day.kittenDays===1, 'leap day');
    day.plan=['neko','koneko','firstBloom'];
    step(evOfT('firstBloom'));
    check(seen('firstBloom') && drawnThisFrame.has('firstBloom'), 'flower');
    const first=day;
    visit(8); day.plan=['neko','koneko']; day.lines=['neko']; cat.st='sleep';
    check(day.kittenDays===8 && day.garden===8, 'calendar');
    const t=evOfT('koneko');
    step(t); step(t+2);
    check(!seen('koneko'), 'early kitten');
    step(t+4.1);
    check(seen('koneko') && $('say').textContent.includes('大きく'), 'grown kitten');
    const stored=JSON.parse(localStorage.getItem(KEY));
    check(stored.days.at(-1).kittenDays===8,'saved');
    book=stored; enterDay(false);
    check(day.kittenDays===8 && day.garden===8, 'resume');
    step(318); cat.t=2.6; step(321);
    check(cat.st==='leave' && $('say').textContent.includes('と子猫'),'leave together');
    for(let n=9;n<73;n++) visit(n);
    check(day.kittenDays===30 && day.garden===72 && book.days.length===60, 'retention');
    check(first.kittenDays===1 && first.garden===1 && old.garden==null, 'old pages');
    setSeason('natsu'); visit(73);
    check(day.garden===0 && day.kittenDays===30,'new season');
    book={days:[{date:'2027-1-1',place,season,lines:['neko'],plan:['neko','koneko'],coat:'mike'}]};
    visit(0);
    check(day.kittenDays===0,'unseen');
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
