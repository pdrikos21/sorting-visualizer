import { createRecorder } from './recorder.js';

// Insertion Sort with shifts (stable).
// The sorted prefix is NOT finalized: later keys can still move into it.
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function insertionSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    rec.select([i], { message: `Take key ${key} from index ${i}`, line: 2 });

    // The "hole" (j + 1) is where the key will land; it is shown in purple.
    while (j >= 0) {
      rec.compare([j], { message: `Compare ${a[j]} with key ${key}`, line: 3, marked: [j + 1] });

      // Stop on "<=" so equal keys are never moved past each other (stable).
      if (a[j] <= key) break;

      rec.write(j + 1, a[j], { message: `Shift ${a[j]} right to index ${j + 1}`, line: 4 });
      j -= 1;
    }

    if (j + 1 !== i) {
      rec.write(j + 1, key, { message: `Insert key ${key} at index ${j + 1}`, line: 6 });
    } else {
      rec.select([i], { message: `Key ${key} is already in place`, line: 6 });
    }
  }

  rec.complete();
  return rec.frames;
}