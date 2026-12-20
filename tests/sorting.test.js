// Unit tests for the pure sorting engine (Node built-in test runner, no libraries).
// Run with: npm test
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { ALGORITHMS, generateArray } from '../src/algorithms/index.js';

const CASES = {
  empty: [],
  single: [7],
  sorted: [1, 2, 3, 4, 5, 6],
  reversed: [9, 7, 5, 3, 1],
  random: [42, 18, 75, 30, 18, 99, 3, 61],
  duplicates: [5, 1, 5, 3, 1, 5],
  allEqual: [4, 4, 4, 4],
  negatives: [3, -2, 0, -7, 8, -2],
};

const byNumber = (a, b) => a - b;

for (const [id, sort] of Object.entries(ALGORITHMS)) {
  describe(id, () => {
    for (const [caseName, input] of Object.entries(CASES)) {
      test(`sorts ${caseName} input`, () => {
        const original = [...input];
        const frames = sort(input);
        const first = frames[0];
        const last = frames.at(-1);

        // Input is never mutated.
        assert.deepEqual(input, original);

        // Frame list starts with "initial" and ends with "complete".
        assert.equal(first.operation, 'initial');
        assert.deepEqual(first.values, original);
        assert.equal(last.operation, 'complete');

        // Result is non-decreasing and has the same multiset as the input.
        assert.deepEqual(last.values, [...original].sort(byNumber));

        // Every index is finalized in the last frame.
        assert.deepEqual(last.finalizedIndices, original.map((_, i) => i));

        // Cumulative counters never decrease.
        for (let k = 1; k < frames.length; k++) {
          for (const key of ['comparisons', 'swaps', 'writes']) {
            assert.ok(frames[k][key] >= frames[k - 1][key], `${key} decreased at frame ${k}`);
          }
        }
      });
    }

    test('frames are independent snapshots', () => {
      const frames = sort([5, 4, 3, 2, 1]);
      const copy = structuredClone(frames);
      // Mutating one frame must not affect any other frame.
      frames[0].values[0] = 999;
      frames[0].finalizedIndices.push(999);
      assert.deepEqual(frames.slice(1), copy.slice(1));
      // No two frames share the same values array.
      const refs = new Set(frames.map((frame) => frame.values));
      assert.equal(refs.size, frames.length);
    });
  });
}

describe('expected counters on [3, 2, 1]', () => {
  const lastOf = (id, input) => ALGORITHMS[id](input).at(-1);
  const counts = ({ comparisons, swaps, writes }) => ({ comparisons, swaps, writes });

  test('bubble', () => {
    assert.deepEqual(counts(lastOf('bubble', [3, 2, 1])), { comparisons: 3, swaps: 3, writes: 6 });
  });
  test('bubble early exit on sorted input', () => {
    assert.deepEqual(counts(lastOf('bubble', [1, 2, 3])), { comparisons: 2, swaps: 0, writes: 0 });
  });
  test('selection', () => {
    assert.deepEqual(counts(lastOf('selection', [3, 2, 1])), { comparisons: 3, swaps: 1, writes: 2 });
  });
  test('insertion', () => {
    assert.deepEqual(counts(lastOf('insertion', [3, 2, 1])), { comparisons: 3, swaps: 0, writes: 5 });
  });
  test('insertion on sorted input', () => {
    assert.deepEqual(counts(lastOf('insertion', [1, 2, 3])), { comparisons: 2, swaps: 0, writes: 0 });
  });
  test('cocktail', () => {
    assert.deepEqual(counts(lastOf('cocktail', [3, 2, 1])), { comparisons: 3, swaps: 3, writes: 6 });
  });
  test('shell', () => {
    assert.deepEqual(counts(lastOf('shell', [3, 2, 1])), { comparisons: 3, swaps: 0, writes: 5 });
  });
  test('merge: comparisons while merging, one write per copied element', () => {
    assert.deepEqual(counts(lastOf('merge', [3, 2, 1])), { comparisons: 2, swaps: 0, writes: 5 });
  });
  test('quick: no self-swaps are counted', () => {
    assert.deepEqual(counts(lastOf('quick', [3, 2, 1])), { comparisons: 3, swaps: 1, writes: 2 });
  });
  test('heap', () => {
    assert.deepEqual(counts(lastOf('heap', [3, 2, 1])), { comparisons: 3, swaps: 3, writes: 6 });
  });
  test('counting and radix make zero key comparisons', () => {
    assert.deepEqual(counts(lastOf('counting', [3, 2, 1])), { comparisons: 0, swaps: 0, writes: 3 });
    assert.deepEqual(counts(lastOf('radix', [3, 2, 1])), { comparisons: 0, swaps: 0, writes: 3 });
  });
});

describe('randomized check', () => {
  // Deterministic pseudo-random generator so failures are reproducible.
  function seeded(seed) {
    let state = seed;
    return () => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    };
  }

  for (const [id, sort] of Object.entries(ALGORITHMS)) {
    test(`${id} sorts 200 random arrays (with negatives and duplicates)`, () => {
      const random = seeded(42);
      for (let run = 0; run < 200; run++) {
        const size = Math.floor(random() * 40);
        const input = generateArray(size, -150, 150, random);
        assert.deepEqual(sort(input).at(-1).values, [...input].sort(byNumber));
      }
    });
  }
});

describe('generateArray', () => {
  test('has the requested size and values in [10, 100]', () => {
    const values = generateArray(60);
    assert.equal(values.length, 60);
    assert.ok(values.every((v) => Number.isInteger(v) && v >= 10 && v <= 100));
  });
  test('uses the injected random source', () => {
    assert.deepEqual(generateArray(3, 10, 100, () => 0), [10, 10, 10]);
    assert.deepEqual(generateArray(2, 10, 100, () => 0.9999), [100, 100]);
  });
});

describe('translations', async () => {
  const { readFileSync } = await import('node:fs');
  const { DICTIONARY_KEYS, translate } = await import('../src/i18n/index.js');
  const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
  const algorithmInfo = readJson('../src/data/algorithmInfo.json');
  const guide = readJson('../src/data/guide.json');
  const greek = /[\u0370-\u03FF]/; // Greek letters: also catches a broken file encoding

  test('English and Greek have exactly the same keys', () => {
    assert.deepEqual([...DICTIONARY_KEYS.el].sort(), [...DICTIONARY_KEYS.en].sort());
  });

  test('every message and operation of every algorithm is translated', () => {
    const inputs = [[], [7], [5, 1, 4, 1, 9, 2, 6], [3, -2, 0, -7, 8, -2], [12, 1500, 7, 340]];
    const keysOf = (message) => [message.key, ...Object.values(message.params ?? {}).filter((p) => p?.key).map((p) => p.key)];
    for (const [id, sort] of Object.entries(ALGORITHMS)) {
      for (const input of inputs) {
        for (const frame of sort(input)) {
          for (const key of [...keysOf(frame.message), `op.${frame.operation}`]) {
            assert.ok(DICTIONARY_KEYS.en.includes(key), `${id}: missing en ${key}`);
            assert.ok(DICTIONARY_KEYS.el.includes(key), `${id}: missing el ${key}`);
          }
        }
      }
    }
  });

  test('messages are filled in, including nested ones', () => {
    const frames = ALGORITHMS.radix([25, 3, 108]);
    const pass = frames.find((f) => f.message.key === 'msg.radixPass');
    assert.equal(translate('en', pass.message.key, pass.message.params), 'New pass: sort by the ones digit');
    assert.match(translate('el', pass.message.key, pass.message.params), /μονάδων/);
  });

  test('algorithm texts are written in both languages', () => {
    for (const [id, info] of Object.entries(algorithmInfo)) {
      for (const field of ['idea', 'description', 'whenToUse']) {
        assert.ok(info[field].en, `${id}.${field} en`);
        assert.match(info[field].el, greek, `${id}.${field} el`);
      }
      assert.equal(info.steps.el.length, info.steps.en.length, `${id}.steps`);
    }
  });

  test('guide texts are written in both languages', () => {
    const texts = [
      ...Object.values(guide.categories).flatMap((c) => [c.label, c.description]),
      ...guide.colors.flatMap((c) => [c.label, c.meaning]),
      ...guide.concepts.flatMap((c) => [c.term, c.definition]),
    ];
    for (const text of texts) assert.match(text.el, greek, text.en);
    assert.equal(guide.howToUse.el.length, guide.howToUse.en.length);
    assert.equal(guide.experiments.el.length, guide.experiments.en.length);
  });
});