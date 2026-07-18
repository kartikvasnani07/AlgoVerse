import {
  Activity,
  BarChart3,
  Cable,
  Clock3,
  Diff,
  Layers3,
  MoveHorizontal,
  Pickaxe,
  Repeat2,
  Shuffle,
  Split,
  Waves
} from "lucide-react";
import type { AlgorithmMeta } from "@/types/algorithm";

export const sortingAlgorithms: Record<string, AlgorithmMeta> = {
  "bubble-sort": {
    slug: "bubble-sort",
    name: "Bubble Sort",
    category: "Sorting",
    difficulty: "Beginner",
    description: "Repeatedly bubble large values toward the end through adjacent comparisons.",
    time: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    space: "O(1)",
    icon: Waves,
    accent: "from-cyan-300 to-blue-400"
  },
  "selection-sort": {
    slug: "selection-sort",
    name: "Selection Sort",
    category: "Sorting",
    difficulty: "Beginner",
    description: "Select the smallest remaining item and lock it into its final position.",
    time: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
    space: "O(1)",
    icon: Pickaxe,
    accent: "from-amber-300 to-cyan-300"
  },
  "insertion-sort": {
    slug: "insertion-sort",
    name: "Insertion Sort",
    category: "Sorting",
    difficulty: "Beginner",
    description: "Build a sorted prefix by inserting each new value where it belongs.",
    time: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    space: "O(1)",
    icon: MoveHorizontal,
    accent: "from-emerald-300 to-cyan-300"
  },
  "merge-sort": {
    slug: "merge-sort",
    name: "Merge Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Divide into halves, sort recursively, and merge stable ordered runs.",
    time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    space: "O(n)",
    icon: Split,
    accent: "from-purple-300 to-cyan-300"
  },
  "quick-sort": {
    slug: "quick-sort",
    name: "Quick Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Partition around a pivot, then recursively sort smaller regions.",
    time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" },
    space: "O(log n)",
    icon: Shuffle,
    accent: "from-fuchsia-300 to-blue-400"
  },
  "heap-sort": {
    slug: "heap-sort",
    name: "Heap Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Build a max heap, then repeatedly extract the largest item.",
    time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    space: "O(1)",
    icon: Layers3,
    accent: "from-orange-300 to-cyan-300"
  },
  "counting-sort": {
    slug: "counting-sort",
    name: "Counting Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Count frequencies, then rewrite values in sorted order.",
    time: { best: "O(n + k)", average: "O(n + k)", worst: "O(n + k)" },
    space: "O(k)",
    icon: BarChart3,
    accent: "from-lime-300 to-cyan-300"
  },
  "radix-sort": {
    slug: "radix-sort",
    name: "Radix Sort",
    category: "Sorting",
    difficulty: "Advanced",
    description: "Sort integers digit by digit using stable counting passes.",
    time: { best: "O(d(n + b))", average: "O(d(n + b))", worst: "O(d(n + b))" },
    space: "O(n + b)",
    icon: Cable,
    accent: "from-violet-300 to-cyan-300"
  },
  "bucket-sort": {
    slug: "bucket-sort",
    name: "Bucket Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Scatter values into buckets, sort buckets, and concatenate.",
    time: { best: "O(n + k)", average: "O(n + k)", worst: "O(n²)" },
    space: "O(n + k)",
    icon: Diff,
    accent: "from-sky-300 to-purple-300"
  },
  "shell-sort": {
    slug: "shell-sort",
    name: "Shell Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Insertion sort over shrinking gaps to move values faster.",
    time: { best: "O(n log n)", average: "O(n^1.5)", worst: "O(n²)" },
    space: "O(1)",
    icon: Activity,
    accent: "from-blue-300 to-teal-300"
  },
  "cocktail-sort": {
    slug: "cocktail-sort",
    name: "Cocktail Sort",
    category: "Sorting",
    difficulty: "Beginner",
    description: "Bubble sort in both directions, sweeping low and high values into place.",
    time: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    space: "O(1)",
    icon: Repeat2,
    accent: "from-pink-300 to-cyan-300"
  },
  "tim-sort": {
    slug: "tim-sort",
    name: "TimSort",
    category: "Sorting",
    difficulty: "Advanced",
    description: "Detect natural runs, insertion-sort small regions, and merge adaptively.",
    time: { best: "O(n)", average: "O(n log n)", worst: "O(n log n)" },
    space: "O(n)",
    icon: Clock3,
    accent: "from-slate-100 to-cyan-300"
  }
};

export const pseudocode: Record<string, string[]> = {
  "bubble-sort": [
    "for pass from 0 to n - 1",
    "  for i from 0 to n - pass - 2",
    "    compare array[i] and array[i + 1]",
    "    if array[i] > array[i + 1]",
    "      swap them",
    "mark last unsorted item as sorted"
  ],
  "selection-sort": [
    "for start from 0 to n - 1",
    "  minIndex = start",
    "  scan remaining values",
    "  update minIndex when smaller value appears",
    "  swap start with minIndex",
    "mark start as sorted"
  ],
  "insertion-sort": [
    "for i from 1 to n - 1",
    "  key = array[i]",
    "  compare key with sorted prefix",
    "  shift larger values right",
    "  insert key",
    "sorted prefix expands"
  ],
  "merge-sort": [
    "split array into halves",
    "recursively sort left half",
    "recursively sort right half",
    "compare front values",
    "write smaller value back",
    "merge remaining values"
  ],
  "quick-sort": [
    "choose pivot",
    "scan values before pivot",
    "move smaller values left",
    "swap pivot into position",
    "quick sort left partition",
    "quick sort right partition"
  ],
  "heap-sort": [
    "build max heap",
    "swap heap root with last item",
    "shrink heap",
    "heapify root",
    "repeat until heap size is one",
    "array is sorted"
  ],
  "counting-sort": [
    "find maximum value",
    "count every value frequency",
    "walk counts from low to high",
    "write each value frequency times",
    "mark rewritten prefix sorted"
  ],
  "radix-sort": [
    "for each digit place",
    "bucket values by digit",
    "collect buckets in order",
    "write values back",
    "move to next digit"
  ],
  "bucket-sort": [
    "create value buckets",
    "place each value into a bucket",
    "sort each bucket",
    "write buckets back in order",
    "mark written prefix sorted"
  ],
  "shell-sort": [
    "start with a large gap",
    "compare gap-separated values",
    "shift larger values right",
    "insert current value",
    "shrink gap",
    "finish with gap one"
  ],
  "cocktail-sort": [
    "sweep left to right",
    "swap adjacent inversions",
    "lock largest value",
    "sweep right to left",
    "lock smallest value",
    "repeat until no swaps"
  ],
  "tim-sort": [
    "split data into small runs",
    "insertion-sort each run",
    "merge adjacent runs",
    "double run size",
    "repeat until one run remains"
  ]
};
