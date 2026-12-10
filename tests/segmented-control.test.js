// Testy przeglądarkowe miejsca i sortowania (ScrollableSegmentedControl) – Playwright bez dodatkowych zależności.
// Uruchomienie: node tests/segmented-control.test.js            (Chromium)
//               BROWSER=webkit node tests/segmented-control.test.js
// Strona otwierana jest z pliku; błąd rejestracji service workera na file:// jest pomijany.
const { chromium, webkit, firefox, devices } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const engine = { chromium, webkit, firefox }[process.env.BROWSER || 'chromium'];
const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const results = [];

const test = async (name, fn) => {
  try { await fn(); results.push(['ok', name]); console.log('  ✓ ' + name); }
  catch (e) { results.push(['FAIL', name]); console.log('  ✗ ' + name + '\n    ' + e.message.split('\n').join('\n    ')); }
};

// Stan komponentu odczytany z DOM
const seg = (page, key) => page.evaluate(key => {
  const root = document.querySelector(`[data-seg="${key}"]`);
  const mask = root.querySelector('.seg-mask').getBoundingClientRect();
  const items = [...root.querySelectorAll('.chip')];
  const sel = items.findIndex(b => b.getAttribute('aria-checked') === 'true');
  const r = items[sel].getBoundingClientRect();
  const ind = root.querySelector('.seg-indicator').getBoundingClientRect();
  const paddle = c => { const cs = getComputedStyle(root.querySelector(c)); return cs.visibility === 'visible' && +cs.opacity > 0; };
  const list = root.querySelector('.seg-items');
  return {
    sel, value: items[sel].dataset.sort || items[sel].dataset.region,
    offset: -new DOMMatrix(getComputedStyle(list).transform).m41 + 0,
    maskScroll: root.querySelector('.seg-mask').scrollLeft,
    max: Math.max(0, list.getBoundingClientRect().width - mask.width),
    overflowing: root.classList.contains('is-overflowing'),
    prev: paddle('.seg-prev'), next: paddle('.seg-next'),
    itemCenter: r.left + r.width / 2, maskCenter: mask.left + mask.width / 2,
    itemLeft: r.left, itemWidth: r.width, indLeft: ind.left, indWidth: ind.width,
    platterWidth: root.querySelector('.seg-platter').getBoundingClientRect().width,
    focused: document.activeElement === items[sel],
    tabbable: items.filter(b => b.tabIndex === 0).length
  };
}, key);

// Tap/klik w widoczną część opcji (między strzałkami), jak zrobiłby to użytkownik.
// Opcja całkiem schowana pod krawędzią dostaje kliknięcie programowe (tak jak z czytnika ekranu).
const pick = async (page, sel) => {
  const pt = await page.evaluate(sel => {
    const b = document.querySelector(sel); const root = b.closest('.seg');
    const m = root.querySelector('.seg-mask').getBoundingClientRect(); const r = b.getBoundingClientRect();
    const lo = m.left + (root.classList.contains('can-prev') ? 58 : 0), hi = m.right - (root.classList.contains('can-next') ? 58 : 0);
    const x0 = Math.max(r.left, lo), x1 = Math.min(r.right, hi);
    if (x1 - x0 < 12) { b.click(); return null; }
    return { x: (x0 + x1) / 2, y: r.top + r.height / 2 };
  }, sel);
  if (!pt) return 'program';
  const touch = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  if (touch) await page.touchscreen.tap(pt.x, pt.y); else await page.mouse.click(pt.x, pt.y);
  return 'pointer';
};
// Wybrana opcja wyśrodkowana albo lista dosunięta do krańca (przesunięcie w px zależy od szerokości,
// a ta zmienia się, gdy pojawia się/znika pionowy pasek przewijania)
const placed = s => s.offset <= 0.5 || s.offset >= s.max - 0.5 || Math.abs(s.itemCenter - s.maskCenter) < 1;
const settle = page => page.waitForTimeout(450); // przejście 320 ms + zapas
const visibleCams = page => page.evaluate(() => [...document.querySelectorAll('.grid > *')].filter(el => el.offsetParent !== null).length);

(async () => {
  const browser = await engine.launch();
  const errors = [];
  const open = async (opts = {}) => {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(URL, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.seg.is-ready');
    return { ctx, page };
  };
  const phone = engine === chromium || engine === webkit ? devices['iPhone SE'] : { viewport: { width: 320, height: 640 }, hasTouch: true };

  console.log(`Silnik: ${process.env.BROWSER || 'chromium'}`);

  await test('macierz szerokości: jeden rząd, brak poziomego przewijania strony, wskaźnik pod wybraną opcją', async () => {
    const { ctx, page } = await open({ viewport: { width: 320, height: 800 } });
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 800 });
      await settle(page);
      const pageOverflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(pageOverflow <= 0, `${w}px: strona przewija się w bok o ${pageOverflow}px`);
      for (const key of ['region', 'sort']) {
        const s = await seg(page, key);
        const rows = await page.evaluate(k => new Set([...document.querySelectorAll(`[data-seg="${k}"] .chip`)].map(b => Math.round(b.getBoundingClientRect().top))).size, key);
        assert.equal(rows, 1, `${w}px ${key}: opcje w ${rows} rzędach`);
        assert.ok(Math.abs(s.indLeft - s.itemLeft) < 1 && Math.abs(s.indWidth - s.itemWidth) < 1, `${w}px ${key}: wskaźnik nie pod opcją`);
        if (!s.overflowing) assert.ok(!s.prev && !s.next, `${w}px ${key}: strzałki przy braku nadmiaru`);
        // Napis wybranej opcji musi leżeć nad wskaźnikiem (w środku opcji trafiamy w przycisk, nie we wskaźnik)
        const top = await page.evaluate(k => { const b = document.querySelector(`[data-seg="${k}"] .chip[aria-checked="true"]`); const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e === b; }, key);
        assert.ok(top, `${w}px ${key}: wskaźnik zasłania napis wybranej opcji`);
      }
    }
    await ctx.close();
  });

  await test('wszystko się mieści (1440): kapsuła szerokości treści, bez strzałek i maski', async () => {
    const { ctx, page } = await open({ viewport: { width: 1440, height: 900 } });
    for (const key of ['region', 'sort']) {
      const s = await seg(page, key);
      assert.equal(s.overflowing, false);
      assert.ok(s.platterWidth < 900, `${key}: kapsuła ${s.platterWidth}px`);
      const mask = await page.evaluate(k => getComputedStyle(document.querySelector(`[data-seg="${k}"] .seg-mask`)).maskImage || getComputedStyle(document.querySelector(`[data-seg="${k}"] .seg-mask`)).webkitMaskImage, key);
      assert.equal(mask, 'none');
    }
    await ctx.close();
  });

  await test('telefon: start przy lewej krawędzi, tylko strzałka „dalej”', async () => {
    const { ctx, page } = await open(phone);
    const s = await seg(page, 'region');
    assert.equal(s.overflowing, true);
    assert.ok(Math.abs(s.offset) < 0.5);
    assert.equal(s.prev, false);
    assert.equal(s.next, true);
    await ctx.close();
  });

  await test('tap w opcję: wybór, wyśrodkowanie lub dosunięcie do krańca, filtr działa', async () => {
    const { ctx, page } = await open(phone);
    const before = await visibleCams(page);
    for (const value of ['szczyrk', 'wisla', 'maly', 'all', 'bielsko']) {
      await pick(page, `.chip[data-region="${value}"]`);
      await settle(page);
      const s = await seg(page, 'region');
      assert.equal(s.value, value);
      const clamped = s.offset <= 0.5 || s.offset >= s.max - 0.5;
      assert.ok(clamped || Math.abs(s.itemCenter - s.maskCenter) < 1, `${value}: środek opcji ${s.itemCenter} vs kapsuły ${s.maskCenter}`);
      assert.equal(s.prev, s.offset > 0.5, `${value}: lewa strzałka ${s.prev}, przesunięcie ${s.offset}`);
      assert.equal(s.next, s.offset < s.max - 0.5, `${value}: prawa strzałka ${s.next}, przesunięcie ${s.offset}/${s.max}`);
    }
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('abc:filters:v1')));
    assert.equal(stored.region, 'bielsko');
    assert.ok(await visibleCams(page) < before, 'filtr miejsca nie ukrył żadnej kamery');
    await ctx.close();
  });

  await test('strzałki zmieniają wybór o jedną opcję i znikają przy krańcu listy', async () => {
    const { ctx, page } = await open(phone);
    const next = page.locator('[data-seg="region"] .seg-next');
    let s = await seg(page, 'region');
    let guard = 0;
    while (s.next && guard++ < 10) {
      const prevSel = s.sel;
      await next.tap();
      await settle(page);
      s = await seg(page, 'region');
      assert.equal(s.sel, prevSel + 1);
    }
    assert.equal(s.next, false, 'strzałka „dalej” nie znikła');
    assert.ok(Math.abs(s.offset - s.max) < 1, 'lista nie dojechała do końca: ' + JSON.stringify(s));
    await page.locator('[data-seg="region"] .seg-prev').tap();
    await settle(page);
    assert.equal((await seg(page, 'region')).sel, s.sel - 1);
    await ctx.close();
  });

  await test('szybkie wielokrotne kliknięcia i zmiana w trakcie animacji kończą się spójnym stanem', async () => {
    const { ctx, page } = await open(phone);
    // Kliknięcia w konkretne przyciski co 60 ms, w trakcie trwającej animacji (bez trafiania w ruchomy cel)
    for (const v of ['maly', 'bielsko', 'zywiecki', 'szczyrk']) { await page.evaluate(v => document.querySelector(`.chip[data-region="${v}"]`).click(), v); await page.waitForTimeout(60); }
    await settle(page);
    const s = await seg(page, 'region');
    assert.equal(s.value, 'szczyrk');
    assert.ok(Math.abs(s.indLeft - s.itemLeft) < 1);
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('abc:filters:v1')).region), 'szczyrk');
    await ctx.close();
  });

  await test('klawiatura: jeden przystanek Tab na grupę, strzałki wybierają i przenoszą fokus, bez zawijania', async () => {
    const { ctx, page } = await open({ viewport: { width: 390, height: 800 } });
    await page.locator('#q').focus();
    await page.keyboard.press('Tab');
    let s = await seg(page, 'region');
    assert.ok(s.focused, 'Tab nie trafił w wybrane miejsce');
    assert.equal(s.tabbable, 1);
    await page.keyboard.press('ArrowRight'); await settle(page);
    s = await seg(page, 'region');
    assert.equal(s.value, 'bielsko');
    assert.ok(s.focused);
    await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); await settle(page);
    assert.equal((await seg(page, 'region')).value, 'all', 'zawinęło się do końca');
    await page.keyboard.press('Tab');
    assert.ok((await seg(page, 'sort')).focused, 'drugi Tab nie trafił w sortowanie');
    const ring = await page.evaluate(() => getComputedStyle(document.querySelector('[data-seg="sort"] .seg-indicator')).outlineStyle);
    assert.equal(ring, 'solid', 'brak widocznego fokusu');
    await ctx.close();
  });

  await test('niezależność instancji: zmiana miejsca nie rusza sortowania i odwrotnie', async () => {
    const { ctx, page } = await open(phone);
    await pick(page, '.chip[data-sort="snow"]'); await settle(page);
    const f1 = await seg(page, 'sort');
    await pick(page, '.chip[data-region="zywiecki"]'); await settle(page);
    const f2 = await seg(page, 'sort');
    assert.equal(f2.value, f1.value);
    assert.ok(placed(f2), 'sortowanie przesunęło się po zmianie miejsca');
    const r1 = await seg(page, 'region');
    await pick(page, '.chip[data-sort="bike"]'); await settle(page);
    const r2 = await seg(page, 'region');
    assert.equal(r2.value, r1.value);
    assert.ok(placed(r2), 'miejsce przesunęło się po zmianie sortowania');
    await ctx.close();
  });

  await test('odświeżenie: zapisany filtr wraca od razu w tym samym położeniu', async () => {
    const { ctx, page } = await open(phone);
    await pick(page, '.chip[data-region="zywiecki"]'); await settle(page);
    const before = await seg(page, 'region');
    // nowa karta w tym samym kontekście = ponowne wejście (localStorage zostaje)
    const page2 = await ctx.newPage();
    await page2.goto(URL, { waitUntil: 'domcontentloaded' }); await page2.waitForSelector('.seg.is-ready');
    const after = await seg(page2, 'region');
    assert.equal(after.value, 'zywiecki');
    assert.ok(Math.abs(after.offset - before.offset) < 1);
    await ctx.close();
  });

  if (engine === chromium) await test('gest w bok na pasku nie wybiera filtra i nie przewija strony w bok', async () => {
    const { ctx, page } = await open(devices['iPhone 13']);
    const cdp = await ctx.newCDPSession(page);
    const box = await page.locator('[data-seg="region"] .seg-platter').boundingBox();
    const y = box.y + box.height / 2;
    const before = await seg(page, 'region');
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width - 80, y }] });
    for (let i = 1; i <= 10; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: box.x + box.width - 80 - i * 18, y }] }); await page.waitForTimeout(16); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await settle(page);
    const after = await seg(page, 'region');
    assert.equal(after.value, before.value);
    assert.equal(await page.evaluate(() => scrollX), 0);
    await ctx.close();
  });

  await test('obrót / zmiana rozmiaru: ponowny pomiar, wybrana opcja dalej widoczna i wyśrodkowana', async () => {
    const { ctx, page } = await open({ viewport: { width: 375, height: 667 } });
    await pick(page, '.chip[data-region="wisla"]'); await settle(page);
    await page.setViewportSize({ width: 667, height: 375 }); await settle(page);
    let s = await seg(page, 'region');
    assert.ok(s.offset <= s.max + 0.5);
    await page.setViewportSize({ width: 320, height: 640 }); await settle(page);
    s = await seg(page, 'region');
    const clamped = s.offset <= 0.5 || s.offset >= s.max - 0.5;
    assert.ok(clamped || Math.abs(s.itemCenter - s.maskCenter) < 1);
    assert.ok(Math.abs(s.indLeft - s.itemLeft) < 1);
    await ctx.close();
  });

  await test('powiększenie tekstu 200% (font-size korzenia): jeden rząd, brak poziomego przewijania strony', async () => {
    const { ctx, page } = await open({ viewport: { width: 390, height: 800 } });
    await page.addStyleTag({ content: '.chip { font-size: 28px !important; height: 72px !important; }' });
    await settle(page);
    const s = await seg(page, 'region');
    assert.equal(s.overflowing, true);
    assert.ok(Math.abs(s.indWidth - s.itemWidth) < 1, 'wskaźnik nie dopasował się po zmianie tekstu');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await ctx.close();
  });

  await test('zmiana listy opcji: jedna opcja, długa etykieta, dużo opcji, wybór programowy', async () => {
    const { ctx, page } = await open({ viewport: { width: 390, height: 800 } });
    const r = await page.evaluate(async () => {
      const wait = () => new Promise(res => setTimeout(res, 450));
      const list = document.querySelector('[data-seg="region"] .seg-items');
      const root = list.closest('.seg');
      const out = {};
      const keep = list.firstElementChild;
      const removed = [...list.children].slice(1);
      removed.forEach(b => b.remove()); await wait();
      out.one = { overflow: root.classList.contains('is-overflowing'), prev: root.classList.contains('can-prev'), next: root.classList.contains('can-next') };
      const long = keep.cloneNode(); long.textContent = 'Bardzo długa nazwa miejsca, która nie mieści się w kapsule'; long.dataset.region = 'long'; long.setAttribute('aria-checked', 'false'); long.classList.remove('active');
      list.append(long); await wait();
      out.longOverflow = root.classList.contains('is-overflowing');
      removed.forEach(b => list.append(b));
      for (let i = 0; i < 20; i++) { const b = keep.cloneNode(); b.textContent = 'Miejsce ' + i; b.dataset.region = 'x' + i; b.setAttribute('aria-checked', 'false'); b.classList.remove('active'); list.append(b); }
      await wait();
      out.many = root.querySelectorAll('.chip').length;
      out.checked = root.querySelectorAll('.chip[aria-checked="true"]').length;
      return out;
    });
    assert.deepEqual(r.one, { overflow: false, prev: false, next: false });
    assert.equal(r.longOverflow, true);
    assert.equal(r.checked, 1);
    // Wybór programowy ostatniej z wielu opcji: lista dojeżdża do końca
    await page.evaluate(() => { const c = [...document.querySelectorAll('[data-seg="region"] .chip')]; window.regionControlForTest = c[c.length - 1]; });
    await pick(page, '.chip[data-region="x19"]'); await settle(page);
    const s = await seg(page, 'region');
    assert.equal(s.value, 'x19');
    assert.ok(Math.abs(s.offset - s.max) < 1);
    assert.equal(s.next, false);
    await ctx.close();
  });

  await test('ulubione na start: bez zapisanego sortowania wybrane „Ulubione”, ulubiona kamera pierwsza', async () => {
    const { ctx, page } = await open(phone);
    const id = await page.evaluate(() => document.querySelector('[data-cat="cams"] .cam-item:nth-child(10)').dataset.id);
    await page.evaluate(id => {
      localStorage.setItem('abc:favorites:v1', JSON.stringify([id]));
      localStorage.setItem('abc:filters:v1', JSON.stringify({ region: 'all' }));
    }, id);
    const page2 = await ctx.newPage();
    page2.on('pageerror', e => errors.push(e.message));
    await page2.goto(URL, { waitUntil: 'domcontentloaded' }); await page2.waitForSelector('.seg.is-ready');
    await settle(page2);
    const f = await seg(page2, 'sort');
    assert.equal(f.value, 'fav');
    assert.ok(placed(f) && Math.abs(f.indLeft - f.itemLeft) < 1);
    assert.equal(await page2.evaluate(() => document.querySelector('[data-cat="cams"] .cam-item').dataset.id), id);
    await ctx.close();
  });

  await test('sortowanie: ponowny wybór odwraca kolejność (strzałka ↑), kierunek wraca po odświeżeniu', async () => {
    const { ctx, page } = await open({ viewport: { width: 1280, height: 900 } });
    const names = p => p.evaluate(() => [...document.querySelectorAll('[data-cat="cams"] .cam-item')].map(c => c.dataset.name));
    const arrow = p => p.evaluate(() => getComputedStyle(document.querySelector('[data-seg="sort"] .chip.active'), '::before').content);
    await pick(page, '.chip[data-sort="az"]'); await settle(page);
    const az = await names(page);
    assert.deepEqual(az, [...az].sort((a, b) => a.localeCompare(b, 'pl')));
    assert.match(await arrow(page), /↓/);
    await pick(page, '.chip[data-sort="az"]'); await settle(page);
    assert.deepEqual(await names(page), [...az].reverse());
    assert.match(await arrow(page), /↑/);
    assert.equal((await seg(page, 'sort')).value, 'az');
    const page2 = await ctx.newPage();
    await page2.goto(URL, { waitUntil: 'domcontentloaded' }); await page2.waitForSelector('.seg.is-ready');
    assert.deepEqual(await names(page2), [...az].reverse());
    assert.match(await arrow(page2), /↑/);
    await pick(page2, '.chip[data-sort="snow"]'); await settle(page2);
    assert.match(await arrow(page2), /↓/, 'nowe sortowanie zaczyna od ↓');
    const firstNonSnow = await page2.evaluate(() => [...document.querySelectorAll('[data-cat="cams"] .cam-item')].findIndex(c => !c.dataset.cats.includes('snow')));
    const lastSnow = await page2.evaluate(() => [...document.querySelectorAll('[data-cat="cams"] .cam-item')].map(c => c.dataset.cats.includes('snow')).lastIndexOf(true));
    assert.ok(lastSnow < firstNonSnow, 'kamery Snow nie są na początku');
    await ctx.close();
  });

  await test('prefers-reduced-motion: bez przejść', async () => {
    const { ctx, page } = await open({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' });
    const t = await page.evaluate(() => getComputedStyle(document.querySelector('.seg-items')).transitionDuration + '|' + getComputedStyle(document.querySelector('.seg-indicator')).transitionDuration);
    assert.equal(t, '0s|0s');
    await ctx.close();
  });

  await test('regresja filtrowania: miejsce + wyszukiwarka + puste wyniki, pogoda zawsze widoczna', async () => {
    const { ctx, page } = await open({ viewport: { width: 1280, height: 900 } });
    const wx = () => page.evaluate(() => [...document.querySelectorAll('[data-cat="weather"] .cam-item')].filter(el => el.offsetParent !== null).length);
    const all = await visibleCams(page);
    await pick(page, '.chip[data-region="szczyrk"]'); await settle(page);
    const szczyrk = await visibleCams(page);
    assert.ok(szczyrk > 2 && szczyrk < all);
    assert.equal(await wx(), 2);
    await page.fill('#q', 'zzzz-brak');
    await page.waitForTimeout(200);
    assert.ok((await page.textContent('#empty')).includes('Brak wyników'));
    assert.equal(await wx(), 2, 'pogoda zniknęła przy wyszukiwaniu');
    await ctx.close();
  });

  const realErrors = errors.filter(e => !/ServiceWorker/i.test(e));
  await test('brak błędów JS w konsoli', async () => assert.deepEqual(realErrors, []));

  await browser.close();
  const failed = results.filter(r => r[0] === 'FAIL').length;
  console.log(`\n${results.length - failed}/${results.length} zaliczonych`);
  process.exit(failed ? 1 : 0);
})();
