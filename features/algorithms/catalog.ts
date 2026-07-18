import {
  Binary,
  BinaryIcon,
  Blocks,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Cpu,
  GitBranch,
  GitFork,
  ListTree,
  Network,
  Route,
  Search,
  Sigma,
  Split,
  TreePine
} from "lucide-react";
import type { AlgorithmCategory, AlgorithmMeta } from "@/types/algorithm";
import { sortingAlgorithms } from "@/features/sorting/sorting-data";

export const categories: AlgorithmCategory[] = [
  "Sorting",
  "Searching",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "Greedy",
  "Backtracking",
  "Strings",
  "Bit Manipulation",
  "Math"
];

const extras: AlgorithmMeta[] = [
  {
    slug: "binary-search",
    name: "Binary Search",
    category: "Searching",
    difficulty: "Beginner",
    description: "Halve the search space with every comparison on sorted data.",
    time: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
    space: "O(1)",
    icon: Search,
    accent: "from-blue-400 to-cyan-300"
  },
  {
    slug: "bst",
    name: "Binary Search Tree",
    category: "Trees",
    difficulty: "Intermediate",
    description: "Insert, delete, rotate, and search inside a living tree structure.",
    time: { best: "O(log n)", average: "O(log n)", worst: "O(n)" },
    space: "O(n)",
    icon: TreePine,
    accent: "from-emerald-300 to-cyan-300"
  },
  {
    slug: "avl-tree",
    name: "AVL Tree",
    category: "Trees",
    difficulty: "Advanced",
    description: "Self-balancing rotations keep tree height under control.",
    time: { best: "O(log n)", average: "O(log n)", worst: "O(log n)" },
    space: "O(n)",
    icon: ListTree,
    accent: "from-lime-300 to-emerald-300"
  },
  {
    slug: "dijkstra",
    name: "Dijkstra",
    category: "Graphs",
    difficulty: "Intermediate",
    description: "Find shortest paths with weighted edges and a priority queue.",
    time: { best: "O(E log V)", average: "O(E log V)", worst: "O(E log V)" },
    space: "O(V)",
    icon: Route,
    accent: "from-cyan-300 to-blue-400"
  },
  {
    slug: "prim",
    name: "Prim's Algorithm",
    category: "Graphs",
    difficulty: "Advanced",
    description: "Find the Minimum Spanning Tree (MST) in a weighted undirected graph.",
    time: { best: "O(E log V)", average: "O(E log V)", worst: "O(E log V)" },
    space: "O(V)",
    icon: Network,
    accent: "from-cyan-300 to-indigo-400"
  },
  {
    slug: "bfs",
    name: "Breadth First Search",
    category: "Graphs",
    difficulty: "Beginner",
    description: "Explore a graph in expanding rings with a queue.",
    time: { best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)" },
    space: "O(V)",
    icon: Network,
    accent: "from-sky-300 to-indigo-400"
  },
  {
    slug: "dfs",
    name: "Depth First Search",
    category: "Graphs",
    difficulty: "Beginner",
    description: "Dive deep through branches before backtracking.",
    time: { best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)" },
    space: "O(V)",
    icon: GitBranch,
    accent: "from-purple-300 to-cyan-300"
  },
  {
    slug: "knapsack",
    name: "0/1 Knapsack",
    category: "Dynamic Programming",
    difficulty: "Advanced",
    description: "Build optimal value by reusing overlapping subproblem results.",
    time: { best: "O(nW)", average: "O(nW)", worst: "O(nW)" },
    space: "O(nW)",
    icon: BrainCircuit,
    accent: "from-violet-300 to-fuchsia-300"
  },
  {
    slug: "activity-selection",
    name: "Activity Selection",
    category: "Greedy",
    difficulty: "Intermediate",
    description: "Pick local best choices to maximize non-overlapping activities.",
    time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    space: "O(1)",
    icon: ChartNoAxesCombined,
    accent: "from-amber-300 to-cyan-300"
  },
  {
    slug: "n-queens",
    name: "N Queens",
    category: "Backtracking",
    difficulty: "Advanced",
    description: "Search valid placements by pruning impossible board states.",
    time: { best: "O(n!)", average: "O(n!)", worst: "O(n!)" },
    space: "O(n)",
    icon: Split,
    accent: "from-pink-300 to-purple-300"
  },
  {
    slug: "kmp",
    name: "KMP Search",
    category: "Strings",
    difficulty: "Intermediate",
    description: "Skip redundant comparisons with a prefix table.",
    time: { best: "O(n + m)", average: "O(n + m)", worst: "O(n + m)" },
    space: "O(m)",
    icon: Code2,
    accent: "from-cyan-300 to-teal-300"
  },
  {
    slug: "bitmasking",
    name: "Bitmasking",
    category: "Bit Manipulation",
    difficulty: "Intermediate",
    description: "Represent sets and states with fast binary operations.",
    time: { best: "O(1)", average: "O(1)", worst: "O(1)" },
    space: "O(1)",
    icon: Binary,
    accent: "from-indigo-300 to-cyan-300"
  },
  {
    slug: "sieve",
    name: "Sieve of Eratosthenes",
    category: "Math",
    difficulty: "Beginner",
    description: "Filter composites to reveal primes with striking grid animation.",
    time: { best: "O(n log log n)", average: "O(n log log n)", worst: "O(n log log n)" },
    space: "O(n)",
    icon: Sigma,
    accent: "from-blue-300 to-violet-300"
  },
  {
    slug: "recursion-stack",
    name: "Recursion Visualizer",
    category: "Dynamic Programming",
    difficulty: "Intermediate",
    description: "Watch stack frames push, return, and compose results.",
    time: { best: "varies", average: "varies", worst: "varies" },
    space: "O(depth)",
    icon: Blocks,
    accent: "from-fuchsia-300 to-cyan-300"
  },
  {
    slug: "heap",
    name: "Heap Operations",
    category: "Trees",
    difficulty: "Intermediate",
    description: "Push, pop, peek, and heapify with animated parent-child swaps.",
    time: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
    space: "O(n)",
    icon: GitFork,
    accent: "from-orange-300 to-cyan-300"
  },
  {
    slug: "queue",
    name: "Queues and Deques",
    category: "Searching",
    difficulty: "Beginner",
    description: "Animate normal, circular, deque, and priority queue behavior.",
    time: { best: "O(1)", average: "O(1)", worst: "O(n)" },
    space: "O(n)",
    icon: Cpu,
    accent: "from-slate-200 to-cyan-300"
  },
  {
    slug: "binary-lifting",
    name: "Binary Lifting",
    category: "Bit Manipulation",
    difficulty: "Advanced",
    description: "Jump ancestors in powers of two with layered tables.",
    time: { best: "O(log n)", average: "O(log n)", worst: "O(log n)" },
    space: "O(n log n)",
    icon: BinaryIcon,
    accent: "from-violet-300 to-blue-300"
  }
];

export const algorithmCatalog: AlgorithmMeta[] = [
  ...Object.values(sortingAlgorithms),
  ...extras
];
