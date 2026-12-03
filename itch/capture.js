// Renders the itch.io cover and screenshots from the real game.  Run from the repo root:
//   node itch/capture.js        (needs Playwright with Chromium)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname);

(async () => {
  const b = await chromium.launch();
  async function page(viewport, opts = {}) {
    const ctx = await b.newContext({ viewport, deviceScaleFactor: opts.dsf || 1, hasTouch: !!opts.touch, isMobile: !!opts.touch });
    await ctx.route('http://game.test/**', r => {
      const f = r.request().url().split('/').pop().split('?')[0] || 'index.html';
      r.fulfill({ body: fs.readFileSync(path.join(ROOT, f)), contentType: f.endsWith('.html') ? 'text/html' : undefined });
    });
    // a player partway through the journey, all intros already seen
    await ctx.addInitScript(([lv, solved]) => {
      const s = []; for (let i = 1; i <= solved; i++) s[i] = 1;
      localStorage.setItem('stepfall:journey', JSON.stringify({ level: lv, solved: s, time: 1000 * (60 * 47 + 12), jumps: 1834, falls: 41, salt: 12345 }));
      localStorage.setItem('stepfall:intros', JSON.stringify(Object.fromEntries(Array.from({ length: 100 }, (_, i) => [i + 1, true]))));
      localStorage.setItem('stepfall:sound', 'true');
    }, [opts.level || 1, opts.solved == null ? (opts.level || 1) - 1 : opts.solved]);
    const p = await ctx.newPage();
    await p.goto('http://game.test/index.html');
    await p.waitForTimeout(700);
    return p;
  }
  // play the first k hops of the level's solution, without waiting for animations
  const playHops = (p, k) => p.evaluate(async k => {
    for (let i = 0; i < k; i++) { doMove(PZ.path[i]); await new Promise(r => setTimeout(r, 700)); }
  }, k);
  const settle = p => p.waitForTimeout(900);

  // ---- cover 630x500 (rendered at 2x) ----
  {
    const p = await page({ width: 630, height: 500 }, { dsf: 2, level: +process.env.COVER_LEVEL || 44 });   // a wide, evenly filled board
    await p.addStyleTag({ content: `
      /* 630x500 counts as a sideways phone; undo that layout so the board spans the full width */
      header,#sub{display:none!important}
      #app{display:flex!important;flex-direction:column;max-width:none;padding:84px 0 6px!important}
      #stage{margin:0!important;flex:1}
      /* push the sky's planet out to the right edge so it stays clear of the title */
      #sky{transform:translate(9%,-2%) scale(1.3)}
      #ttl{position:fixed;left:0;right:0;top:20px;text-align:center;z-index:5;font-family:var(--font);color:#fff}
      #ttl h1{margin:0;font-size:54px;font-weight:900;letter-spacing:.01em;text-shadow:0 6px 30px rgba(255,150,110,.45),0 2px 0 rgba(0,0,0,.2)}
      #ttl p{margin:2px 0 0;font-size:16px;font-weight:800;color:#ffd66b;letter-spacing:.06em;text-transform:uppercase;text-shadow:0 2px 10px rgba(20,10,40,.7)}` });
    await p.evaluate(() => { document.body.insertAdjacentHTML('beforeend', '<div id="ttl"><h1>Space Cat</h1><p>100 levels of hop &amp; crumble puzzles</p></div>'); dispatchEvent(new Event('resize')); });
    await playHops(p, 3);
    await p.evaluate(() => { skyD = -1; setSkyLevel(8); });   // keep the friendly early-journey sky
    await settle(p);
    await p.screenshot({ path: path.join(OUT, 'cover.png') });
    if (process.env.COVER_ONLY) return b.close();
  }
  // ---- screenshots 1280x720 ----
  const shots = [
    ['01-first-steps', 1, 2, null],
    ['02-ice', 18, 6, null],
    ['03-hint', 34, 4, 'hint'],
    ['04-deep-space', 63, 9, null],
    ['05-level-map', 41, 0, 'map'],
  ];
  for (const [name, lv, hops, extra] of shots) {
    const p = await page({ width: 1280, height: 720 }, { level: lv });
    await playHops(p, hops);
    if (extra === 'hint') await p.evaluate(() => showHint());
    if (extra === 'map') await p.evaluate(() => showMap(false));
    await settle(p);
    await p.screenshot({ path: path.join(OUT, 'screenshots', name + '.png') });
  }
  // ---- phone ----
  {
    const p = await page({ width: 390, height: 844 }, { dsf: 2, touch: true, level: 27 });
    await playHops(p, 6); await settle(p);
    await p.screenshot({ path: path.join(OUT, 'screenshots', '06-phone.png') });
  }
  await b.close();
  console.log('written to', OUT);
})();
