'use strict';
const assert = require('node:assert/strict');
const { TYPES, TYPE_CHART, getMultiplier, PATTERNS, shuffle, generateQuestion, checkAnswer } = require('./app.js');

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

function makeRand(firstValue, fallback) {
  let used = false;
  return () => {
    if (!used) {
      used = true;
      return firstValue;
    }
    return (fallback || Math.random)();
  };
}

test('PATTERNS has exactly 3 patterns with matches functions', () => {
  assert.equal(PATTERNS.length, 3);
  PATTERNS.forEach((p) => {
    assert.equal(typeof p.id, 'string');
    assert.equal(typeof p.text, 'string');
    assert.equal(typeof p.matches, 'function');
  });
});

test('PATTERNS matches functions correctly classify all six possible multipliers', () => {
  const superPattern = PATTERNS.find((p) => p.id === 'super');
  const normalPattern = PATTERNS.find((p) => p.id === 'normal');
  const notVeryPattern = PATTERNS.find((p) => p.id === 'notvery');

  assert.equal(superPattern.matches(4), true);
  assert.equal(superPattern.matches(2), true);
  assert.equal(superPattern.matches(1), false);
  assert.equal(superPattern.matches(0.5), false);
  assert.equal(superPattern.matches(0.25), false);
  assert.equal(superPattern.matches(0), false);

  assert.equal(normalPattern.matches(1), true);
  assert.equal(normalPattern.matches(2), false);
  assert.equal(normalPattern.matches(0.5), false);

  assert.equal(notVeryPattern.matches(0.5), true);
  assert.equal(notVeryPattern.matches(0.25), true);
  assert.equal(notVeryPattern.matches(0), true);
  assert.equal(notVeryPattern.matches(1), false);
  assert.equal(notVeryPattern.matches(2), false);
});

test('shuffle returns all original elements exactly once', () => {
  const result = shuffle(TYPES, Math.random);
  assert.equal(result.length, TYPES.length);
  assert.deepEqual([...result].sort(), [...TYPES].sort());
});

test('generateQuestion picks 1 defend type when rand() first call < 0.5', () => {
  const q = generateQuestion(makeRand(0.1));
  assert.equal(q.defendTypes.length, 1);
  assert.ok(TYPES.includes(q.defendTypes[0]));
});

test('generateQuestion picks 2 unique defend types when rand() first call >= 0.5', () => {
  const q = generateQuestion(makeRand(0.9));
  assert.equal(q.defendTypes.length, 2);
  assert.notEqual(q.defendTypes[0], q.defendTypes[1]);
  q.defendTypes.forEach((t) => assert.ok(TYPES.includes(t)));
});

test('generateQuestion forces 1 defend type when forcedTypeCount is 1, ignoring the count-decision rand() call', () => {
  const q = generateQuestion(makeRand(0.9), 1);
  assert.equal(q.defendTypes.length, 1);
  assert.ok(TYPES.includes(q.defendTypes[0]));
});

test('generateQuestion forces 2 defend types when forcedTypeCount is 2, ignoring the count-decision rand() call', () => {
  const q = generateQuestion(makeRand(0.1), 2);
  assert.equal(q.defendTypes.length, 2);
  assert.notEqual(q.defendTypes[0], q.defendTypes[1]);
});

test('generateQuestion returns a key formatted as sorted-defendTypes|patternId', () => {
  const q = generateQuestion(makeRand(0.9), 2);
  const expectedKey = `${[...q.defendTypes].sort().join('+')}|${q.pattern.id}`;
  assert.equal(q.key, expectedKey);
});

test('generateQuestion avoids a key in excludedKeys when an allowed alternative exists', () => {
  const excluded = new Set();
  TYPES.forEach((type) => {
    PATTERNS.forEach((pattern) => {
      excluded.add(`${type}|${pattern.id}`);
    });
  });
  excluded.delete('ノーマル|super');

  const q = generateQuestion(Math.random, 1, excluded);
  assert.equal(q.key, 'ノーマル|super');
});

test('generateQuestion falls back to returning a question even if excludedKeys covers every possibility (no infinite loop)', () => {
  const excluded = new Set();
  TYPES.forEach((type) => {
    PATTERNS.forEach((pattern) => {
      excluded.add(`${type}|${pattern.id}`);
    });
  });

  const q = generateQuestion(Math.random, 1, excluded);
  assert.equal(q.defendTypes.length, 1);
  assert.ok(TYPES.includes(q.defendTypes[0]));
});

test('generateQuestion picks a pattern from PATTERNS', () => {
  const q = generateQuestion(Math.random);
  assert.ok(PATTERNS.includes(q.pattern));
});

test('generateQuestion multiplierMap matches getMultiplier for every type', () => {
  const q = generateQuestion(Math.random);
  TYPES.forEach((t) => {
    assert.equal(q.multiplierMap[t], getMultiplier(t, q.defendTypes));
  });
});

test('generateQuestion correctTypes is exactly the set matching the pattern', () => {
  const q = generateQuestion(Math.random);
  const expected = TYPES.filter((t) => q.pattern.matches(q.multiplierMap[t])).sort();
  assert.deepEqual([...q.correctTypes].sort(), expected);
});

test('checkAnswer returns true for exact match regardless of order', () => {
  assert.equal(checkAnswer(['みず', 'でんき'], ['でんき', 'みず']), true);
});

test('checkAnswer returns true when both sides are empty', () => {
  assert.equal(checkAnswer([], []), true);
});

test('checkAnswer returns false when selected is missing a correct type', () => {
  assert.equal(checkAnswer(['みず'], ['みず', 'でんき']), false);
});

test('checkAnswer returns false when selected has an extra type', () => {
  assert.equal(checkAnswer(['みず', 'でんき', 'くさ'], ['みず', 'でんき']), false);
});

test('checkAnswer ignores duplicate entries in selected', () => {
  assert.equal(checkAnswer(['みず', 'みず'], ['みず']), true);
});

if (failed > 0) {
  console.error(`\n${failed} test(s) failed, ${passed} passed.`);
  process.exit(1);
} else {
  console.log(`\nAll ${passed} tests passed.`);
}
