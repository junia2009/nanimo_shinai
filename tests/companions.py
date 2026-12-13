"""猫との再会、犬の挨拶と保存の確認。Playwright と Chromium を使用。"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

SCENARIOS = """() => {
  const check = (ok, msg) => { if (!ok) throw Error(msg); };
  mode = 'play';
  const step = () => frame((now + .1) * 1000);
  for (const pl of Object.keys(PLACES)) {
    book = {days: []};
    place = pl;
    setSeason('haru');
    newDay();
    check(!day.plan.some(greeting) && !day.reunion, 'first visit');
    check(day.plan.includes('inu_nade'), 'first pet');
    resetScene(); actionUntil = 0; lastInput = now + 100;
    quiet = ph = evOfT('inu_nade'); day.plan = ['inu_nade'];
    step();
    check(!seen('inu_nade'), 'early pet');
    for (let i=0; i<25; i++) step();
    check(seen('inu_nade') && petPose().reach > .99 && dog.x < L.px, 'hand contact');
    day.lines = []; day.plan = ['neko']; day.quiet = 5;
    newDay();
    check(!day.plan.some(greeting) && !day.reunion, 'unseen');
    day.coat = 'mike'; day.lines = ['neko']; day.quiet = 70; day.date = '2020-1-1';
    delete book.cats; delete book.visits;
    const random = Math.random;
    Math.random = () => .1;
    newDay();
    Math.random = random;
    check(day.reunion && day.coat === 'mike', 'old diary');
    const meet = () => {
      resetScene(); actionUntil = 0; lastInput = now + 100;
      quiet = ph = evOfT('neko'); day.plan = ['neko']; step();
      check(!seen('neko'), 'early cat');
      cat.x = L.cat; step();
      check(cat.stir > 0 && seen('neko') && $('say').textContent.startsWith('あの三毛猫が、また'), 'cat');
    };
    const greet = (id) => {
      check(day.plan.includes(id), id);
      day.plan = [id]; actionUntil = 0; resetScene(); lastInput = now + 100;
      quiet = ph = evOfT(id); step();
      const x = dog.x;
      check(!seen(id) && dog.gesture?.id === id, 'early dog');
      for (let i=0; i<26; i++) step();
      check(seen(id) && $('say').textContent.startsWith('犬が、'), 'dog text');
      if (id === 'inu_suri') check(dog.x > x && dog.x < L.px, 'distance');
      book = JSON.parse(localStorage.getItem(KEY)); enterDay(false); step();
      check(!dog.gesture && day.lines.filter(k => k === id).length === 1, 'resume');
    };
    greet('inu_okaeri'); meet();
    day.quiet = 75; newDay(); day.quiet = 30; newDay();
    greet('inu_suri');
    place = pl === 'oka' ? 'mori' : 'oka'; newDay();
    check(!day.reunion, 'wrong place');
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
