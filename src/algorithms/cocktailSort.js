import { createRecorder } from './recorder.js';

// Cocktail Shaker Sort: Bubble Sort that sweeps left-to-right, then right-to-left.
// Stable, with early exit. Pseudocode line numbers match src/data/algorithmInfo.json.
export function cocktailSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  let start = 0;
  let end = a.length - 1;

  rec.initial();

  while (start < end) {
    rec.setRange(start, end);

    // Forward sweep: the largest value of the range moves to "end".
    let swapped = false;
    for (let j = start; j < end; j++) {
      rec.compare([j, j + 1], { message: `Forward: compare ${a[j]} and ${a[j + 1]}`, line: 4 });
      if (a[j] > a[j + 1]) {
        rec.swap(j, j + 1, { message: `Swap ${a[j]} and ${a[j + 1]}`, line: 4 });
        swapped = true;
      }
    }
    rec.mark([end], { message: `${a[end]} is in its final position (right side)`, line: 5 });
    end -= 1;
    if (!swapped) {
      rec.complete('No swaps in this sweep: the array is sorted (early exit)', 6);
      return rec.frames;
    }

    // Backward sweep: the smallest value of the range moves to "start".
    rec.setRange(start, end);
    swapped = false;
    for (let j = end - 1; j >= start; j--) {
      rec.compare([j, j + 1], { message: `Backward: compare ${a[j]} and ${a[j + 1]}`, line: 8 });
      if (a[j] > a[j + 1]) {
        rec.swap(j, j + 1, { message: `Swap ${a[j]} and ${a[j + 1]}`, line: 8 });
        swapped = true;
      }
    }
    rec.mark([start], { message: `${a[start]} is in its final position (left side)`, line: 9 });
    start += 1;
    if (!swapped) {
      rec.complete('No swaps in this sweep: the array is sorted (early exit)', 10);
      return rec.frames;
    }
  }

  rec.complete();
  return rec.frames;
}