// Run with node audit-grammar.cjs. Checks consistency, not Korean naturalness.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { join } = require('node:path');
const code = ['aturan-materi.js', 'kcenter.js', 'fungsi.js']
  .map(file => readFileSync(join(__dirname, file), 'utf8')).join('\n');
const data = runInNewContext(code + '\n;({grammarRules, readings, headwords, renderFunctions, moodEvidence, moodRows, attested, supportedPairs})', {escapeText: String});
const { grammarRules, readings, headwords, renderFunctions, moodEvidence, moodRows, attested, supportedPairs } = data;
assert.equal(Object.keys(readings).length, 126);
const restricted = new Set(['752','757','155','118','119','101','105','123','241','88577','245','107','108','109']);
const report = readFileSync(join(__dirname, 'audit-perintah-ajakan.md'), 'utf8');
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
    const rows = moodRows(id, index, v);
    assert.equal(rows.length, 2, key);
    assert.ok(report.includes('#pola-' + id + ') | ' + v[5] + ' | ' +
      rows[0][0] + ' | ' + rows[1][0] + ' |'), 'Perbarui laporan untuk ' + key);
    assert.ok(rows.every(([status, reason]) => status && reason), key);
    if (moodEvidence[key] || ['813','286'].includes(refs)) {
      assert.ok(rows.every(([status]) => status.startsWith('Dilarang')), key);
    }
    if (attested[key] || supportedPairs[key]) {
      assert.ok(examples && /^\d+$/.test(refs), key);
      for (const n of [0,1]) {
        const expected = supportedPairs[key] ? 'Disebut di K-Center'
          : attested[key][n] ? 'Contoh K-Center' : 'Belum terkonfirmasi';
        assert.equal(rows[n][0], expected, key);
      }
    }
    count++;
  }
}
assert.deepEqual(Array.from(readings['50a'], v => v[4]), ['transition','dagaDuring','dagaCause']);
assert.match(runInNewContext(code + '\ntransitionNote()'), /id=754/);
assert.equal(readings['40a'][0][2], 'replaceAction');
assert.equal(readings['49b'][2][4], 'busyGoal');
for (const key of [...Object.keys(moodEvidence), ...Object.keys(supportedPairs), ...Object.keys(attested)]) {
  const [id, index] = key.split(':');
  assert.ok(readings[id]?.[index], key);
}
const statuses = (id, i) => Array.from(moodRows(id, i, readings[id][i]), r => r[0]);
assert.deepEqual(statuses('50a',0), Array(2).fill('Catatan K-Center ⑥'));
assert.deepEqual(statuses('50a',1), Array(2).fill('Belum terkonfirmasi'));
assert.deepEqual(statuses('50a',2), Array(2).fill('Dilarang pada fungsi ini'));
assert.deepEqual(statuses('22a',1), Array(2).fill('Belum terkonfirmasi'));
assert.deepEqual(statuses('55a',2), ['Contoh K-Center','Belum terkonfirmasi']);
assert.deepEqual(statuses('46b',1), Array(2).fill('Belum terkonfirmasi'));
assert.equal(statuses('47b',2)[1], 'Contoh K-Center');
assert.equal(statuses('44b',2)[0], 'Disebut di K-Center');
console.log('126 kartu, ' + count + ' penggunaan diperiksa.');
