'use strict';
const assert = require('node:assert/strict');
const { TYPES, TYPE_CHART, getMultiplier } = require('./app.js');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL: ${name}`);
    console.error(err);
  }
}

test('TYPES has exactly 18 unique type names', () => {
  assert.equal(TYPES.length, 18);
  assert.equal(new Set(TYPES).size, 18);
});

test('TYPE_CHART has an entry for every attack/defend type pair', () => {
  TYPES.forEach((attack) => {
    TYPES.forEach((defend) => {
      const value = TYPE_CHART[attack][defend];
      assert.ok(
        [0, 0.5, 1, 2].includes(value),
        `TYPE_CHART[${attack}][${defend}] should be 0, 0.5, 1 or 2 but was ${value}`
      );
    });
  });
});

test('getMultiplier returns 1 for single neutral matchup (normal vs normal)', () => {
  assert.equal(getMultiplier('ノーマル', ['ノーマル']), 1);
});

test('getMultiplier returns known super-effective single matchup (fire vs grass)', () => {
  assert.equal(getMultiplier('ほのお', ['くさ']), 2);
});

test('getMultiplier returns known immunity single matchup (electric vs ground)', () => {
  assert.equal(getMultiplier('でんき', ['じめん']), 0);
});

test('getMultiplier multiplies two defend types (fire vs bug+grass = 2*2=4)', () => {
  assert.equal(getMultiplier('ほのお', ['むし', 'くさ']), 4);
});

test('getMultiplier multiplies two defend types to zero when one is immune (ground vs flying+rock)', () => {
  assert.equal(getMultiplier('じめん', ['ひこう', 'いわ']), 0);
});

test('getMultiplier multiplies two resisted defend types (grass vs fire+dragon = 0.5*0.5=0.25)', () => {
  assert.equal(getMultiplier('くさ', ['ほのお', 'ドラゴン']), 0.25);
});

if (failed > 0) {
  console.error(`\n${failed} test(s) failed, ${passed} passed.`);
  process.exit(1);
} else {
  console.log(`\nAll ${passed} tests passed.`);
}
