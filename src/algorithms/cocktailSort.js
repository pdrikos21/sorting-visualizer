import { createRecorder, msg } from './recorder.js';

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
      rec.compare([j, j + 1], { message: msg('msg.compareForward', { a: a[j], b: a[j + 1] }), line: 4 });
      if (a[j] > a[j + 1]) {
        rec.swap(j, j + 1, { message: msg('msg.swap', { a: a[j], b: a[j + 1] }), line: 4 });
        swapped = true;
      }
    }
    rec.mark([end], { message: msg('msg.finalRight', { value: a[end] }), line: 5 });
    end -= 1;
    if (!swapped) {
      rec.complete(msg('msg.earlyExitSweep'), 6);
      return rec.frames;
    }

    // Backward sweep: the smallest value of the range moves to "start".
    rec.setRange(start, end);
    swapped = false;
    for (let j = end - 1; j >= start; j--) {
      rec.compare([j, j + 1], { message: msg('msg.compareBackward', { a: a[j], b: a[j + 1] }), line: 8 });
      if (a[j] > a[j + 1]) {
        rec.swap(j, j + 1, { message: msg('msg.swap', { a: a[j], b: a[j + 1] }), line: 8 });
        swapped = true;
      }
    }
    rec.mark([start], { message: msg('msg.finalLeft', { value: a[start] }), line: 9 });
    start += 1;
    if (!swapped) {
      rec.complete(msg('msg.earlyExitSweep'), 10);
      return rec.frames;
    }
  }

  rec.complete();
  return rec.frames;
}