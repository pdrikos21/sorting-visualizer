import { createRecorder } from './recorder.js';

// Heap Sort with an iterative sift-down on a max heap stored in the array.
// Children of index i live at 2i + 1 and 2i + 2. Not stable.
// Pseudocode line numbers match src/data/algorithmInfo.json.
export function heapSort(input) {
  const rec = createRecorder(input);
  const a = rec.values;
  const n = a.length;

  // Push a[root] down until both children are smaller (heap of "size" elements).
  function siftDown(root, size) {
    while (2 * root + 1 < size) {
      let child = 2 * root + 1;

      if (child + 1 < size) {
        rec.compare([child, child + 1], {
          message: `Compare children ${a[child]} and ${a[child + 1]} of ${a[root]}`,
          line: 7,
          marked: [root],
        });
        if (a[child + 1] > a[child]) child += 1;
      }

      rec.compare([root, child], { message: `Compare parent ${a[root]} with larger child ${a[child]}`, line: 8 });
      if (a[root] >= a[child]) return;

      rec.swap(root, child, { message: `Swap parent ${a[root]} with child ${a[child]}`, line: 9 });
      root = child;
    }
  }

  rec.initial();

  if (n > 1) {
    // Phase 1: build a max heap from the bottom internal node up to the root.
    rec.setRange(0, n - 1);
    rec.note('heapify', { message: 'Build a max heap: every parent must be >= its children', line: 1 });
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      siftDown(i, n);
    }

    // Phase 2: move the maximum (root) to the end and repair the smaller heap.
    for (let end = n - 1; end > 0; end--) {
      rec.setRange(0, end);
      rec.swap(0, end, { message: `Move the maximum ${a[0]} to index ${end}`, line: 3 });
      rec.mark([end], { message: `${a[end]} is in its final position`, line: 3 });
      rec.setRange(0, end - 1);
      siftDown(0, end);
    }
  }

  rec.complete();
  return rec.frames;
}