import { createRecorder } from './recorder.js';

// Quick Sort, in place, Lomuto partition (pivot = last element of the range).
// Not stable. Pseudocode line numbers match src/data/algorithmInfo.json.
export function quickSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;

  function sortRange(lo, hi) {
    if (lo > hi) return;
    rec.setRange(lo, hi);

    // A single element is trivially in its final position.
    if (lo === hi) {
      rec.mark([lo], { message: `${a[lo]} is alone in its range: final position`, line: 2 });
      return;
    }

    const pivot = a[hi];
    rec.note('pivot', { active: [hi], message: `Partition [${lo}..${hi}] around pivot ${pivot}`, line: 3 });

    // i = boundary: everything left of i is smaller than the pivot.
    let i = lo;
    for (let j = lo; j < hi; j++) {
      rec.compare([j], { message: `Compare ${a[j]} with pivot ${pivot}`, line: 5, marked: [hi] });
      if (a[j] < pivot) {
        rec.swap(i, j, {
          message: `${a[j]} < ${pivot}: swap it into the "smaller" side at index ${i}`,
          line: 6,
          marked: [hi],
        });
        i += 1;
      }
    }

    // Put the pivot between the two sides: that is its final position.
    rec.swap(i, hi, { message: `Move pivot ${pivot} to index ${i}`, line: 7 });
    rec.mark([i], { message: `Pivot ${pivot} is in its final position`, line: 7 });

    sortRange(lo, i - 1);
    sortRange(i + 1, hi);
  }

  rec.initial();
  sortRange(0, a.length - 1);
  rec.complete();
  return rec.frames;
}