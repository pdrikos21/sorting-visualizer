import { createRecorder, msg } from './recorder.js';

// Shell Sort with Shell's original gaps (n/2, n/4, ..., 1).
// Each gap runs a gapped insertion sort; the last pass (gap 1) is plain insertion sort.
// Not stable. Pseudocode line numbers match src/data/algorithmInfo.json.
export function shellSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    rec.note('gap', { message: msg('msg.shellGap', { gap }), line: 2 });

    for (let i = gap; i < n; i++) {
      const key = a[i];
      let j = i;
      rec.select([i], { message: msg('msg.shellTakeKey', { gap, key, index: i }), line: 4 });

      // The hole (j) is shown in purple while larger values shift right by "gap".
      while (j >= gap) {
        rec.compare([j - gap], {
          message: msg('msg.shellCompare', { value: a[j - gap], key, gap }),
          line: 5,
          marked: [j],
        });
        if (a[j - gap] <= key) break;

        rec.write(j, a[j - gap], { message: msg('msg.shellShift', { value: a[j - gap], from: j - gap, to: j }), line: 6 });
        j -= gap;
      }

      if (j !== i) {
        rec.write(j, key, { message: msg('msg.insertKey', { key, index: j }), line: 8 });
      }
    }
  }

  rec.complete();
  return rec.frames;
}