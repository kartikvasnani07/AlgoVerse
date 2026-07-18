import type { LucideIcon } from "lucide-react";

export type AlgorithmCategory =
  | "Sorting"
  | "Searching"
  | "Trees"
  | "Graphs"
  | "Dynamic Programming"
  | "Greedy"
  | "Backtracking"
  | "Strings"
  | "Bit Manipulation"
  | "Math";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface AlgorithmMeta {
  slug: string;
  name: string;
  category: AlgorithmCategory;
  difficulty: Difficulty;
  description: string;
  time: {
    best: string;
    average: string;
    worst: string;
  };
  space: string;
  icon: LucideIcon;
  accent: string;
}

export interface SortingState {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot?: number;
  minIndex?: number;
  line: number;
  message: string;
  comparisons: number;
  swaps: number;
  pass: number;
  recursionDepth: number;
}
