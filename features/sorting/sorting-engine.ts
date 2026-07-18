import type { SortingState } from "@/types/algorithm";

type MutableStats = {
  comparisons: number;
  swaps: number;
  pass: number;
  recursionDepth: number;
};

type PushStep = (message: string, line: number, details?: Partial<SortingState>) => void;

export function generateRandomArray(size = 34) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 88) + 8);
}

export function generateNearlySortedArray(size = 34) {
  const array = Array.from({ length: size }, (_, index) => Math.round(10 + index * (86 / Math.max(size - 1, 1))));
  for (let index = 0; index < Math.max(2, Math.floor(size * 0.12)); index++) {
    const first = Math.floor(Math.random() * size);
    const second = Math.floor(Math.random() * size);
    [array[first], array[second]] = [array[second], array[first]];
  }
  return array;
}

export function generateReversedArray(size = 34) {
  return Array.from({ length: size }, (_, index) => Math.round(98 - index * (88 / Math.max(size - 1, 1))));
}

export function generateDuplicateArray(size = 34) {
  const values = [16, 28, 42, 56, 70, 84];
  return Array.from({ length: size }, (_, index) => values[(index * 7 + Math.floor(index / 2)) % values.length]);
}

export function parseCustomInput(input: string, fallback: number[]) {
  const parsed = input
    .split(/[\s,]+/)
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isFinite(value))
    .map((value) => Math.max(4, Math.min(99, Math.round(value))));
  return parsed.length >= 3 ? parsed.slice(0, 72) : fallback;
}

export function generateSortStates(slug: string, input: number[]): SortingState[] {
  const array = [...input];
  const states: SortingState[] = [];
  const stats: MutableStats = { comparisons: 0, swaps: 0, pass: 0, recursionDepth: 0 };

  const push: PushStep = (message, line, details = {}) => {
    states.push({
      array: [...array],
      comparing: details.comparing ?? [],
      swapping: details.swapping ?? [],
      sorted: details.sorted ?? [],
      pivot: details.pivot,
      minIndex: details.minIndex,
      line,
      message,
      comparisons: stats.comparisons,
      swaps: stats.swaps,
      pass: stats.pass,
      recursionDepth: stats.recursionDepth
    });
  };

  push("Loaded the input. Nothing has moved yet.", 0);

  switch (slug) {
    case "bubble-sort":
      bubbleSort(array, stats, push);
      break;
    case "selection-sort":
      selectionSort(array, stats, push);
      break;
    case "insertion-sort":
      insertionSort(array, stats, push);
      break;
    case "merge-sort":
      mergeSort(array, stats, push);
      break;
    case "quick-sort":
      quickSort(array, stats, push);
      break;
    case "heap-sort":
      heapSort(array, stats, push);
      break;
    case "counting-sort":
      countingSort(array, stats, push);
      break;
    case "radix-sort":
      radixSort(array, stats, push);
      break;
    case "bucket-sort":
      bucketSort(array, stats, push);
      break;
    case "shell-sort":
      shellSort(array, stats, push);
      break;
    case "cocktail-sort":
      cocktailSort(array, stats, push);
      break;
    case "tim-sort":
      timSort(array, stats, push);
      break;
    default:
      quickSort(array, stats, push);
  }

  push("All values are sorted. The timeline can now replay every operation.", 5, {
    sorted: array.map((_, index) => index)
  });
  return states;
}

function bubbleSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const sorted = new Set<number>();
  for (let pass = 0; pass < array.length; pass++) {
    stats.pass = pass + 1;
    let swapped = false;
    for (let index = 0; index < array.length - pass - 1; index++) {
      stats.comparisons++;
      push(`Comparing ${array[index]} and ${array[index + 1]}.`, 2, {
        comparing: [index, index + 1],
        sorted: [...sorted]
      });
      if (array[index] > array[index + 1]) {
        [array[index], array[index + 1]] = [array[index + 1], array[index]];
        stats.swaps++;
        swapped = true;
        push(`Swapping because ${array[index + 1]} is larger than ${array[index]}.`, 4, {
          swapping: [index, index + 1],
          sorted: [...sorted]
        });
      }
    }
    sorted.add(array.length - pass - 1);
    push("Largest unsorted value is locked into place.", 5, { sorted: [...sorted] });
    if (!swapped) break;
  }
}

function selectionSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const sorted = new Set<number>();
  for (let start = 0; start < array.length; start++) {
    stats.pass = start + 1;
    let minIndex = start;
    push(`Assume ${array[start]} is the smallest remaining value.`, 1, { minIndex, sorted: [...sorted] });
    for (let index = start + 1; index < array.length; index++) {
      stats.comparisons++;
      push(`Comparing current minimum ${array[minIndex]} with ${array[index]}.`, 2, {
        comparing: [minIndex, index],
        minIndex,
        sorted: [...sorted]
      });
      if (array[index] < array[minIndex]) {
        minIndex = index;
        push(`${array[index]} is the new minimum candidate.`, 3, { minIndex, sorted: [...sorted] });
      }
    }
    if (minIndex !== start) {
      [array[start], array[minIndex]] = [array[minIndex], array[start]];
      stats.swaps++;
      push("Swap the minimum into the front of the unsorted region.", 4, {
        swapping: [start, minIndex],
        sorted: [...sorted]
      });
    }
    sorted.add(start);
    push("The next position is now permanently sorted.", 5, { sorted: [...sorted] });
  }
}

function insertionSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  for (let index = 1; index < array.length; index++) {
    stats.pass = index;
    const key = array[index];
    let cursor = index - 1;
    push(`Lift ${key} and search its place inside the sorted prefix.`, 1, {
      comparing: [index],
      sorted: range(0, index - 1)
    });
    while (cursor >= 0) {
      stats.comparisons++;
      push(`Compare ${array[cursor]} with key ${key}.`, 2, {
        comparing: [cursor, cursor + 1],
        sorted: range(0, index - 1)
      });
      if (array[cursor] <= key) break;
      array[cursor + 1] = array[cursor];
      stats.swaps++;
      push(`${array[cursor]} shifts right to make room.`, 3, {
        swapping: [cursor, cursor + 1],
        sorted: range(0, index - 1)
      });
      cursor--;
    }
    array[cursor + 1] = key;
    stats.swaps++;
    push(`${key} is inserted into the sorted prefix.`, 4, { sorted: range(0, index) });
  }
}

function mergeSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const merge = (left: number, mid: number, right: number, depth: number) => {
    const leftValues = array.slice(left, mid + 1);
    const rightValues = array.slice(mid + 1, right + 1);
    let leftIndex = 0;
    let rightIndex = 0;
    let writeIndex = left;
    stats.recursionDepth = Math.max(stats.recursionDepth, depth);
    while (leftIndex < leftValues.length && rightIndex < rightValues.length) {
      stats.comparisons++;
      push(`Compare ${leftValues[leftIndex]} and ${rightValues[rightIndex]} before writing the smaller value.`, 3, {
        comparing: [left + leftIndex, mid + 1 + rightIndex]
      });
      if (leftValues[leftIndex] <= rightValues[rightIndex]) {
        array[writeIndex] = leftValues[leftIndex++];
      } else {
        array[writeIndex] = rightValues[rightIndex++];
      }
      stats.swaps++;
      push(`Write ${array[writeIndex]} into merged position ${writeIndex}.`, 4, { swapping: [writeIndex] });
      writeIndex++;
    }
    while (leftIndex < leftValues.length) {
      array[writeIndex] = leftValues[leftIndex++];
      stats.swaps++;
      push(`Copy remaining left value ${array[writeIndex]}.`, 5, { swapping: [writeIndex] });
      writeIndex++;
    }
    while (rightIndex < rightValues.length) {
      array[writeIndex] = rightValues[rightIndex++];
      stats.swaps++;
      push(`Copy remaining right value ${array[writeIndex]}.`, 5, { swapping: [writeIndex] });
      writeIndex++;
    }
  };

  const split = (left: number, right: number, depth: number) => {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    stats.pass++;
    stats.recursionDepth = Math.max(stats.recursionDepth, depth);
    push(`Split range ${left}–${right} around ${mid}.`, 0, { comparing: [left, right] });
    split(left, mid, depth + 1);
    split(mid + 1, right, depth + 1);
    merge(left, mid, right, depth);
  };

  split(0, array.length - 1, 1);
}

function quickSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const sorted = new Set<number>();
  const partition = (low: number, high: number, depth: number) => {
    const pivot = array[high];
    let pivotWall = low;
    stats.recursionDepth = Math.max(stats.recursionDepth, depth);
    push(`Choose ${pivot} as the pivot for range ${low}–${high}.`, 0, { pivot: high, comparing: [low, high] });
    for (let index = low; index < high; index++) {
      stats.comparisons++;
      push(`Compare ${array[index]} with pivot ${pivot}.`, 1, {
        comparing: [index, high],
        pivot: high,
        sorted: [...sorted]
      });
      if (array[index] < pivot) {
        [array[pivotWall], array[index]] = [array[index], array[pivotWall]];
        stats.swaps++;
        push(`${array[pivotWall]} moves into the smaller-than-pivot region.`, 2, {
          swapping: [pivotWall, index],
          pivot: high,
          sorted: [...sorted]
        });
        pivotWall++;
      }
    }
    [array[pivotWall], array[high]] = [array[high], array[pivotWall]];
    stats.swaps++;
    sorted.add(pivotWall);
    push("Pivot swaps into its final sorted position.", 3, {
      swapping: [pivotWall, high],
      pivot: pivotWall,
      sorted: [...sorted]
    });
    return pivotWall;
  };

  const sort = (low: number, high: number, depth: number) => {
    if (low > high) return;
    if (low === high) {
      sorted.add(low);
      return;
    }
    stats.pass++;
    const pivotIndex = partition(low, high, depth);
    sort(low, pivotIndex - 1, depth + 1);
    sort(pivotIndex + 1, high, depth + 1);
  };

  sort(0, array.length - 1, 1);
}

function heapSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const sorted = new Set<number>();
  const heapify = (heapSize: number, root: number) => {
    let largest = root;
    const left = root * 2 + 1;
    const right = root * 2 + 2;
    if (left < heapSize) {
      stats.comparisons++;
      push(`Compare left child ${array[left]} with root candidate ${array[largest]}.`, 3, {
        comparing: [left, largest],
        sorted: [...sorted]
      });
      if (array[left] > array[largest]) largest = left;
    }
    if (right < heapSize) {
      stats.comparisons++;
      push(`Compare right child ${array[right]} with root candidate ${array[largest]}.`, 3, {
        comparing: [right, largest],
        sorted: [...sorted]
      });
      if (array[right] > array[largest]) largest = right;
    }
    if (largest !== root) {
      [array[root], array[largest]] = [array[largest], array[root]];
      stats.swaps++;
      push("Swap to restore the max-heap property.", 3, { swapping: [root, largest], sorted: [...sorted] });
      heapify(heapSize, largest);
    }
  };

  for (let index = Math.floor(array.length / 2) - 1; index >= 0; index--) {
    stats.pass++;
    push(`Heapify subtree rooted at ${index}.`, 0);
    heapify(array.length, index);
  }
  for (let end = array.length - 1; end > 0; end--) {
    [array[0], array[end]] = [array[end], array[0]];
    stats.swaps++;
    sorted.add(end);
    push("Move current maximum to the sorted suffix.", 1, { swapping: [0, end], sorted: [...sorted] });
    heapify(end, 0);
  }
}

function countingSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const max = Math.max(...array);
  const count = Array(max + 1).fill(0);
  array.forEach((value, index) => {
    count[value]++;
    stats.comparisons++;
    push(`Count value ${value}. Its frequency is now ${count[value]}.`, 1, { comparing: [index] });
  });
  let write = 0;
  for (let value = 0; value < count.length; value++) {
    while (count[value] > 0) {
      array[write] = value;
      count[value]--;
      stats.swaps++;
      push(`Write ${value} into position ${write}.`, 3, { swapping: [write], sorted: range(0, write) });
      write++;
    }
  }
}

function radixSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const max = Math.max(...array);
  for (let place = 1; Math.floor(max / place) > 0; place *= 10) {
    stats.pass++;
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    for (let index = 0; index < array.length; index++) {
      const digit = Math.floor(array[index] / place) % 10;
      buckets[digit].push(array[index]);
      stats.comparisons++;
      push(`Place ${array[index]} into digit bucket ${digit}.`, 1, { comparing: [index] });
    }
    let write = 0;
    for (const bucket of buckets) {
      for (const value of bucket) {
        array[write] = value;
        stats.swaps++;
        push(`Collect ${value} back from buckets.`, 3, { swapping: [write] });
        write++;
      }
    }
  }
}

function bucketSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const bucketCount = Math.max(4, Math.ceil(Math.sqrt(array.length)));
  const min = Math.min(...array);
  const max = Math.max(...array);
  const span = Math.max(1, max - min + 1);
  const buckets: number[][] = Array.from({ length: bucketCount }, () => []);
  array.forEach((value, index) => {
    const bucketIndex = Math.min(bucketCount - 1, Math.floor(((value - min) / span) * bucketCount));
    buckets[bucketIndex].push(value);
    stats.comparisons++;
    push(`Scatter ${value} into bucket ${bucketIndex}.`, 1, { comparing: [index] });
  });
  let write = 0;
  buckets.forEach((bucket, bucketIndex) => {
    bucket.sort((a, b) => a - b);
    push(`Bucket ${bucketIndex} is locally sorted.`, 2);
    bucket.forEach((value) => {
      array[write] = value;
      stats.swaps++;
      push(`Write ${value} from bucket ${bucketIndex}.`, 3, { swapping: [write], sorted: range(0, write) });
      write++;
    });
  });
}

function shellSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  for (let gap = Math.floor(array.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    stats.pass++;
    push(`Use gap ${gap} to compare distant values.`, 0);
    for (let index = gap; index < array.length; index++) {
      const temp = array[index];
      let cursor = index;
      while (cursor >= gap) {
        stats.comparisons++;
        push(`Compare ${array[cursor - gap]} with ${temp} across gap ${gap}.`, 1, {
          comparing: [cursor - gap, cursor]
        });
        if (array[cursor - gap] <= temp) break;
        array[cursor] = array[cursor - gap];
        stats.swaps++;
        push("Shift the larger gap-neighbor right.", 2, { swapping: [cursor - gap, cursor] });
        cursor -= gap;
      }
      array[cursor] = temp;
      stats.swaps++;
      push(`Insert ${temp} into its gap-sorted position.`, 3, { swapping: [cursor] });
    }
  }
}

function cocktailSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  let start = 0;
  let end = array.length - 1;
  const sorted = new Set<number>();
  let swapped = true;
  while (swapped) {
    swapped = false;
    stats.pass++;
    for (let index = start; index < end; index++) {
      stats.comparisons++;
      push(`Forward compare ${array[index]} and ${array[index + 1]}.`, 0, {
        comparing: [index, index + 1],
        sorted: [...sorted]
      });
      if (array[index] > array[index + 1]) {
        [array[index], array[index + 1]] = [array[index + 1], array[index]];
        stats.swaps++;
        swapped = true;
        push("Forward sweep swaps an inversion.", 1, { swapping: [index, index + 1], sorted: [...sorted] });
      }
    }
    sorted.add(end--);
    if (!swapped) break;
    swapped = false;
    for (let index = end; index > start; index--) {
      stats.comparisons++;
      push(`Backward compare ${array[index - 1]} and ${array[index]}.`, 3, {
        comparing: [index - 1, index],
        sorted: [...sorted]
      });
      if (array[index - 1] > array[index]) {
        [array[index - 1], array[index]] = [array[index], array[index - 1]];
        stats.swaps++;
        swapped = true;
        push("Backward sweep swaps an inversion.", 4, { swapping: [index - 1, index], sorted: [...sorted] });
      }
    }
    sorted.add(start++);
  }
}

function timSort(
  array: number[],
  stats: MutableStats,
  push: PushStep
) {
  const run = 8;
  for (let start = 0; start < array.length; start += run) {
    const end = Math.min(start + run, array.length);
    for (let index = start + 1; index < end; index++) {
      const key = array[index];
      let cursor = index - 1;
      while (cursor >= start && array[cursor] > key) {
        stats.comparisons++;
        array[cursor + 1] = array[cursor];
        stats.swaps++;
        push("Insertion-sort this natural run.", 1, { swapping: [cursor, cursor + 1] });
        cursor--;
      }
      array[cursor + 1] = key;
      stats.swaps++;
    }
    push(`Run ${start}–${end - 1} is prepared.`, 1, { sorted: range(start, end - 1) });
  }
  mergeSort(array, stats, push);
}

function range(start: number, end: number) {
  if (end < start) return [];
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}
