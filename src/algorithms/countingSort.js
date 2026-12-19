import { createRecorder } from './recorder.js';

// Counting Sort (stable version with prefix sums and an output buffer).
// It never compares two keys with each other: it counts how often each value appears.
// The min/max scan that sizes the count array is not counted as sorting comparisons.
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function countingSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();
  if (n === 0) {
    rec.complete();
    return rec.frames;
  }

  const min = Math.min(...a);
  const max = Math.max(...a);
  rec.note('count', { message: `Keys range from ${min} to ${max}: ${max - min + 1} counters`, line: 1 });

  // 1) Count every value.
  const count = new Array(max - min + 1).fill(0);
  for (let i = 0; i < n; i++) {
    count[a[i] - min] += 1;
    rec.note('count', { active: [i], message: `Count ${a[i]}: seen ${count[a[i] - min]} time(s)`, line: 2 });
  }

  // 2) Prefix sums: count[k] = how many values are <= min + k (= end position of that value).
  for (let k = 1; k < count.length; k++) {
    count[k] += count[k - 1];
  }
  rec.note('count', { message: 'Prefix sums: each counter now tells where its value ends in the output', line: 3 });

  // 3) Place values into the output, right to left, which keeps equal keys in order (stable).
  const output = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const value = a[i];
    count[value - min] -= 1;
    const position = count[value - min];
    output[position] = value;
    rec.note('count', { active: [i], message: `Place ${value} at output position ${position}`, line: 6 });
  }

  // 4) Copy the output back into the main array: 1 write per element.
  output.forEach((value, index) => {
    rec.write(index, value, { message: `Copy ${value} back to index ${index}`, line: 7 });
  });

  rec.complete();
  return rec.frames;
}