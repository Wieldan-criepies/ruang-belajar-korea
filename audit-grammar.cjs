// Run with node audit-grammar.cjs. Checks consistency, not Korean naturalness.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { join } = require('node:path');
const code = ['aturan-materi.js', 'kcenter.js', 'fungsi.js']
  .map(file => readFileSync(join(__dirname, file), 'utf8')).join('\n');
const data = runInNewContext(code + '\n;({grammarRules, readings, headwords, renderFunctions, moodEvidence})', {escapeText: String});
const { grammarRules, readings, headwords, renderFunctions, moodEvidence } = data;
assert.equal(Object.keys(readings).length, 126);
const restricted = new Set(['752','757','155','118','119','101','105','123','241','88577','245','107','108','109']);
let count = 0;
for (const [id, senses] of Object.entries(readings)) {
  assert.deepEqual(senses.map(v => v[5]), grammarRules[id].functions, id);
  const html = renderFunctions(id);
  assert.doesNotMatch(html, /undefined|Bisa\. /, id);
  assert.equal(html.match(/<dd>/g).length, senses.length * 6, id);
  for (const [index, v] of senses.entries()) {
    const [refs,,,, mood,, ko, meaning, examples] = v;
    const key = id + ':' + index;
    assert.ok(ko && meaning, key);
    if (refs !== '-') for (const n of refs.replace('~','').split(',')) assert.ok(headwords[n], key);
    assert.equal(examples !== null, mood === 'both', key);
    if (examples) assert.equal(examples.length, 2, key);
    if (restricted.has(refs)) assert.equal(examples, null, key);
    if (moodEvidence[key]) {
      assert.ok(restricted.has(refs), key);
      assert.ok(['ban','because','purpose','dagaCause'].includes(mood), key);
    }
    count++;
  }
}
assert.deepEqual(Array.from(readings['50a'], v => v[4]), ['both','dagaDuring','dagaCause']);
assert.match(renderFunctions('50a'), /id=754/);
assert.equal(readings['40a'][0][2], 'replaceAction');
assert.equal(readings['49b'][2][4], 'busyGoal');
console.log('126 kartu, ' + count + ' penggunaan diperiksa.');
