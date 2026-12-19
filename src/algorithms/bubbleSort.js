import { createRecorder } from './recorder.js';

// Bubble Sort with early exit.
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function bubbleSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();

  for (let pass = 0; pass < n - 1; pass++) {
    let swapped = false;

    for (let j = 0; j < n - 1 - pass; j++) {
      rec.compare([j, j + 1], { message: `Compare ${a[j]} and ${a[j + 1]}`, line: 4 });

      // Strict ">" keeps equal keys in place, so the sort stays stable.
      if (a[j] > a[j + 1]) {
        rec.swap(j, j + 1, { message: `Swap ${a[j]} and ${a[j + 1]}`, line: 5 });
        swapped = true;
      }
    }

    // After each pass the largest unsorted value has bubbled to the end.
    const last = n - 1 - pass;
    rec.mark([last], { message: `${a[last]} is in its final position`, line: 6 });

    if (!swapped) {
      rec.complete('No swaps in this pass: the array is sorted (early exit)', 7);
      return rec.frames;
    }
  }

  rec.complete();
  return rec.frames;
}