"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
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

const searchPseudocode: Record<string, string[]> = {
  "linear-search": [
    "for each index i from 0 to n-1",
    "  if array[i] == target",
    "    return i (found)",
    "return -1 (not found)"
  ],
  "binary-search": [
    "low = 0, high = n-1",
    "while low <= high",
    "  mid = floor((low + high) / 2)",
    "  if array[mid] == target: return mid",
    "  if array[mid] < target: low = mid + 1",
    "  else: high = mid - 1"
  ]
};

interface SearchFrame {
  comparingIdx: number | null;
  foundIdx: number | null;
  low: number | null;
  high: number | null;
  mid: number | null;
  message: string;
  line: number;
  stats: {
    comparisons: number;
    pass: number;
  };
}

function generateSearchTrace(algorithm: string, array: number[], target: number): SearchFrame[] {
  const frames: SearchFrame[] = [];
  const addFrame = (
    comparingIdx: number | null,
    foundIdx: number | null,
    low: number | null,
    high: number | null,
    mid: number | null,
    message: string,
    line: number,
    comps: number
  ) => {
    frames.push({
      comparingIdx,
      foundIdx,
      low,
      high,
      mid,
      message,
      line,
      stats: { comparisons: comps, pass: frames.length }
    });
  };

  addFrame(null, null, null, null, null, `Array initialized. Target is ${target}.`, 0, 0);

  if (algorithm === "linear-search") {
    let comps = 0;
    for (let i = 0; i < array.length; i++) {
      comps++;
      addFrame(i, null, null, null, null, `Comparing index ${i} (value ${array[i]}) with target ${target}.`, 1, comps);
      if (array[i] === target) {
        addFrame(null, i, null, null, null, `Found target ${target} at index ${i}!`, 2, comps);
        return frames;
      }
    }
    addFrame(null, null, null, null, null, `Scanned full array. Target ${target} was not found.`, 3, comps);
  } else {
    // Binary Search (assumes array is sorted)
    const sorted = [...array].sort((a, b) => a - b);
    let low = 0;
    let high = sorted.length - 1;
    let comps = 0;

    addFrame(null, null, low, high, null, `Initialize low pointer = ${low}, high pointer = ${high}.`, 0, 0);

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      comps++;
      addFrame(null, null, low, high, mid, `Calculate mid index = floor((${low} + ${high}) / 2) = ${mid}.`, 2, comps - 1);
      addFrame(mid, null, low, high, mid, `Comparing mid element array[${mid}] (${sorted[mid]}) with target ${target}.`, 3, comps);

      if (sorted[mid] === target) {
        addFrame(null, mid, low, high, mid, `Match found! Target ${target} is at index ${mid}.`, 3, comps);
        return frames;
      }

      if (sorted[mid] < target) {
        low = mid + 1;
        addFrame(null, null, low, high, mid, `${sorted[mid]} < ${target}. Move low pointer to mid + 1 = ${low}.`, 4, comps);
      } else {
        high = mid - 1;
        addFrame(null, null, low, high, mid, `${sorted[mid]} > ${target}. Move high pointer to mid - 1 = ${high}.`, 5, comps);
      }
    }

    addFrame(null, null, low, high, null, `Low > High. Target ${target} not found in array.`, 3, comps);
  }

  return frames;
}

export function SearchingLab({ initialAlgorithm }: { initialAlgorithm: string }) {
  const [algorithm, setAlgorithm] = useState(initialAlgorithm === "binary-search" ? "binary-search" : "linear-search");
  const [arraySize, setArraySize] = useState(16);
  const [targetVal, setTargetVal] = useState(42);
  const [speed, setSpeed] = useState(600);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Generate a random array
  const [array, setArray] = useState<number[]>(() => {
    return Array.from({ length: 16 }, () => Math.floor(Math.random() * 85) + 15);
  });

  const activeArray = useMemo(() => {
    if (algorithm === "binary-search") {
      return [...array].sort((a, b) => a - b);
    }
    return array;
  }, [array, algorithm]);

  const states = useMemo(() => generateSearchTrace(algorithm, activeArray, targetVal), [algorithm, activeArray, targetVal]);
  const current = states[Math.min(step, states.length - 1)];
  const progress = Math.round((step / (states.length - 1)) * 100);

  const randomize = () => {
    setArray(Array.from({ length: arraySize }, () => Math.floor(Math.random() * 85) + 15));
    // Pick a random element from the array to guarantee it exists occasionally
    const tempArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 85) + 15);
    setArray(tempArray);
    if (Math.random() > 0.45) {
      setTargetVal(tempArray[Math.floor(Math.random() * tempArray.length)]);
    } else {
      setTargetVal(Math.floor(Math.random() * 85) + 15);
    }
    setStep(0);
    setPlaying(false);
  };

  const restart = () => {
    setStep(0);
    setPlaying(false);
  };

  useEffect(() => {
    randomize();
  }, [arraySize, algorithm]);

  // Animation loop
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
      if (current.foundIdx !== null) {
        audioEngine.playTone(330, 0.18, "sine"); // lower, warm success chime
      } else if (current.comparingIdx !== null) {
        const val = activeArray[current.comparingIdx] ?? 30;
        audioEngine.playSortTone(val, maxVal, false);
      } else if (current.mid !== null) {
        const val = activeArray[current.mid] ?? 40;
        audioEngine.playTone(220, 0.08, "triangle"); // lower pivot indicator tone
      }
    }
  }, [step, current]);

  const meta = {
    name: algorithm === "binary-search" ? "Binary Search" : "Linear Search",
    description: algorithm === "binary-search"
      ? "Divide and conquer on a sorted list. Checks mid and trims search range in halves."
      : "Sequentially scans every item. Simplest search logic but operates in O(n) linear time.",
    time: { best: "O(1)", average: algorithm === "binary-search" ? "O(log n)" : "O(n)", worst: algorithm === "binary-search" ? "O(log n)" : "O(n)" },
    space: "O(1)"
  };

  const maxVal = Math.max(...activeArray, 1);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-8 pt-24 sm:px-6 lg:px-8">
      <AnimatedBackground />
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200 font-bold">Search Visualizer</p>
            <h1 className="mt-2 text-4xl font-black text-gradient md:text-6xl">{meta.name}</h1>
            <p className="mt-3 max-w-3xl text-slate-300">{meta.description}</p>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[310px_minmax(0,1fr)_360px]">
          {/* Controls Panel */}
          <Card className="glass h-fit">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-200" />
                Control Room
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Search Algorithm</span>
                <select
                  value={algorithm}
                  onChange={(e) => {
                    setAlgorithm(e.target.value);
                    restart();
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-3 text-white outline-none focus:border-cyan-300"
                >
                  <option value="linear-search">Linear Search</option>
                  <option value="binary-search">Binary Search (Sorted)</option>
                </select>
              </label>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Target Value</label>
                <input
                  type="number"
                  value={targetVal}
                  onChange={(e) => {
                    setTargetVal(Number(e.target.value));
                    restart();
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-sm text-white outline-none focus:border-cyan-300"
                />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm text-slate-300">
                  <span>Array Size</span>
                  <span className="font-mono text-cyan-100">{arraySize}</span>
                </div>
                <Slider min={8} max={24} value={arraySize} onChange={(event) => setArraySize(Number(event.target.value))} />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm text-slate-300">
                  <span>Playback speed</span>
                  <span className="font-mono text-cyan-100">{Math.round(1000 / speed)}x</span>
                </div>
                <Slider min={200} max={1800} value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <Button variant="secondary" onClick={randomize}>
                  Randomize Array
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Visualization Stage */}
          <section className="space-y-5">
            <Card className="glass overflow-hidden">
              <CardContent className="p-4 md:p-6">
                {/* Search Range Pointer visualizer panel */}
                <div className="mb-4 flex items-center justify-between rounded-[1.25rem] border border-white/5 bg-slate-950/60 p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Search Boundaries</span>
                    {current.low !== null && current.high !== null ? (
                      <span className="text-[10px] text-cyan-300 font-mono">
                        (Active Range: Index {current.low} to {current.high})
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500 font-mono">(Scan-mode)</span>
                    )}
                  </div>
                  <div className="flex gap-4 font-mono text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">low:</span>
                      <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${current.low !== null ? "bg-cyan-400/10 text-cyan-200" : "text-slate-500"}`}>
                        {current.low !== null ? current.low : "Ø"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">mid:</span>
                      <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${current.mid !== null ? "bg-purple-500/15 text-purple-300" : "text-slate-500"}`}>
                        {current.mid !== null ? current.mid : "Ø"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">high:</span>
                      <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${current.high !== null ? "bg-cyan-400/10 text-cyan-200" : "text-slate-500"}`}>
                        {current.high !== null ? current.high : "Ø"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative flex h-[380px] items-end gap-1 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/75 p-4 md:gap-2 md:p-6">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,.12),transparent_45%)]" />
                  {activeArray.map((value, index) => {
                    const height = Math.max(7, (value / maxVal) * 100);
                    const isComparing = current.comparingIdx === index;
                    const isFound = current.foundIdx === index;
                    const isMid = current.mid === index;
                    const isRange = current.low !== null && current.high !== null && index >= current.low && index <= current.high;

                    let color = "from-blue-600 via-cyan-500 to-cyan-100 shadow-cyan-300/20";
                    if (isFound) {
                      color = "from-emerald-500 to-lime-200 shadow-emerald-300/40";
                    } else if (isComparing) {
                      color = "from-yellow-500 to-amber-100 shadow-yellow-300/40";
                    } else if (isMid) {
                      color = "from-purple-600 to-fuchsia-200 shadow-purple-300/40";
                    } else if (current.low !== null && current.high !== null && !isRange) {
                      color = "from-slate-800 to-slate-900 opacity-20 border-transparent shadow-none";
                    }

                    return (
                      <motion.div
                        key={index}
                        layout
                        className={`relative flex-1 rounded-t-xl bg-gradient-to-t ${color} shadow-lg`}
                        style={{ height: `${height}%`, minHeight: 18 }}
                        animate={{
                          scaleY: isComparing || isFound ? 1.08 : 1,
                          y: isComparing ? -8 : 0
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      >
                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 font-mono text-xs text-slate-300">
                          {value}
                        </span>
                      </motion.div>
                    );
                  })}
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

          {/* Sidebars Panel */}
          <aside className="space-y-5">
            <StatsGrid
              state={{
                array: activeArray,
                comparing: current.comparingIdx !== null ? [current.comparingIdx] : [],
                swapping: [],
                sorted: current.foundIdx !== null ? [current.foundIdx] : [],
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
                category: "Searching",
                difficulty: "Intermediate",
                description: meta.description,
                time: meta.time,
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
                category: "Searching",
                difficulty: "Intermediate",
                description: meta.description,
                time: meta.time,
                space: meta.space,
                icon: Sparkles,
                accent: ""
              }}
            />
            <PseudocodePanel lines={searchPseudocode[algorithm]} activeLine={current.line} />
          </aside>
        </div>
      </div>
    </main>
  );
}
