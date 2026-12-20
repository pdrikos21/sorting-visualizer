import { createRecorder, msg } from './recorder.js';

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
    rec.select([i], { message: msg('msg.takeKey', { key, index: i }), line: 2 });

    // The "hole" (j + 1) is where the key will land; it is shown in purple.
    while (j >= 0) {
      rec.compare([j], { message: msg('msg.compareKey', { value: a[j], key }), line: 3, marked: [j + 1] });

      // Stop on "<=" so equal keys are never moved past each other (stable).
      if (a[j] <= key) break;

      rec.write(j + 1, a[j], { message: msg('msg.shiftRight', { value: a[j], index: j + 1 }), line: 4 });
      j -= 1;
    }

    if (j + 1 !== i) {
      rec.write(j + 1, key, { message: msg('msg.insertKey', { key, index: j + 1 }), line: 6 });
    } else {
      rec.select([i], { message: msg('msg.keyInPlace', { key }), line: 6 });
    }
  }

  rec.complete();
  return rec.frames;
}