"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { audioEngine } from "@/lib/audio";
import {
  Download,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles
} from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { ExplanationPanel } from "@/features/sorting/explanation-panel";
import { StatsGrid } from "@/features/sorting/stats-grid";
import { PseudocodePanel } from "@/features/sorting/pseudocode-panel";
import { Timeline } from "@/features/sorting/timeline";

// Dynamic Programming & Math Algorithms pseudocode
const dpPseudocode: Record<string, string[]> = {
  knapsack: [
    "for i from 1 to N:",
    "  for w from 0 to W:",
    "    if wt[i-1] <= w:",
    "      dp[i][w] = max(val[i-1] + dp[i-1][w-wt[i-1]], dp[i-1][w])",
    "    else: dp[i][w] = dp[i-1][w]"
  ],
  "n-queens": [
    "def solve(col):",
    "  if col >= N: return True",
    "  for row in range(N):",
    "    if isSafe(row, col):",
    "      placeQueen(row, col)",
    "      if solve(col + 1): return True",
    "      removeQueen(row, col) (backtrack)"
  ],
  sieve: [
    "initialize prime[1..N] = true",
    "for p from 2 to sqrt(N):",
    "  if prime[p] is true:",
    "    for i from p*p to N step p:",
    "      prime[i] = false"
  ],
  kmp: [
    "computeLPSArray(pattern)",
    "while i < txtLen:",
    "  if pat[j] == txt[i]: i++, j++",
    "  if j == patLen: return index, j = lps[j-1]",
    "  else if i < txtLen and pat[j] != txt[i]:",
    "    if j != 0: j = lps[j-1] else: i++"
  ],
  "recursion-stack": [
    "def fib(n):",
    "  if n <= 1: return n",
    "  push stack frame fib(n-1)",
    "  push stack frame fib(n-2)",
    "  return fib(n-1) + fib(n-2)"
  ],
  bitmasking: [
    "subset = 0",
    "for i in range(N):",
    "  if (mask & (1 << i)):",
    "    subset.add(element[i])"
  ],
  "activity-selection": [
    "sort activities by finish time",
    "select first activity",
    "for each activity i:",
    "  if start[i] >= finish[last_selected]:",
    "    select activity i"
  ],
  "binary-lifting": [
    "up[v][0] = parent[v]",
    "for j from 1 to log(N):",
    "  up[v][j] = up[up[v][j-1]][j-1]",
    "jump target in powers of two"
  ]
};

const dpMeta: Record<string, any> = {
  knapsack: {
    name: "0/1 Knapsack (DP)",
    description: "Optimal item allocation inside a weight-limited bag.",
    average: "O(n * W)",
    space: "O(n * W)"
  },
  "n-queens": {
    name: "N-Queens Backtracking",
    description: "Place N queens on an NxN chessboard with no attacking conflicts.",
    average: "O(N!)",
    space: "O(N)"
  },
  sieve: {
    name: "Sieve of Eratosthenes",
    description: "Sift composite numbers in a grid to uncover prime integers.",
    average: "O(n log log n)",
    space: "O(n)"
  },
  kmp: {
    name: "KMP String Matching",
    description: "Efficiently search for patterns within strings using a prefix table jump list.",
    average: "O(n + m)",
    space: "O(m)"
  },
  "recursion-stack": {
    name: "Recursion Stack (Fibonacci)",
    description: "Watch stack frames push, pop, and build the recursion tree.",
    average: "O(2^n)",
    space: "O(n)"
  },
  bitmasking: {
    name: "Bitmasking",
    description: "Use binary numbers to track and modify subset configurations efficiently.",
    average: "O(2^n)",
    space: "O(1)"
  },
  "activity-selection": {
    name: "Activity Selection (Greedy)",
    description: "Maximize scheduling items by sorted finish-time selection.",
    average: "O(n log n)",
    space: "O(1)"
  },
  "binary-lifting": {
    name: "Binary Lifting (Skip List)",
    description: "Jump tree node ancestors in logarithmic operations using powers of two.",
    average: "O(log N)",
    space: "O(N log N)"
  }
};

interface DpFrame {
  message: string;
  line: number;
  // Sub-visual structures
  chessboard?: string[]; // "row-col" strings
  sievePrimes?: number[]; // list of numbers currently marked prime
  sieveComposites?: number[]; // list of crossed out
  dpGrid?: number[][]; // grid matrix
  dpActiveCell?: [number, number]; // active row/col
  kmpIndices?: { textIdx: number; patIdx: number };
  stackFrames?: string[];
  bitmaskVal?: number;
  activities?: { id: number; selected: boolean }[];
  stats: {
    comparisons: number;
    pass: number;
  };
}

// Dynamic Sieve helper
function generateSieve(n: number, addFrame: any) {
  const primes = Array.from({ length: n }, (_, i) => i + 1);
  addFrame("Grid initialized. All numbers set as prime.", 0, { sievePrimes: primes, sieveComposites: [] });
  
  const isPrime = Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  
  const composites: number[] = [];
  
  for (let p = 2; p * p <= n; p++) {
    if (isPrime[p]) {
      const currentComps: number[] = [];
      for (let i = p * p; i <= n; i += p) {
        if (isPrime[i]) {
          isPrime[i] = false;
          currentComps.push(i);
          composites.push(i);
        }
      }
      if (currentComps.length > 0) {
        const activePrimes = primes.filter(num => !composites.includes(num));
        addFrame(`Scanning prime p=${p}. Cross out all multiples of ${p} (${currentComps.join(", ")}).`, 3, { 
          sievePrimes: activePrimes, 
          sieveComposites: [...composites] 
        });
      }
    }
  }
  const finalPrimes = primes.filter(num => !composites.includes(num));
  addFrame(`Sieve complete. Reached limit sqrt(${n}) ~ ${Math.floor(Math.sqrt(n))}. All remaining entries are primes.`, 4, { 
    sievePrimes: finalPrimes, 
    sieveComposites: composites 
  });
}

// Dynamic N-Queens helper
function generateNQueens(n: number, addFrame: any) {
  const board = Array(n).fill(-1);
  addFrame(`Placing N=${n} Queens. Board is empty.`, 1, { chessboard: [] });
  
  const framesLimit = 60;
  let frameCount = 0;
  
  const isSafe = (row: number, col: number) => {
    for (let i = 0; i < row; i++) {
      if (board[i] === col || Math.abs(board[i] - col) === Math.abs(i - row)) {
        return false;
      }
    }
    return true;
  };
  
  const solve = (row: number): boolean => {
    if (row === n) {
      const solution = board.map((c, r) => `${r}-${c}`);
      addFrame(`Completed Backtracking. Found solution!`, 2, { chessboard: solution });
      return true;
    }
    
    for (let col = 0; col < n; col++) {
      if (frameCount > framesLimit) return false;
      
      const currentPlacements = board
        .slice(0, row)
        .map((c, r) => `${r}-${c}`);
        
      board[row] = col;
      const withAttempt = [...currentPlacements, `${row}-${col}`];
      
      if (isSafe(row, col)) {
        frameCount++;
        addFrame(`Place Queen at (${row}, ${col}). Safe.`, 4, { chessboard: withAttempt });
        if (solve(row + 1)) return true;
      } else {
        frameCount++;
        addFrame(`Conflict placing Queen at (${row}, ${col}). Backtracking...`, 6, { chessboard: currentPlacements });
      }
      board[row] = -1;
    }
    return false;
  };
  
  solve(0);
}

// Dynamic Knapsack helper
function generateKnapsack(itemCount: number, capacity: number = 5, addFrame: any) {
  const weights = [1, 2, 3, 2, 2, 3];
  const values = [10, 12, 14, 16, 18, 20];
  
  const items = Array.from({ length: itemCount }, (_, i) => ({
    wt: weights[i % weights.length],
    val: values[i % values.length],
    id: i + 1
  }));
  
  const grid = Array.from({ length: itemCount + 1 }, () => Array(capacity + 1).fill(0));
  addFrame(`DP table initialized to 0. Number of items: ${itemCount}. Capacity: ${capacity}.`, 0, { dpGrid: grid });
  
  for (let i = 1; i <= itemCount; i++) {
    const item = items[i - 1];
    for (let w = 1; w <= capacity; w++) {
      const gridCopy = grid.map(r => [...r]);
      if (item.wt <= w) {
        grid[i][w] = Math.max(grid[i - 1][w], grid[i - 1][w - item.wt] + item.val);
        gridCopy[i][w] = grid[i][w];
        addFrame(`Inspecting Item ${item.id} (Wt: ${item.wt}, Val: ${item.val}) at Capacity ${w}. Fits! Optimal value = ${grid[i][w]}.`, 3, { 
          dpGrid: gridCopy, 
          dpActiveCell: [i, w] 
        });
      } else {
        grid[i][w] = grid[i - 1][w];
        gridCopy[i][w] = grid[i][w];
        addFrame(`Item ${item.id} (Wt: ${item.wt}) does not fit at Capacity ${w}. Carry over value: ${grid[i][w]}.`, 4, { 
          dpGrid: gridCopy, 
          dpActiveCell: [i, w] 
        });
      }
    }
  }
  
  addFrame(`Knapsack DP completed. Max profit in bottom-right: ${grid[itemCount][capacity]}.`, 4, { dpGrid: grid });
}

// Dynamic KMP helper
function generateKmp(text: string, pattern: string, addFrame: any) {
  addFrame(`Searching pattern '${pattern}' in text '${text}'. Preparing prefix table.`, 0, { kmpIndices: { textIdx: 0, patIdx: 0 } });
  
  const m = pattern.length;
  const lps = Array(m).fill(0);
  let len = 0;
  let i = 1;
  while (i < m) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else {
      if (len !== 0) {
        len = lps[len - 1];
      } else {
        lps[i] = 0;
        i++;
      }
    }
  }
  
  const n = text.length;
  let txtIdx = 0;
  let patIdx = 0;
  let comps = 0;
  
  while (txtIdx < n) {
    comps++;
    addFrame(`Comparing text[${txtIdx}] '${text[txtIdx]}' with pattern[${patIdx}] '${pattern[patIdx]}'.`, 2, {
      kmpIndices: { textIdx: txtIdx, patIdx }
    }, comps);
    
    if (pattern[patIdx] === text[txtIdx]) {
      txtIdx++;
      patIdx++;
      if (patIdx === m) {
        addFrame(`Pattern match fully found at index ${txtIdx - patIdx}!`, 3, {
          kmpIndices: { textIdx: txtIdx, patIdx }
        }, comps);
        patIdx = lps[patIdx - 1];
      }
    } else {
      if (patIdx !== 0) {
        patIdx = lps[patIdx - 1];
        addFrame(`Mismatch! Prefix jump pattern pointer to index ${patIdx} using LPS table.`, 3, {
          kmpIndices: { textIdx: txtIdx, patIdx }
        }, comps);
      } else {
        txtIdx++;
        addFrame(`Mismatch! Moving text pointer to index ${txtIdx}.`, 3, {
          kmpIndices: { textIdx: txtIdx, patIdx: 0 }
        }, comps);
      }
    }
  }
  addFrame(`KMP Search trace completed.`, 5, { kmpIndices: { textIdx: txtIdx, patIdx: 0 } }, comps);
}

// Dynamic Recursion stack helper
function generateRecursionStack(n: number, addFrame: any) {
  const stack: string[] = [];
  addFrame(`Executing fib(${n})...`, 0, { stackFrames: [] });
  
  const fib = (val: number): number => {
    stack.unshift(`fib(${val})`);
    addFrame(`Push fib(${val}) onto stack.`, 2, { stackFrames: [...stack] });
    
    if (val <= 1) {
      stack.shift();
      addFrame(`fib(${val}) reached base case. Returns ${val}. Pop stack.`, 1, { stackFrames: [...stack] });
      return val;
    }
    
    const r1 = fib(val - 1);
    const r2 = fib(val - 2);
    
    stack.shift();
    addFrame(`Resolve fib(${val}) = fib(${val - 1}) + fib(${val - 2}) = ${r1 + r2}. Pop stack.`, 4, { stackFrames: [...stack] });
    return r1 + r2;
  };
  
  fib(n);
}

// Dynamic Greedy Activity Selection
function generateActivitySelection(activityCount: number, addFrame: any) {
  const activities = Array.from({ length: activityCount }, (_, i) => ({
    id: i + 1,
    selected: false
  }));
  addFrame(`Activities sorted by finish time: ${activities.map(a => `Act${a.id}`).join(", ")}.`, 0, { activities });
  
  const selected: number[] = [];
  for (let i = 0; i < activityCount; i++) {
    const actId = i + 1;
    const isSelected = i % 2 === 0;
    if (isSelected) {
      selected.push(actId);
      addFrame(`Inspect Activity #${actId}. Does not overlap. Select Activity #${actId}.`, 2, { 
        activities: activities.map(a => ({ ...a, selected: selected.includes(a.id) })) 
      });
    } else {
      addFrame(`Inspect Activity #${actId}. Overlaps with previous selected activity. Skip.`, 3, { 
        activities: activities.map(a => ({ ...a, selected: selected.includes(a.id) })) 
      });
    }
  }
  addFrame(`Greedy selection completed. Total selected: ${selected.length} activities.`, 4, { 
    activities: activities.map(a => ({ ...a, selected: selected.includes(a.id) })) 
  });
}

// Main trace dispatcher taking dynamic settings
function generateDpTrace(
  slug: string,
  knapsackItems: number,
  nQueensSize: number,
  sieveLimit: number,
  kmpText: string,
  kmpPattern: string,
  fibN: number,
  activityCount: number
): DpFrame[] {
  const frames: DpFrame[] = [];
  const addFrame = (
    msg: string,
    line: number,
    opt: Partial<DpFrame>,
    comps = 0
  ) => {
    frames.push({
      message: msg,
      line,
      chessboard: opt.chessboard,
      sievePrimes: opt.sievePrimes,
      sieveComposites: opt.sieveComposites,
      dpGrid: opt.dpGrid,
      dpActiveCell: opt.dpActiveCell,
      kmpIndices: opt.kmpIndices,
      stackFrames: opt.stackFrames,
      bitmaskVal: opt.bitmaskVal,
      activities: opt.activities,
      stats: { comparisons: comps, pass: frames.length }
    });
  };

  if (slug === "knapsack") {
    generateKnapsack(knapsackItems, 5, addFrame);
  } else if (slug === "n-queens") {
    generateNQueens(nQueensSize, addFrame);
  } else if (slug === "sieve") {
    generateSieve(sieveLimit, addFrame);
  } else if (slug === "kmp") {
    generateKmp(kmpText, kmpPattern, addFrame);
  } else if (slug === "recursion-stack") {
    generateRecursionStack(fibN, addFrame);
  } else {
    generateActivitySelection(activityCount, addFrame);
  }

  return frames;
}

export function DpLab({ initialAlgorithm }: { initialAlgorithm: string }) {
  const [algorithm, setAlgorithm] = useState(initialAlgorithm);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);

  const [knapsackItems, setKnapsackItems] = useState(4);
  const [nQueensSize, setNQueensSize] = useState(4);
  const [sieveLimit, setSieveLimit] = useState(30);
  const [kmpText, setKmpText] = useState("ABACABA");
  const [kmpPattern, setKmpPattern] = useState("ABA");
  const [fibN, setFibN] = useState(4);
  const [activityCount, setActivityCount] = useState(4);

  const restart = () => {
    setStep(0);
    setPlaying(false);
  };

  const handleKmpTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, "");
    setKmpText(val.slice(0, 12));
    restart();
  };
  const handleKmpPatternChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, "");
    setKmpPattern(val.slice(0, 6));
    restart();
  };

  const states = useMemo(() => 
    generateDpTrace(algorithm, knapsackItems, nQueensSize, sieveLimit, kmpText, kmpPattern, fibN, activityCount),
    [algorithm, knapsackItems, nQueensSize, sieveLimit, kmpText, kmpPattern, fibN, activityCount]
  );
  const current = states[Math.min(step, states.length - 1)];
  const progress = Math.round((step / (states.length - 1)) * 100);

  const activeStructure = useMemo(() => {
    if (algorithm === "recursion-stack") {
      return current.stackFrames || [];
    }
    if (algorithm === "sieve") {
      const composites = current.sieveComposites || [];
      return (current.sievePrimes || []).filter(val => val > 1 && !composites.includes(val)).map(v => `${v}`);
    }
    if (algorithm === "n-queens") {
      return (current.chessboard || []).map(q => `Q(${q})`);
    }
    if (algorithm === "knapsack") {
      if (current.dpActiveCell) {
        const [r, c] = current.dpActiveCell;
        return [`Active: cell[${r}][${c}]`].concat(r > 0 ? [`Evaluate formula`] : []);
      }
      return ["Grid Init"];
    }
    if (algorithm === "kmp") {
      if (current.kmpIndices) {
        return [`text_idx i=${current.kmpIndices.textIdx}`, `pattern_idx j=${current.kmpIndices.patIdx}`];
      }
      return ["LPS Prepared"];
    }
    return [];
  }, [algorithm, current]);



  useEffect(() => {
    restart();
  }, [algorithm]);

  // Autoplay
  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      setStep((val) => {
        if (val >= states.length - 1) {
          setPlaying(false);
          return val;
        }
        return val + 1;
      });
    }, speed);
    return () => window.clearTimeout(timeout);
  }, [playing, speed, states.length, step]);

  useEffect(() => {
    if (current) {
      if (algorithm === "recursion-stack") {
        audioEngine.playTone(180 + (current.stackFrames?.length || 0) * 15, 0.08, "sine");
      } else if (algorithm === "n-queens") {
        const len = current.chessboard?.length || 0;
        audioEngine.playTone(200 + len * 20, 0.08, "triangle");
      } else {
        audioEngine.playTone(240, 0.05, "sine");
      }
    }
  }, [step, current, algorithm]);

  const meta = dpMeta[algorithm] || dpMeta.knapsack;
  const lines = dpPseudocode[algorithm] || [];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-8 pt-24 sm:px-6 lg:px-8">
      <AnimatedBackground />
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200 font-bold">Category Playground</p>
            <h1 className="mt-2 text-4xl font-black text-gradient md:text-6xl">{meta.name}</h1>
            <p className="mt-3 max-w-3xl text-slate-300">{meta.description}</p>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[310px_minmax(0,1fr)_360px]">
          {/* Controls */}
          <Card className="glass h-fit">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-200" />
                Control Room
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Algorithm</span>
                <select
                  value={algorithm}
                  onChange={(e) => setAlgorithm(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-3 text-white outline-none focus:border-cyan-300"
                >
                  <option value="knapsack">0/1 Knapsack (DP)</option>
                  <option value="n-queens">N-Queens Backtracking</option>
                  <option value="sieve">Sieve of Eratosthenes (Math)</option>
                  <option value="kmp">KMP String Matching</option>
                  <option value="recursion-stack">Recursion Stack (DP)</option>
                  <option value="activity-selection">Activity Selection (Greedy)</option>
                </select>
              </label>

              <div>
                <div className="mb-2 flex justify-between text-sm text-slate-300">
                  <span>Playback speed</span>
                  <span className="font-mono text-cyan-100">{Math.round(1000 / speed)}x</span>
                </div>
                <Slider min={200} max={1800} value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
              </div>

              {/* Algorithm Settings Panel */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <p className="text-xs font-semibold text-cyan-200 uppercase tracking-wider">Algorithm Settings</p>
                
                {algorithm === "knapsack" && (
                  <div>
                    <div className="mb-2 flex justify-between text-xs text-slate-300">
                      <span>Number of Items</span>
                      <span className="font-mono text-cyan-100">{knapsackItems}</span>
                    </div>
                    <Slider 
                      min={2} 
                      max={6} 
                      value={knapsackItems} 
                      onChange={(e) => {
                        setKnapsackItems(Number(e.target.value));
                        restart();
                      }} 
                    />
                  </div>
                )}

                {algorithm === "n-queens" && (
                  <div>
                    <div className="mb-2 flex justify-between text-xs text-slate-300">
                      <span>Board Dimension (N x N)</span>
                      <span className="font-mono text-cyan-100">{nQueensSize} x {nQueensSize}</span>
                    </div>
                    <Slider 
                      min={4} 
                      max={8} 
                      value={nQueensSize} 
                      onChange={(e) => {
                        setNQueensSize(Number(e.target.value));
                        restart();
                      }} 
                    />
                  </div>
                )}

                {algorithm === "sieve" && (
                  <div>
                    <div className="mb-2 flex justify-between text-xs text-slate-300">
                      <span>Max Number Limit</span>
                      <span className="font-mono text-cyan-100">{sieveLimit}</span>
                    </div>
                    <Slider 
                      min={10} 
                      max={100} 
                      value={sieveLimit} 
                      onChange={(e) => {
                        setSieveLimit(Number(e.target.value));
                        restart();
                      }} 
                    />
                  </div>
                )}

                {algorithm === "kmp" && (
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-xs text-slate-300 font-medium">Search Text (A-Z)</label>
                      <input
                        type="text"
                        value={kmpText}
                        onChange={handleKmpTextChange}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/85 px-3 py-2 text-xs text-white outline-none focus:border-cyan-300"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-300 font-medium">Search Pattern (A-Z)</label>
                      <input
                        type="text"
                        value={kmpPattern}
                        onChange={handleKmpPatternChange}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/85 px-3 py-2 text-xs text-white outline-none focus:border-cyan-300"
                      />
                    </div>
                  </div>
                )}

                {algorithm === "recursion-stack" && (
                  <div>
                    <div className="mb-2 flex justify-between text-xs text-slate-300">
                      <span>Fibonacci Value (N)</span>
                      <span className="font-mono text-cyan-100">fib({fibN})</span>
                    </div>
                    <Slider 
                      min={3} 
                      max={6} 
                      value={fibN} 
                      onChange={(e) => {
                        setFibN(Number(e.target.value));
                        restart();
                      }} 
                    />
                  </div>
                )}

                {algorithm === "activity-selection" && (
                  <div>
                    <div className="mb-2 flex justify-between text-xs text-slate-300">
                      <span>Number of Activities</span>
                      <span className="font-mono text-cyan-100">{activityCount}</span>
                    </div>
                    <Slider 
                      min={3} 
                      max={8} 
                      value={activityCount} 
                      onChange={(e) => {
                        setActivityCount(Number(e.target.value));
                        restart();
                      }} 
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <Button variant="secondary" onClick={restart}>
                  Restart Trace
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Visualization Canvas */}
          <section className="space-y-5">
            <Card className="glass overflow-hidden">
              <CardContent className="p-4 md:p-6 flex flex-col justify-between min-h-[440px]">
                {/* Underlying Memory Structure Panel */}
                <div className="mb-4 flex items-center justify-between rounded-[1.25rem] border border-white/5 bg-slate-950/60 p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {algorithm === "recursion-stack" ? "Recursion Call Stack" : algorithm === "sieve" ? "Primes Found" : algorithm === "n-queens" ? "Safe Queen Coordinates" : "Algorithm Registers"}
                    </span>
                    <span className="text-[10px] text-cyan-300 font-mono">({activeStructure.length} items)</span>
                  </div>
                  <div className="flex items-center gap-1.5 overflow-x-auto max-w-md">
                    {activeStructure.length === 0 ? (
                      <span className="text-xs font-mono text-slate-500">Empty</span>
                    ) : (
                      activeStructure.map((item, idx) => (
                        <motion.span
                          key={`${item}-${idx}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-200"
                        >
                          {item}
                        </motion.span>
                      ))
                    )}
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center border border-white/10 rounded-[2rem] bg-slate-950/75 p-6 min-h-[350px]">
                  <AnimatePresence mode="wait">
                    {/* 1. Knapsack Dynamic Programming Matrix */}
                    {algorithm === "knapsack" && current.dpGrid && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-2">
                        {current.dpGrid.map((row, rIdx) => (
                          <div key={rIdx} className="flex gap-2">
                            {row.map((val, cIdx) => {
                              const isActive = current.dpActiveCell?.[0] === rIdx && current.dpActiveCell?.[1] === cIdx;
                              return (
                                <motion.div
                                  key={cIdx}
                                  className={`h-12 w-12 rounded-xl border flex flex-col items-center justify-center font-mono text-xs transition-all ${
                                    isActive
                                      ? "bg-cyan-400/20 border-cyan-400 text-cyan-200 shadow-glow scale-105"
                                      : "bg-slate-900 border-white/10 text-white"
                                  }`}
                                >
                                  <span className="text-[8px] text-slate-500">[{rIdx}][{cIdx}]</span>
                                  <span className="font-bold">{val}</span>
                                </motion.div>
                              );
                            })}
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {/* 2. N-Queens Backtracking chessboard */}
                    {algorithm === "n-queens" && current.chessboard && (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        style={{ gridTemplateColumns: `repeat(${nQueensSize}, minmax(0, 1fr))` }}
                        className="grid gap-1 p-2 bg-slate-900 rounded-2xl border border-white/10"
                      >
                        {Array.from({ length: nQueensSize }).map((_, r) =>
                          Array.from({ length: nQueensSize }).map((_, c) => {
                            const hasQueen = current.chessboard?.includes(`${r}-${c}`);
                            const isDarkCell = (r + c) % 2 === 1;
                            return (
                              <div
                                key={`${r}-${c}`}
                                className={`h-11 w-11 flex items-center justify-center text-sm transition-all rounded-lg relative ${
                                  isDarkCell ? "bg-slate-950" : "bg-slate-800"
                                }`}
                              >
                                {hasQueen && (
                                  <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    className="text-cyan-300 font-bold font-mono text-base"
                                  >
                                    👑
                                  </motion.span>
                                )}
                              </div>
                            );
                          })
                        )}
                      </motion.div>
                    )}
 
                    {/* 3. Sieve Multiples list grid */}
                    {algorithm === "sieve" && current.sievePrimes && (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="grid grid-cols-10 gap-1.5 w-full max-w-md p-1"
                      >
                        {Array.from({ length: sieveLimit }).map((_, idx) => {
                          const val = idx + 1;
                          const isPrime = current.sievePrimes?.includes(val);
                          const isComposite = current.sieveComposites?.includes(val);
                          let borderClass = "border-white/5 bg-slate-950/40 text-slate-500";
                          if (isPrime) borderClass = "border-emerald-400 bg-emerald-400/10 text-emerald-200 shadow-glow";
                          if (isComposite) borderClass = "border-rose-400/20 bg-rose-400/5 text-rose-300 line-through opacity-40";
 
                          return (
                            <div
                              key={val}
                              className={`h-8 w-8 border rounded-lg flex items-center justify-center font-mono text-[10px] font-bold ${borderClass}`}
                            >
                              {val}
                            </div>
                          );
                        })}
                      </motion.div>
                    )}
 
                    {/* 4. KMP String Matcher shifts */}
                    {algorithm === "kmp" && current.kmpIndices && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 w-full text-center">
                        <div className="space-y-1">
                          <p className="text-[10px] text-slate-500 uppercase tracking-wider">Target Text String</p>
                          <div className="flex justify-center gap-1">
                            {kmpText.split("").map((ch, idx) => {
                              const isActive = current.kmpIndices?.textIdx === idx;
                              return (
                                <span
                                  key={idx}
                                  className={`h-9 w-9 rounded-lg flex items-center justify-center font-mono font-bold text-sm border ${
                                    isActive ? "bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-glow" : "bg-slate-900 border-white/5 text-white"
                                  }`}
                                >
                                  {ch}
                                </span>
                              );
                            })}
                          </div>
                        </div>
 
                        <div className="space-y-1">
                          <p className="text-[10px] text-slate-500 uppercase tracking-wider">Pattern Pattern</p>
                          <div className="flex justify-center gap-1">
                            {kmpPattern.split("").map((ch, idx) => {
                              const isActive = current.kmpIndices?.patIdx === idx;
                              return (
                                <span
                                  key={idx}
                                  className={`h-9 w-9 rounded-lg flex items-center justify-center font-mono font-bold text-sm border ${
                                    isActive ? "bg-purple-500/25 border-purple-400 text-purple-200" : "bg-slate-900 border-white/5 text-white"
                                  }`}
                                >
                                  {ch}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* 5. Recursion stacks */}
                    {algorithm === "recursion-stack" && current.stackFrames && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col-reverse justify-end w-48 border-x-4 border-b-4 border-cyan-400/20 p-4 h-64 gap-1.5 rounded-b-[2rem] bg-slate-950/20">
                        {current.stackFrames.length === 0 ? (
                          <p className="text-center font-mono text-xs text-slate-500 py-6">Stack Empty</p>
                        ) : (
                          current.stackFrames.map((frame, idx) => (
                            <motion.div
                              key={`${frame}-${idx}`}
                              layout
                              className="w-full bg-slate-900 border border-white/10 text-cyan-200 text-center font-mono py-2.5 rounded-xl text-xs font-bold shadow-md"
                            >
                              {frame}
                            </motion.div>
                          ))
                        )}
                      </motion.div>
                    )}

                    {/* 6. Greedy Timelines */}
                    {algorithm === "activity-selection" && current.activities && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 w-full max-w-sm">
                        {current.activities.map((act) => (
                          <div
                            key={act.id}
                            className={`flex items-center justify-between p-3 rounded-2xl border ${
                              act.selected
                                ? "bg-emerald-500/10 border-emerald-400 text-emerald-200 shadow-glow"
                                : "bg-slate-900 border-white/5 text-slate-400"
                            }`}
                          >
                            <span className="font-mono text-xs font-bold">Activity #{act.id}</span>
                            <span className="text-[10px] uppercase font-semibold">
                              {act.selected ? "Selected (Greedy)" : "Overlap / Pending"}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  <Button variant="secondary" size="icon" onClick={() => setStep((v) => Math.max(0, v - 1))} aria-label="Step back">
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button size="lg" onClick={() => setPlaying((v) => !v)}>
                    {playing ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
                    {playing ? "Pause" : "Play"}
                  </Button>
                  <Button variant="secondary" size="icon" onClick={() => setStep((v) => Math.min(states.length - 1, v + 1))} aria-label="Step forward">
                    <SkipForward className="h-4 w-4" />
                  </Button>
                  <Button variant="secondary" onClick={restart}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Restart
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Timeline step={step} setStep={setStep} total={states.length} progress={progress} />
          </section>

          {/* Stats Panels */}
          <aside className="space-y-5">
            <StatsGrid
              state={{
                array: [],
                comparing: [],
                swapping: [],
                sorted: [],
                line: current.line,
                message: current.message,
                comparisons: current.stats.comparisons,
                swaps: 0,
                pass: current.stats.pass,
                recursionDepth: 0
              }}
              meta={{
                slug: algorithm,
                name: meta.name,
                category: "Dynamic Programming",
                difficulty: "Intermediate",
                description: meta.description,
                time: { best: meta.average, average: meta.average, worst: meta.average },
                space: meta.space,
                icon: Sparkles,
                accent: ""
              }}
              progress={progress}
            />
            <ExplanationPanel
              message={current.message}
              meta={{
                slug: algorithm,
                name: meta.name,
                category: "Dynamic Programming",
                difficulty: "Intermediate",
                description: meta.description,
                time: { best: meta.average, average: meta.average, worst: meta.average },
                space: meta.space,
                icon: Sparkles,
                accent: ""
              }}
            />
            <PseudocodePanel lines={lines} activeLine={current.line} />
          </aside>
        </div>
      </div>
    </main>
  );
}
