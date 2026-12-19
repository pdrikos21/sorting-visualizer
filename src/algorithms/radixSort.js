import { createRecorder } from './recorder.js';

const PLACE_NAMES = { 1: 'ones', 10: 'tens', 100: 'hundreds', 1000: 'thousands' };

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
    rec.note('radix', { message: `Negative values: shift every key by ${-offset} so the smallest is 0`, line: 1 });
  }

  for (let place = 1; place <= maxKey; place *= 10) {
    const placeName = PLACE_NAMES[place] ?? `${place}s`;
    const digitOf = (value) => Math.floor((value - offset) / place) % 10;
    rec.note('radix', { message: `New pass: sort by the ${placeName} digit`, line: 2 });

    // 1) Count how many keys have each digit 0..9.
    const count = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
      const digit = digitOf(a[i]);
      count[digit] += 1;
      rec.note('radix', { active: [i], message: `${a[i]}: ${placeName} digit is ${digit}`, line: 3 });
    }

    // 2) Prefix sums turn the counts into end positions.
    for (let d = 1; d < 10; d++) count[d] += count[d - 1];
    rec.note('radix', { message: 'Prefix sums: each digit now knows where its group ends', line: 4 });

    // 3) Right to left into the output keeps the previous passes' order (stable).
    const output = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
      const digit = digitOf(a[i]);
      count[digit] -= 1;
      output[count[digit]] = a[i];
      rec.note('radix', {
        active: [i],
        message: `Put ${a[i]} in the digit-${digit} group at output position ${count[digit]}`,
        line: 5,
      });
    }

    // 4) Copy back: the array is now sorted by all digits seen so far.
    output.forEach((value, index) => {
      rec.write(index, value, { message: `Copy ${value} back to index ${index}`, line: 6 });
    });
  }

  rec.complete();
  return rec.frames;
}