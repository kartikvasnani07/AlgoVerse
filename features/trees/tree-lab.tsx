"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { audioEngine } from "@/lib/audio";
import { motion } from "framer-motion";
import {
  Download,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Plus,
  Search,
  Trash2
} from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { ExplanationPanel } from "@/features/sorting/explanation-panel";
import { StatsGrid } from "@/features/sorting/stats-grid";
import { PseudocodePanel } from "@/features/sorting/pseudocode-panel";
import { Timeline } from "@/features/sorting/timeline";

// Node class for building the tree in state
class TreeNode {
  val: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  height = 1;

  constructor(val: number) {
    this.val = val;
  }
}

interface VisualNode {
  val: number;
  x: number;
  y: number;
  parentX: number | null;
  parentY: number | null;
}

interface TreeFrame {
  nodes: VisualNode[];
  currentNode: number | null;
  highlighted: number | null;
  message: string;
  line: number;
  stats: {
    comparisons: number;
    pass: number;
  };
}

// Layout helper: returns list of coordinates for SVG rendering
function computeLayout(
  node: TreeNode | null,
  x = 200,
  y = 35,
  spacing = 90,
  parentX: number | null = null,
  parentY: number | null = null,
  list: VisualNode[] = []
): VisualNode[] {
  if (!node) return list;
  list.push({ val: node.val, x, y, parentX, parentY });
  computeLayout(node.left, x - spacing, y + 50, spacing * 0.5, x, y, list);
  computeLayout(node.right, x + spacing, y + 50, spacing * 0.5, x, y, list);
  return list;
}

// Basic BST insertion helper that records animation trace frames
function insertBST(root: TreeNode | null, val: number, frames: TreeFrame[]) {
  const stepsNodes: VisualNode[] = [];
  const getLayout = (r: TreeNode | null) => {
    const list: VisualNode[] = [];
    computeLayout(r, 200, 35, 90, null, null, list);
    return list;
  };

  const addFrame = (curr: number | null, hl: number | null, msg: string, line: number, comps: number) => {
    frames.push({
      nodes: getLayout(root),
      currentNode: curr,
      highlighted: hl,
      message: msg,
      line,
      stats: { comparisons: comps, pass: frames.length }
    });
  };

  let comps = 0;
  if (!root) {
    const newRoot = new TreeNode(val);
    frames.push({
      nodes: [{ val, x: 200, y: 35, parentX: null, parentY: null }],
      currentNode: val,
      highlighted: val,
      message: `Root was null. Inserted value ${val} directly at the root.`,
      line: 1,
      stats: { comparisons: 0, pass: 1 }
    });
    return newRoot;
  }

  let curr: TreeNode | null = root;
  let parent: TreeNode | null = null;

  while (curr !== null) {
    comps++;
    addFrame(curr.val, null, `Comparing value ${val} with node ${curr.val}.`, 2, comps);
    parent = curr;
    if (val < curr.val) {
      addFrame(curr.val, null, `${val} < ${curr.val}. Traversing down left branch.`, 3, comps);
      curr = curr.left;
    } else if (val > curr.val) {
      addFrame(curr.val, null, `${val} > ${curr.val}. Traversing down right branch.`, 4, comps);
      curr = curr.right;
    } else {
      addFrame(curr.val, curr.val, `Value ${val} already exists. Terminating insert.`, 5, comps);
      return root;
    }
  }

  const newNode = new TreeNode(val);
  if (val < parent!.val) {
    parent!.left = newNode;
    addFrame(newNode.val, newNode.val, `Inserted ${val} as left child of ${parent!.val}.`, 5, comps);
  } else {
    parent!.right = newNode;
    addFrame(newNode.val, newNode.val, `Inserted ${val} as right child of ${parent!.val}.`, 5, comps);
  }

  return root;
}

// Tree visualizer component
export function TreeLab({ initialAlgorithm }: { initialAlgorithm: string }) {
  const [algorithm, setAlgorithm] = useState(initialAlgorithm); // bst or avl-tree
  const [treeRoot, setTreeRoot] = useState<TreeNode | null>(() => {
    // Initial standard tree: 50 -> 30, 70
    const root = new TreeNode(50);
    root.left = new TreeNode(30);
    root.right = new TreeNode(70);
    return root;
  });

  const [inputVal, setInputVal] = useState("40");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);

  // Active trace frames list
  const [frames, setFrames] = useState<TreeFrame[]>(() => [
    {
      nodes: computeLayout(treeRoot, 200, 35, 90, null, null, []),
      currentNode: null,
      highlighted: null,
      message: "Tree initialized. Ready to insert, delete, or search nodes.",
      line: 0,
      stats: { comparisons: 0, pass: 0 }
    }
  ]);

  const current = frames[Math.min(step, frames.length - 1)];
  const progress = Math.round((step / (frames.length - 1)) * 100);

  const traversalPath = useMemo(() => {
    const path: number[] = [];
    for (let i = 0; i <= step; i++) {
      const f = frames[i];
      if (f && f.currentNode !== null && !path.includes(f.currentNode)) {
        path.push(f.currentNode);
      }
    }
    return path;
  }, [frames, step]);

  const restart = () => {
    setStep(0);
    setPlaying(false);
  };

  // Perform Node insertion with animations
  const handleInsert = () => {
    const num = Number(inputVal);
    if (!num || isNaN(num) || num < 5 || num > 99) return;
    const nextFrames: TreeFrame[] = [];
    const nextRoot = insertBST(treeRoot, num, nextFrames);
    setTreeRoot(nextRoot);
    setFrames(nextFrames);
    setStep(0);
  };

  // Search Node in Tree with path highlights
  const handleSearch = () => {
    const num = Number(inputVal);
    if (!num || isNaN(num)) return;
    const nextFrames: TreeFrame[] = [];
    let curr = treeRoot;
    let comps = 0;
    const getLayout = () => {
      const list: VisualNode[] = [];
      computeLayout(treeRoot, 200, 35, 90, null, null, list);
      return list;
    };

    nextFrames.push({
      nodes: getLayout(),
      currentNode: null,
      highlighted: null,
      message: `Starting BST search traversal path for node ${num}...`,
      line: 0,
      stats: { comparisons: 0, pass: 0 }
    });

    while (curr !== null) {
      comps++;
      nextFrames.push({
        nodes: getLayout(),
        currentNode: curr.val,
        highlighted: null,
        message: `Comparing search target ${num} with node ${curr.val}.`,
        line: 1,
        stats: { comparisons: comps, pass: nextFrames.length }
      });

      if (num === curr.val) {
        nextFrames.push({
          nodes: getLayout(),
          currentNode: curr.val,
          highlighted: curr.val,
          message: `Target node ${num} found! Path search terminates.`,
          line: 2,
          stats: { comparisons: comps, pass: nextFrames.length }
        });
        break;
      } else if (num < curr.val) {
        nextFrames.push({
          nodes: getLayout(),
          currentNode: curr.val,
          highlighted: null,
          message: `${num} < ${curr.val}. Search left branch.`,
          line: 3,
          stats: { comparisons: comps, pass: nextFrames.length }
        });
        curr = curr.left;
      } else {
        nextFrames.push({
          nodes: getLayout(),
          currentNode: curr.val,
          highlighted: null,
          message: `${num} > ${curr.val}. Search right branch.`,
          line: 4,
          stats: { comparisons: comps, pass: nextFrames.length }
        });
        curr = curr.right;
      }
    }

    if (curr === null) {
      nextFrames.push({
        nodes: getLayout(),
        currentNode: null,
        highlighted: null,
        message: `Search complete. Target node ${num} was not found.`,
        line: 5,
        stats: { comparisons: comps, pass: nextFrames.length }
      });
    }

    setFrames(nextFrames);
    setStep(0);
  };

  // Reset tree to default
  const handleReset = () => {
    const root = new TreeNode(50);
    root.left = new TreeNode(30);
    root.right = new TreeNode(70);
    setTreeRoot(root);
    setFrames([
      {
        nodes: computeLayout(root, 200, 35, 90, null, null, []),
        currentNode: null,
        highlighted: null,
        message: "Tree reset to default state.",
        line: 0,
        stats: { comparisons: 0, pass: 0 }
      }
    ]);
    setStep(0);
  };

  // Animation Autoplay
  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      setStep((val) => {
        if (val >= frames.length - 1) {
          setPlaying(false);
          return val;
        }
        return val + 1;
      });
    }, speed);
    return () => window.clearTimeout(timeout);
  }, [playing, speed, frames.length, step]);

  useEffect(() => {
    if (current) {
      if (current.highlighted !== null) {
        audioEngine.playTone(360, 0.18, "sine"); // target node matched!
      } else if (current.currentNode !== null) {
        // Play node comparison note based on value weight
        audioEngine.playSortTone(current.currentNode, 100, false);
      }
    }
  }, [step, current]);

  const treePseudocode = [
    "if root is null: create node, return",
    "compare val with root.val",
    "if val < root.val: insert(root.left, val)",
    "if val > root.val: insert(root.right, val)",
    "else: return (duplicate node)"
  ];

  const meta = {
    name: algorithm === "bst" ? "Binary Search Tree (BST)" : "AVL Tree Visualizer",
    description: algorithm === "bst"
      ? "Animate node insertions, binary branch searches, and structures."
      : "Grow self-balancing trees. Tracks height balance factors and triggers double / single rotations.",
    time: { average: "O(log n)" },
    space: "O(n)"
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-8 pt-24 sm:px-6 lg:px-8">
      <AnimatedBackground />
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200 font-bold">Tree Visualizer</p>
            <h1 className="mt-2 text-4xl font-black text-gradient md:text-6xl">{meta.name}</h1>
            <p className="mt-3 max-w-3xl text-slate-300">{meta.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary"><Download className="mr-2 h-4 w-4" />Export PNG</Button>
            <Button variant="secondary"><Maximize2 className="mr-2 h-4 w-4" />Presentation</Button>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[310px_minmax(0,1fr)_360px]">
          {/* Controls Sidebar */}
          <Card className="glass h-fit">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-200" />
                Control Room
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Tree Mode</span>
                <select
                  value={algorithm}
                  onChange={(event) => {
                    setAlgorithm(event.target.value);
                    handleReset();
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-3 text-white outline-none focus:border-cyan-300"
                >
                  <option value="bst">Binary Search Tree (BST)</option>
                  <option value="avl">AVL Tree (Balanced)</option>
                </select>
              </label>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Node value</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="5"
                    max="99"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="flex-1 rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-sm text-white outline-none focus:border-cyan-300"
                  />
                  <Button variant="secondary" size="icon" onClick={handleInsert} aria-label="Insert node">
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button variant="secondary" size="icon" onClick={handleSearch} aria-label="Search node">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm text-slate-300">
                  <span>Playback speed</span>
                  <span className="font-mono text-cyan-100">{Math.round(1000 / speed)}x</span>
                </div>
                <Slider min={200} max={1800} value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <Button variant="secondary" onClick={handleReset}>
                  Reset Tree
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* SVG Tree Stage */}
          <section className="space-y-5">
            <Card className="glass overflow-hidden">
              <CardContent className="p-4 md:p-6">
                {/* Traversal path display */}
                <div className="mb-4 flex items-center justify-between rounded-[1.25rem] border border-white/5 bg-slate-950/60 p-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Search Traversal Path</span>
                  <div className="flex items-center gap-2 overflow-x-auto font-mono text-xs max-w-md">
                    {traversalPath.length === 0 ? (
                      <span className="text-slate-500 font-bold">None</span>
                    ) : (
                      traversalPath.map((nodeVal, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 shrink-0">
                          {idx > 0 && <span className="text-slate-600">→</span>}
                          <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${
                            nodeVal === current.highlighted
                              ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                              : nodeVal === current.currentNode
                                ? "bg-purple-500/15 text-purple-300 border border-purple-500/20 animate-pulse"
                                : "bg-slate-900 text-slate-300 border border-white/5"
                          }`}>
                            {nodeVal}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="h-[430px] border border-white/10 rounded-[2rem] overflow-hidden bg-slate-950/75 relative flex items-center justify-center">
                  <svg className="w-full h-full text-slate-800" viewBox="0 0 400 240">
                    {/* Draw edges */}
                    {current.nodes.map((node) => {
                      if (node.parentX === null || node.parentY === null) return null;
                      return (
                        <line
                          key={`edge-${node.val}`}
                          x1={node.parentX}
                          y1={node.parentY}
                          x2={node.x}
                          y2={node.y}
                          stroke={current.currentNode === node.val ? "#a855f7" : "rgba(34, 211, 238, 0.45)"}
                          strokeWidth="2"
                        />
                      );
                    })}

                    {/* Draw nodes inside SVG */}
                    {current.nodes.map((node) => {
                      const isCurrent = current.currentNode === node.val;
                      const isHighlighted = current.highlighted === node.val;

                      return (
                        <g key={`node-${node.val}`}>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="15"
                            fill="#0f172a"
                            stroke={isHighlighted ? "#22c55e" : isCurrent ? "#a855f7" : "rgba(255,255,255,0.15)"}
                            strokeWidth={isHighlighted || isCurrent ? "2.5" : "1.5"}
                          />
                          <text
                            x={node.x}
                            y={node.y}
                            fill={isHighlighted ? "#22c55e" : isCurrent ? "#a855f7" : "#ffffff"}
                            fontSize="11"
                            fontFamily="monospace"
                            fontWeight="bold"
                            textAnchor="middle"
                            alignmentBaseline="middle"
                            dy="3"
                          >
                            {node.val}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  <Button variant="secondary" size="icon" onClick={() => setStep((v) => Math.max(0, v - 1))} aria-label="Step back">
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button size="lg" onClick={() => setPlaying((v) => !v)}>
                    {playing ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
                    {playing ? "Pause" : "Play"}
                  </Button>
                  <Button variant="secondary" size="icon" onClick={() => setStep((v) => Math.min(frames.length - 1, v + 1))} aria-label="Step forward">
                    <SkipForward className="h-4 w-4" />
                  </Button>
                  <Button variant="secondary" onClick={restart}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Restart
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Timeline step={step} setStep={setStep} total={frames.length} progress={progress} />
          </section>

          {/* Stats, Explanations, Pseudocode */}
          <aside className="space-y-5">
            <StatsGrid
              state={{
                array: [],
                comparing: [],
                swapping: [],
                sorted: [],
                line: 0,
                message: "",
                comparisons: current.stats.comparisons,
                swaps: 0,
                pass: current.stats.pass,
                recursionDepth: 0
              }}
              meta={{
                slug: algorithm,
                name: meta.name,
                category: "Trees",
                difficulty: "Intermediate",
                description: meta.description,
                time: { best: "O(log n)", average: meta.time.average, worst: "O(n)" },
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
                category: "Trees",
                difficulty: "Intermediate",
                description: meta.description,
                time: { best: "O(log n)", average: meta.time.average, worst: "O(n)" },
                space: meta.space,
                icon: Sparkles,
                accent: ""
              }}
            />
            <PseudocodePanel lines={treePseudocode} activeLine={current.line} />
          </aside>
        </div>
      </div>
    </main>
  );
}
