import { createRecorder } from './recorder.js';

// Shell Sort with Shell's original gaps (n/2, n/4, ..., 1).
// Each gap runs a gapped insertion sort; the last pass (gap 1) is plain insertion sort.
// Not stable. Pseudocode line numbers match src/data/algorithmInfo.json.
export function shellSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  rec.initial();

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    rec.note('gap', { message: `New gap: ${gap} (compare elements ${gap} positions apart)`, line: 2 });

    for (let i = gap; i < n; i++) {
      const key = a[i];
      let j = i;
      rec.select([i], { message: `Gap ${gap}: take key ${key} from index ${i}`, line: 4 });

      // The hole (j) is shown in purple while larger values shift right by "gap".
      while (j >= gap) {
        rec.compare([j - gap], {
          message: `Compare ${a[j - gap]} with key ${key} (gap ${gap})`,
          line: 5,
          marked: [j],
        });
        if (a[j - gap] <= key) break;

        rec.write(j, a[j - gap], { message: `Shift ${a[j - gap]} from index ${j - gap} to ${j}`, line: 6 });
        j -= gap;
      }

      if (j !== i) {
        rec.write(j, key, { message: `Insert key ${key} at index ${j}`, line: 8 });
      }
    }
  }

  rec.complete();
  return rec.frames;
}