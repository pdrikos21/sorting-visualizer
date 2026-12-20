import { createRecorder, msg } from './recorder.js';

// Selection Sort with the standard swap (not stable).
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function selectionSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();

  for (let i = 0; i < n - 1; i++) {
    let min = i;
    rec.select([i], { message: msg('msg.selectionStart', { pass: i + 1, value: a[i] }), line: 2 });

    // Scan the unsorted part; the current minimum stays highlighted (purple).
    for (let j = i + 1; j < n; j++) {
      rec.compare([j], {
        message: msg('msg.compareMin', { value: a[j], min: a[min] }),
        line: 4,
        marked: [min],
      });

      if (a[j] < a[min]) {
        min = j;
        rec.select([min], { message: msg('msg.newMin', { value: a[min] }), line: 5 });
      }
    }

    // Move the minimum to the front of the unsorted part (no self-swap).
    if (min !== i) {
      rec.swap(i, min, { message: msg('msg.swap', { a: a[i], b: a[min] }), line: 6 });
    }

    rec.mark([i], { message: msg('msg.final', { value: a[i] }), line: 7 });
  }

  rec.complete();
  return rec.frames;
}