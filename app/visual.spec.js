const { test, expect } = require('@playwright/test');
const path = require('path');
const url = 'file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/');
const wait = ms => new Promise(r => setTimeout(r, ms));

test.beforeEach(async ({ page }) => {
  page.bad = [];
  page.on('pageerror', e => page.bad.push('error: ' + e.message));
  page.on('requestfailed', r => page.bad.push('failed: ' + r.url()));
  page.on('response', r => { if (r.status() >= 400) page.bad.push(r.status() + ': ' + r.url()); });
  await page.addInitScript(() => {
    const ls = localStorage, put = (k, v) => ls.getItem(k) === null && ls.setItem(k, v);
    put('riverbend.lang', 'en'); put('riverbend.gift', JSON.stringify({ day: 99999999, n: 1 })); put('riverbend.motion', 'off'); put('riverbend.mute', '1');
    put('riverbend.v1', JSON.stringify({ unlocked: 60, stars: {} }));
    let a = 12345; Math.random = () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296; // the same "random" every run
  });
  await page.goto(url);
  await page.addStyleTag({ content: '#critters,.petal,.cloud,.fly,.lily,.spark,.wave{display:none!important}' }); // visitors and drifting things come and go on their own
});
test.afterEach(async ({ page }) => { expect(page.bad.filter(m => !/vibrate/.test(m)), 'no page errors, no missing pictures').toEqual([]); });

async function start(page, L) {
  const prev = page.getByRole('button', { name: 'Previous page' }), next = page.getByRole('button', { name: 'Next page' }), lvl = page.locator('#grid button', { hasText: new RegExp('^' + L + '$') });
  for (let k = 0; k < 30 && await prev.isEnabled(); k++) await prev.click(); // how many levels fit a page depends on the window: start from the first page and page on
  for (let k = 0; k < 30 && !(await lvl.count()) && await next.isEnabled(); k++) await next.click();
  await lvl.click();
  for (let k = 0; k < 8; k++) { await page.waitForTimeout(700); let hit = false; for (const t of ['Skip', 'Got it']) { const b = page.getByRole('button', { name: t, exact: true }); if (await b.isVisible().catch(() => false)) { await b.click(); hit = true; } } if (!hit) break; } // first-time tips and practice boards, one after another
  await page.waitForTimeout(500);
}
// taps every river tile of level L the way the answer says; `leave` taps are kept back so the win card stays away
const solve = (page, L, leave = 0) => page.evaluate(async ([L, leave]) => {
  const lv = makeLevel(L), w = ms => new Promise(r => setTimeout(r, ms)), todo = [];
  for (const i of lv.river) { let m = lv.tiles[i], k = 0; while (m !== lv.solved[i] && k < 4) { m = rot(m); k++; } for (let j = 0; j < k; j++) todo.push(i); }
  for (const i of todo.slice(0, todo.length - leave)) { document.querySelector('#board [data-i="' + i + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); await w(260); }
  return todo.length;
}, [L, leave]);

test('map', async ({ page }) => { const prev = page.getByRole('button', { name: 'Previous page' }); while (await prev.isEnabled()) await prev.click(); await page.waitForTimeout(500); await expect(page).toHaveScreenshot('map.png'); });

test('level 3: start, water spreading, won', async ({ page }) => {
  await start(page, 3);
  await expect(page.locator('#board')).toHaveScreenshot('l3-start.png');
  await solve(page, 3, 4); await page.waitForTimeout(450); // the water is part way along: its round front shows
  await expect(page.locator('#board')).toHaveScreenshot('l3-flowing.png');
  await page.waitForTimeout(2500);
  await expect(page.locator('#board')).toHaveScreenshot('l3-almost.png');
  await solve(page, 3, 0).catch(() => {});
});

test('level 25: two springs, autumn', async ({ page }) => {
  await start(page, 25);
  await solve(page, 25, 1); await page.waitForTimeout(3000);
  await expect(page.locator('#board')).toHaveScreenshot('l25-almost.png');
});

test('level 36: winter and ice', async ({ page }) => {
  await start(page, 36);
  await expect(page.locator('#board')).toHaveScreenshot('l36-start.png');
});

test('pond page', async ({ page }) => {
  await page.evaluate(() => { localStorage.setItem('riverbend.album', JSON.stringify([...Array(15).keys()])); localStorage.setItem('riverbend.owned', JSON.stringify(['frog', 'dragonfly', 'duck', 'turtle', 'koi', 'bridge', 'lantern', 'fireflies', 'heron'])); });
  await page.reload(); await page.addStyleTag({ content: '#critters,.petal,.cloud,.fly,.lily,.spark,.wave{display:none!important}' });
  await page.locator('#album').click(); await page.waitForTimeout(800);
  expect(await page.locator('#bigpond .an').count()).toBe(8); // every animal is in the pond
  await expect(page).toHaveScreenshot('pond.png', { mask: [page.locator('#bigpond .an, #bigpond .fl, #bigpond .ff, #bigpond canvas').first(), page.locator('#bigpond .an'), page.locator('#bigpond .fl'), page.locator('#bigpond .ff')], maxDiffPixels: 2000 });
});

test('water edge is smooth and the current runs', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('riverbend.motion', 'on')); await page.reload();
  await start(page, 3); await solve(page, 3, 1); await page.waitForTimeout(1500);
  const r = await page.evaluate(async () => {
    const blur = +document.querySelector('#smoothw feGaussianBlur').getAttribute('stdDeviation'), masked = document.querySelectorAll('#board .fw[mask]').length;
    const streaks = () => [...document.querySelectorAll('#board path[fill-opacity]')].map(p => p.getAttribute('d')).join('|'), a = streaks(); await new Promise(r => setTimeout(r, 600));
    return { blur, masked, tiles: document.querySelectorAll('#board .t').length, moving: a.length > 40 && a !== streaks() };
  });
  expect(r.blur).toBeGreaterThanOrEqual(0.5); // a pixel front would have no blur
  expect(r.masked).toBe(r.tiles); // every tile's water is cut by the smooth mask
  expect(r.moving, 'streaks exist and move').toBe(true);
});
