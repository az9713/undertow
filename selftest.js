// Headless check: runs bot-vs-bot matches from index.html in Node, no browser needed.
// Usage: node selftest.js   (exit code 1 if any match fails)
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
// Take only the game logic: everything before the drawing code, which needs a browser.
const start = html.lastIndexOf('<script>') + 8;
const src = html.slice(start, html.indexOf('// ================= static art', start)) + '}';
global.window = {};
eval(src);
let failed = 0;
for (const arena of [0, 1, 2]) for (const seed of [7, 1, 2, 3, 4]) {
  const r = window.undertowSelfTest(400, seed, arena);
  if (!r.pass) failed++;
  console.log(`arena ${arena} seed ${seed}: ${r.pass ? 'PASS' : 'FAIL'} score ${r.score.join('-')} goals ${r.goals} tide ${r.tideLevelsSeen.join('')} undertow ${r.undertowSeen} ended ${r.ended} ${r.seconds}s`);
}
console.log(failed ? `${failed} match(es) failed` : 'All 15 matches passed');
process.exit(failed ? 1 : 0);
