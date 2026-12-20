import { createRecorder, msg } from './recorder.js';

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
      rec.compare([j, j + 1], { message: msg('msg.compare', { a: a[j], b: a[j + 1] }), line: 4 });

      // Strict ">" keeps equal keys in place, so the sort stays stable.
      if (a[j] > a[j + 1]) {
        rec.swap(j, j + 1, { message: msg('msg.swap', { a: a[j], b: a[j + 1] }), line: 5 });
        swapped = true;
      }
    }

    // After each pass the largest unsorted value has bubbled to the end.
    const last = n - 1 - pass;
    rec.mark([last], { message: msg('msg.final', { value: a[last] }), line: 6 });

    if (!swapped) {
      rec.complete(msg('msg.earlyExitPass'), 7);
      return rec.frames;
    }
  }

  rec.complete();
  return rec.frames;
}