import { bubbleSort } from './bubbleSort.js';
import { cocktailSort } from './cocktailSort.js';
import { selectionSort } from './selectionSort.js';
import { insertionSort } from './insertionSort.js';
import { shellSort } from './shellSort.js';
import { mergeSort } from './mergeSort.js';
import { quickSort } from './quickSort.js';
import { heapSort } from './heapSort.js';
import { countingSort } from './countingSort.js';
import { radixSort } from './radixSort.js';

// Registry: algorithm id -> pure function (input array) => frames.
// The ids match the keys of src/data/algorithmInfo.json.
export const ALGORITHMS = {
  bubble: bubbleSort,
  cocktail: cocktailSort,
  selection: selectionSort,
  insertion: insertionSort,
  shell: shellSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
  counting: countingSort,
  radix: radixSort,
};

export const MIN_VALUE = 10;
export const MAX_VALUE = 100;

// Random positive integers in [min, max]. "random" is injectable for tests.
export function generateArray(size, min = MIN_VALUE, max = MAX_VALUE, random = Math.random) {
  return Array.from({ length: size }, () => min + Math.floor(random() * (max - min + 1)));
}

// Final counters of every algorithm on the same input (for the comparison table).
export function compareAll(input) {
  return Object.entries(ALGORITHMS).map(([id, sort]) => {
    const frames = sort(input);
    const { comparisons, swaps, writes } = frames.at(-1);
    return { id, comparisons, swaps, writes, steps: frames.length - 1 };
  });
}