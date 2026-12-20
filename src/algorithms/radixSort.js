import { createRecorder, msg } from './recorder.js';

// Digit place names are translated: msg.place.1 = "ones", msg.place.10 = "tens" ...
const PLACES = [1, 10, 100, 1000];

// LSD Radix Sort, base 10. One stable counting pass per digit, from the
// least significant digit to the most significant one. No key comparisons.
// Negative numbers are handled by shifting all keys so the smallest is 0.
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function radixSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();
  if (n === 0) {
    rec.complete();
    return rec.frames;
  }

  // Offset only when negatives exist, so the digits shown match the real numbers.
  const offset = Math.min(0, ...a);
  const maxKey = Math.max(...a) - offset;
  if (offset < 0) {
    rec.note('radix', { message: msg('msg.radixShift', { shift: -offset }), line: 1 });
  }

  for (let placeValue = 1; placeValue <= maxKey; placeValue *= 10) {
    const place = PLACES.includes(placeValue) ? msg(`msg.place.${placeValue}`) : msg('msg.place.other', { value: placeValue });
    const digitOf = (value) => Math.floor((value - offset) / placeValue) % 10;
    rec.note('radix', { message: msg('msg.radixPass', { place }), line: 2 });

    // 1) Count how many keys have each digit 0..9.
    const count = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
      const digit = digitOf(a[i]);
      count[digit] += 1;
      rec.note('radix', { active: [i], message: msg('msg.radixDigit', { value: a[i], place, digit }), line: 3 });
    }

    // 2) Prefix sums turn the counts into end positions.
    for (let d = 1; d < 10; d++) count[d] += count[d - 1];
    rec.note('radix', { message: msg('msg.radixPrefix'), line: 4 });

    // 3) Right to left into the output keeps the previous passes' order (stable).
    const output = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
      const digit = digitOf(a[i]);
      count[digit] -= 1;
      output[count[digit]] = a[i];
      rec.note('radix', {
        active: [i],
        message: msg('msg.radixPlace', { value: a[i], digit, position: count[digit] }),
        line: 5,
      });
    }

    // 4) Copy back: the array is now sorted by all digits seen so far.
    output.forEach((value, index) => {
      rec.write(index, value, { message: msg('msg.copyBack', { value, index }), line: 6 });
    });
  }

  rec.complete();
  return rec.frames;
}