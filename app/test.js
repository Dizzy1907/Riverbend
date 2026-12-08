// Runs the game's own tests (the logic and tests scripts in ../index.html) in Node, so builds stop on a failure.
const fs = require('fs'), page = fs.readFileSync('../index.html', 'utf8');
const part = id => page.split('<script id="' + id + '">')[1].split('</script>')[0];
const mem = {}; globalThis.localStorage = { getItem: k => k in mem ? mem[k] : null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
const results = new Function(part('logic') + '\n' + part('tests').split('window.addEventListener')[0] + '\nreturn runTests();')();
results.filter(r => !r.ok).forEach(r => console.log('FAIL ' + r.name));
console.log(results.filter(r => r.ok).length + '/' + results.length + ' passed');
process.exit(results.every(r => r.ok) ? 0 : 1);
