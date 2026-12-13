"""Run with Playwright and Chromium from the repository root."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width, height in [(390, 844), (960, 540)]:
        page = browser.new_page(viewport={'width': width, 'height': height}, has_touch=True, locale='ja-JP')
        page.set_default_timeout(5000)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route('https://**', lambda route: route.abort())
        page.goto((Path(__file__).resolve().parents[1] / 'index.html').as_uri())
        page.tap('#startBtn')
        page.evaluate("""() => {
          book.days = [];
          for (const k of Object.keys(PLACES)) for (const s of Object.keys(SEASONS)) {
            place = k; setSeason(s); newDay();
            day.lines = ['neko']; day.plan = ['neko', 'sakura']; day.quiet = 430; day.done = true;
            day.sceneAt = 145; day.weather = 'はれ';
          }
          delete book.days[0].sceneAt;
          book.days[0].quiet = 115;
          place = 'umibe'; setSeason('haru'); enterDay(true);
          day.plan = ['neko']; day.lines = ['neko']; cat.st = 'sleep';
          quiet = ph = 157; draw(.05); snap();
          quiet = ph = 203; openDiary(false);
          window.before = JSON.stringify(book);
        }""")
        page.wait_for_timeout(900)
        page.tap('.revisit[data-page="16"]')
        assert page.evaluate("mode==='memory' && ph===157 && day.done && cat.st==='sleep'")
        page.wait_for_function("memoryTime>.3")
        assert page.evaluate("ph===157 && quiet===157 && !$('say').classList.contains('on')")
        page.tap('#memoryNear')
        page.wait_for_function('nearProgress === 1', timeout=15000)
        assert page.evaluate("nearView && ph===157 && $('memoryNear').textContent==='全景に戻る'")
        page.tap('#memoryNear')
        assert page.evaluate('!nearView')
        page.tap('#memorySound')
        assert page.evaluate("!sfx.on && $('snd').checked")
        page.tap('#memoryExit')
        assert page.evaluate("sfx.on && mode==='diary' && pageIdx===16 && day===book.days[16] && quiet===203")
        page.evaluate("""() => {
          for(let i=0; i<16; i++){
            document.querySelectorAll('.revisit')[i].click();
            if (ph !== (i===0 ? 115 : 145) || place!==book.days[i].place || season!==book.days[i].season) throw Error('wrong scene');
            if (nearView || nearProgress) throw Error('zoom persisted');
            if (i===4) day.plan = []; // 以前の縁側。犬は座布団の右側
            setNear(true); nearProgress = 1; memoryTime = 3; draw(.05);
            if (g.getTransform().a !== DPR) throw Error('camera not restored');
            if (place === 'engawa' && i===4 && petPose()) throw Error('unreachable dog');
            $('memoryExit').click();
          }
        }""")
        assert page.evaluate("before===JSON.stringify(book) && before===localStorage.getItem(KEY)")
        page.tap('#backBtn')
        assert page.evaluate("mode==='play' && quiet>=203 && place==='umibe'")
        page.reload()
        page.tap('#diaryBtn')
        page.wait_for_timeout(900)
        page.tap('.revisit[data-page="16"]')
        page.keyboard.press('Escape')
        assert page.evaluate("mode==='diary' && !day && $('backBtn').hidden")
        page.tap('#homeBtn')
        page.tap('#contBtn')
        assert page.evaluate("mode==='play' && quiet>=203 && place==='umibe'")
        assert not errors, errors
        print(width, height, 'OK')
        page.close()
    browser.close()
