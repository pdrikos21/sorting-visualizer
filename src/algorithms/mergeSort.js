import { createRecorder } from './recorder.js';

// Top-down Merge Sort with an auxiliary buffer (stable: ties take the LEFT element first).
// During a merge the main array is only read; the merged result is collected in the
// buffer and then copied back (1 write per element), exactly as the frames show.
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function mergeSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;

  function sortRange(lo, hi) {
    if (lo >= hi) return; // 0 or 1 element: already sorted

    const mid = Math.floor((lo + hi) / 2);
    rec.setRange(lo, hi);
    rec.note('split', { message: `Split [${lo}..${hi}] into [${lo}..${mid}] and [${mid + 1}..${hi}]`, line: 3 });

    sortRange(lo, mid);
    sortRange(mid + 1, hi);
    merge(lo, mid, hi);
  }

  function merge(lo, mid, hi) {
    rec.setRange(lo, hi);
    rec.note('merge', { message: `Merge sorted halves [${lo}..${mid}] and [${mid + 1}..${hi}]`, line: 5 });

    const buffer = [];
    let i = lo;
    let j = mid + 1;

    while (i <= mid && j <= hi) {
      const takeLeft = a[i] <= a[j]; // "<=" keeps equal keys in their original order
      rec.compare([i, j], {
        message: `Compare ${a[i]} and ${a[j]}: take ${takeLeft ? a[i] : a[j]} into the buffer`,
        line: takeLeft ? 7 : 8,
      });
      buffer.push(takeLeft ? a[i++] : a[j++]);
    }

    // One side is exhausted: the rest of the other side is already in order.
    while (i <= mid) buffer.push(a[i++]);
    while (j <= hi) buffer.push(a[j++]);

    buffer.forEach((value, offset) => {
      rec.write(lo + offset, value, { message: `Copy ${value} from the buffer back to index ${lo + offset}`, line: 10 });
    });
  }

  rec.initial();
  sortRange(0, a.length - 1);
  rec.complete();
  return rec.frames;
}