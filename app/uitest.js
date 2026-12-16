// Runs the game's screen checks (index.html?uitest) in a hidden Chrome or Edge and fails the build if one fails.
// Uses the browser already on the machine; set CHROME to its path if it is somewhere unusual.
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const src = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8').replace(/\r/g, ''), assert = require('assert');
// the screen test blanks the save while it runs, so a link to the live site must never start it
const guard = new Function('location', 'return ' + src.match(/^if \((new URLSearchParams\(location\.search\)\.has\('uitest'\).*)\) \{/m)[1]);
assert(guard({ search: '?uitest', hostname: '' }) && !guard({ search: '?uitest', hostname: 'dizzy1907.github.io' }), 'the screen test starts on the live site');
// winter drops snow clumps beside the white banks: a straight tile, painted without a browser
const look = new Function('T', 'hash', 'season', src.slice(src.indexOf('  const BANK = ['), src.indexOf('  function paintFrame(')) + ';return seasonLook')(24, (x, y, i) => Math.abs((x * 73856093) ^ (y * 19349663) ^ (i * 83492791)) >>> 0, 3);
const C = Array.from({ length: 576 }, (_, p) => p % 24 >= 8 && p % 24 < 16 ? '#9c5630' : p % 24 >= 6 && p % 24 < 18 ? '#f4bd5c' : '#71b844'), inside = (x, y) => x >= 0 && y >= 0 && x < 24 && y < 24;
look(1, (x, y) => inside(x, y) ? C[y * 24 + x] : null, (x, y, c) => { if (inside(x, y)) C[y * 24 + x] = c; }, c => c === '#71b844');
assert(C.includes('#c4e2fa'), 'winter draws no snow clumps');
const where = [process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
const browser = where.find(p => p && fs.existsSync(p));
if (!browser) {
  console.log('screen checks skipped: no Chrome or Edge found (set CHROME to its path)');
  process.exit(process.env.CI ? 1 : 0); // on GitHub a missing browser is an error, not a skip
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'riverbend-ui-')); // a fresh, throwaway browser profile
const page = 'file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/') + '?uitest';
let dom = '';
try {
  dom = execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + profile,
    '--virtual-time-budget=60000', '--dump-dom', page], { encoding: 'utf8', timeout: 120000, maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
} catch (e) { dom = e.stdout || ''; }
fs.rmSync(profile, { recursive: true, force: true });
const found = dom.match(/<pre id="uitest">([\s\S]*?)<\/pre>/);
const lines = found ? found[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').split('\n') : ['FAIL the screen checks gave no result'];
lines.filter(l => l.startsWith('FAIL')).forEach(l => console.log(l));
const pass = lines.filter(l => l.startsWith('PASS')).length, all = lines.filter(l => /^(PASS|FAIL)/.test(l)).length;
console.log(pass + '/' + all + ' screen checks passed');
process.exit(pass === all ? 0 : 1);
