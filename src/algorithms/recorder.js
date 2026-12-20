// Frame recorder shared by all sorting algorithms.
// It owns a private working copy of the input, keeps the cumulative counters
// and stores an immutable snapshot (frame) after every visual event.
// Pure JavaScript: no React, no DOM, no timers.

// Frame messages are { key, params } objects; the UI translates them (see src/i18n).
// A param can itself be a message, e.g. the name of a digit place in Radix Sort.
export const msg = (key, params = {}) => ({ key, params });

export function createRecorder(input) {
  // Work on a copy so the caller's array is never mutated.
  const values = [...input];
  const finalized = new Set();
  const frames = [];
  let comparisons = 0;
  let swaps = 0;
  let writes = 0;
  // Optional [lo, hi] sub-array the algorithm is working on (merge / quick / heap ...).
  // Bars outside it are dimmed by the UI. null = whole array.
  let range = null;

  // Push one snapshot. Every array inside the frame is a fresh copy,
  // so later steps can never change a frame that was already recorded.
  function snapshot(operation, { active = [], marked = [], message = msg('msg.none'), line = 0 } = {}) {
    frames.push({
      values: [...values],
      operation,
      activeIndices: [...active],
      markedIndices: [...marked],
      finalizedIndices: [...finalized].sort((a, b) => a - b),
      range: range ? [...range] : null,
      comparisons,
      swaps,
      writes,
      message,
      pseudocodeLine: line,
    });
  }

  return {
    // Live working array. Algorithms read it and change it only through the helpers below.
    values,

    // First frame: the untouched input.
    initial(message = msg('msg.initial')) {
      snapshot('initial', { message });
    },

    // One real key comparison (loop/index checks are NOT counted).
    compare(indices, options) {
      comparisons += 1;
      snapshot('compare', { ...options, active: indices });
    },

    // Highlight an index (current minimum, insertion key) without touching counters.
    select(indices, options) {
      snapshot('select', { ...options, active: indices });
    },

    // Explanatory frame with a custom operation name (split, merge, pivot, heapify,
    // gap, count, radix). It changes no counters and no values.
    note(operation, options) {
      snapshot(operation, options);
    },

    // Logical exchange of two different positions: 1 swap and 2 writes.
    swap(i, j, options) {
      if (i === j) return; // self-swaps are never counted
      [values[i], values[j]] = [values[j], values[i]];
      swaps += 1;
      writes += 2;
      snapshot('swap', { ...options, active: [i, j] });
    },

    // Single write into the main array (shift, merge copy-back, counting copy-back): 1 write.
    write(index, value, options) {
      values[index] = value;
      writes += 1;
      snapshot('write', { ...options, active: [index] });
    },

    // Mark positions whose place is final for this algorithm.
    mark(indices, options) {
      indices.forEach((index) => finalized.add(index));
      snapshot('mark', { ...options, active: indices });
    },

    // Set the active sub-array for the next frames (no frame of its own).
    setRange(lo, hi) {
      range = [lo, hi];
    },

    // Back to "whole array" (no frame of its own).
    clearRange() {
      range = null;
    },

    // Last frame: every position is final.
    complete(message = msg('msg.sorted'), line = 0) {
      range = null;
      values.forEach((_, index) => finalized.add(index));
      snapshot('complete', { message, line });
    },

    // Finished list of frames.
    frames,
  };
}