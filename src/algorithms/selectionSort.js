import { createRecorder } from './recorder.js';

// Selection Sort with the standard swap (not stable).
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function selectionSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();

  for (let i = 0; i < n - 1; i++) {
    let min = i;
    rec.select([i], { message: `Start pass ${i + 1}: current minimum is ${a[i]}`, line: 2 });

    // Scan the unsorted part; the current minimum stays highlighted (purple).
    for (let j = i + 1; j < n; j++) {
      rec.compare([j], {
        message: `Compare ${a[j]} with current minimum ${a[min]}`,
        line: 4,
        marked: [min],
      });

      if (a[j] < a[min]) {
        min = j;
        rec.select([min], { message: `New minimum: ${a[min]}`, line: 5 });
      }
    }

    // Move the minimum to the front of the unsorted part (no self-swap).
    if (min !== i) {
      rec.swap(i, min, { message: `Swap ${a[i]} and ${a[min]}`, line: 6 });
    }

    rec.mark([i], { message: `${a[i]} is in its final position`, line: 7 });
  }

  rec.complete();
  return rec.frames;
}