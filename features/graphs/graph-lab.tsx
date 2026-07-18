"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { audioEngine } from "@/lib/audio";
import {
  Background,
  Controls,
  ReactFlow,
  useNodesState,
  useEdgesState,
  MarkerType
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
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

// Graph metadata
const graphMeta: Record<string, any> = {
  bfs: {
    name: "Breadth First Search (BFS)",
    description: "Explore neighbors layer-by-layer using a FIFO Queue.",
    average: "O(V + E)",
    space: "O(V)"
  },
  dfs: {
    name: "Depth First Search (DFS)",
    description: "Explore deep into paths and backtrack using a LIFO Stack.",
    average: "O(V + E)",
    space: "O(V)"
  },
  dijkstra: {
    name: "Dijkstra's Algorithm",
    description: "Find the shortest path from Source node A using greedy relaxation.",
    average: "O(E log V)",
    space: "O(V)"
  },
  prim: {
    name: "Prim's Algorithm",
    description: "Grow a Minimum Spanning Tree (MST) greedily from Source node A.",
    average: "O(E log V)",
    space: "O(V)"
  }
};

const graphPseudocode: Record<string, string[]> = {
  bfs: [
    "enqueue source node, mark visited",
    "while queue is not empty",
    "  dequeue node u",
    "  for each unvisited neighbor v of u",
    "    mark v visited, enqueue v"
  ],
  dfs: [
    "push source node onto stack",
    "while stack is not empty",
    "  pop node u",
    "  if u is not visited",
    "    mark u visited",
    "    for each neighbor v of u",
    "      push v onto stack"
  ],
  dijkstra: [
    "initialize dist[v] = infinity, dist[source] = 0",
    "while priority queue Q is not empty",
    "  extract u with min distance",
    "  for each neighbor v of u",
    "    alt = dist[u] + weight(u, v)",
    "    if alt < dist[v]",
    "      dist[v] = alt, update parent"
  ],
  prim: [
    "initialize key[v] = infinity, visited[v] = false",
    "key[source] = 0, parent[source] = null",
    "while not all vertices in MST",
    "  extract u with min key, add u to MST",
    "  for each unvisited neighbor v of u",
    "    if weight(u, v) < key[v]",
    "      key[v] = weight(u, v), parent[v] = u"
  ]
};

// Nodes
const initialNodes = [
  { id: "A", position: { x: 50, y: 120 }, data: { label: "A" } },
  { id: "B", position: { x: 180, y: 40 }, data: { label: "B" } },
  { id: "C", position: { x: 180, y: 200 }, data: { label: "C" } },
  { id: "D", position: { x: 300, y: 40 }, data: { label: "D" } },
  { id: "E", position: { x: 300, y: 200 }, data: { label: "E" } },
  { id: "F", position: { x: 420, y: 120 }, data: { label: "F" } }
];

const initialEdges = [
  { id: "A-B", source: "A", target: "B", label: "4", type: "straight", animated: false },
  { id: "A-C", source: "A", target: "C", label: "2", type: "straight", animated: false },
  { id: "B-C", source: "B", target: "C", label: "1", type: "straight", animated: false },
  { id: "B-D", source: "B", target: "D", label: "5", type: "straight", animated: false },
  { id: "C-E", source: "C", target: "E", label: "3", type: "straight", animated: false },
  { id: "D-E", source: "D", target: "E", label: "2", type: "straight", animated: false },
  { id: "D-F", source: "D", target: "F", label: "3", type: "straight", animated: false },
  { id: "E-F", source: "E", target: "F", label: "4", type: "straight", animated: false }
];

interface GraphFrame {
  currentNode: string | null;
  visited: string[];
  activeEdges: string[];
  finalEdges: string[];
  message: string;
  line: number;
  stats: {
    comparisons: number;
    swaps: number;
    pass: number;
  };
  queueStructure?: string[];
}

// Adjacency list mapping coordinates for dynamically tracing BFS, DFS, Dijkstra, Prim
const adjacencyList: Record<string, { node: string; weight: number; edgeId: string }[]> = {
  A: [{ node: "B", weight: 4, edgeId: "A-B" }, { node: "C", weight: 2, edgeId: "A-C" }],
  B: [{ node: "A", weight: 4, edgeId: "A-B" }, { node: "C", weight: 1, edgeId: "B-C" }, { node: "D", weight: 5, edgeId: "B-D" }],
  C: [{ node: "A", weight: 2, edgeId: "A-C" }, { node: "B", weight: 1, edgeId: "B-C" }, { node: "E", weight: 3, edgeId: "C-E" }],
  D: [{ node: "B", weight: 5, edgeId: "B-D" }, { node: "E", weight: 2, edgeId: "D-E" }, { node: "F", weight: 3, edgeId: "D-F" }],
  E: [{ node: "C", weight: 3, edgeId: "C-E" }, { node: "D", weight: 2, edgeId: "D-E" }, { node: "F", weight: 4, edgeId: "E-F" }],
  F: [{ node: "D", weight: 3, edgeId: "D-F" }, { node: "E", weight: 4, edgeId: "E-F" }]
};

// Generate frames dynamically based on starting source node selection
function generateGraphTrace(slug: string, source: string): GraphFrame[] {
  const frames: GraphFrame[] = [];
  const addFrame = (
    currentNode: string | null,
    visited: string[],
    activeEdges: string[],
    finalEdges: string[],
    message: string,
    line: number,
    pass = 0,
    comps = 0,
    swaps = 0,
    queueStructure?: string[]
  ) => {
    frames.push({
      currentNode,
      visited: [...visited],
      activeEdges: [...activeEdges],
      finalEdges: [...finalEdges],
      message,
      line,
      stats: { comparisons: comps, swaps, pass },
      queueStructure: queueStructure ? [...queueStructure] : []
    });
  };

  addFrame(null, [], [], [], `Graph loaded. Node ${source} is selected as the Source Node.`, 0);

  if (slug === "bfs") {
    const queue: string[] = [source];
    const visited: string[] = [source];
    const finalEdges: string[] = [];
    
    addFrame(source, visited, [], [], `Enqueue source node ${source} and mark it visited.`, 0, 1, 0, 0, queue);
    
    let comps = 0;
    let swaps = 0;
    let stepCount = 1;
    
    while (queue.length > 0) {
      const u = queue.shift()!;
      addFrame(u, visited, [], finalEdges, `Dequeue ${u}. Inspecting its neighbor connections.`, 2, stepCount, comps, swaps, queue);
      stepCount++;
      
      const neighbors = adjacencyList[u] || [];
      const currentNeighborsEdges = neighbors.map(n => n.edgeId);
      
      addFrame(u, visited, currentNeighborsEdges, finalEdges, `Evaluating connections out of node ${u}.`, 3, stepCount, comps, swaps, queue);
      stepCount++;
      
      for (const neighbor of neighbors) {
        const v = neighbor.node;
        const edge = neighbor.edgeId;
        comps++;
        if (!visited.includes(v)) {
          visited.push(v);
          queue.push(v);
          finalEdges.push(edge);
          swaps++;
          addFrame(v, visited, [edge], finalEdges, `Neighbor ${v} is unvisited. Enqueue and mark visited.`, 4, stepCount, comps, swaps, queue);
          stepCount++;
        } else {
          addFrame(u, visited, [edge], finalEdges, `Neighbor ${v} is already visited. Skip.`, 3, stepCount, comps, swaps, queue);
          stepCount++;
        }
      }
    }
    addFrame(null, visited, [], finalEdges, `All reachable nodes visited. BFS completed.`, 1, stepCount, comps, swaps, queue);
  } else if (slug === "dfs") {
    const stack: string[] = [source];
    const visited: string[] = [];
    const finalEdges: string[] = [];
    
    addFrame(source, visited, [], [], `Push source node ${source} onto Stack.`, 0, 1, 0, 0, stack);
    
    let comps = 0;
    let swaps = 0;
    let stepCount = 1;
    const parentMap: Record<string, string> = {};
    
    while (stack.length > 0) {
      const u = stack.pop()!;
      if (!visited.includes(u)) {
        visited.push(u);
        if (parentMap[u]) {
          const edgeId = [parentMap[u], u].sort().join("-");
          if (!finalEdges.includes(edgeId)) {
            finalEdges.push(edgeId);
            swaps++;
          }
        }
        addFrame(u, visited, [], finalEdges, `Pop ${u} from Stack. Mark visited.`, 4, stepCount, comps, swaps, stack);
        stepCount++;
        
        const neighbors = adjacencyList[u] || [];
        const edgesToHighlight = neighbors.map(n => n.edgeId);
        
        // Push neighbors to stack
        for (const neighbor of neighbors) {
          const v = neighbor.node;
          if (!visited.includes(v)) {
            stack.push(v);
            parentMap[v] = u;
          }
        }
        
        addFrame(u, visited, edgesToHighlight, finalEdges, `Pushing unvisited neighbors of ${u} onto Stack.`, 5, stepCount, comps, swaps, stack);
        stepCount++;
      } else {
        addFrame(u, visited, [], finalEdges, `Popped node ${u} is already visited. Skip.`, 3, stepCount, comps, swaps, stack);
        stepCount++;
      }
    }
    addFrame(null, visited, [], finalEdges, `Stack is empty. DFS completed.`, 4, stepCount, comps, swaps, stack);
  } else if (slug === "dijkstra") {
    const dist: Record<string, number> = {};
    const parent: Record<string, string> = {};
    const visited: string[] = [];
    const finalEdges: string[] = [];
    const allNodes = ["A", "B", "C", "D", "E", "F"];
    
    for (const node of allNodes) {
      dist[node] = Infinity;
    }
    dist[source] = 0;
    
    const getQueueStr = () => {
      return allNodes
        .filter(n => !visited.includes(n) && dist[n] !== Infinity)
        .map(n => `${n}:${dist[n]}`);
    };
    
    addFrame(source, [], [], [], `Initialize dist[${source}]=0, others=infinity. Extract min node.`, 1, 1, 0, 0, getQueueStr());
    
    let comps = 0;
    let swaps = 0;
    let stepCount = 1;
    
    while (visited.length < allNodes.length) {
      let u: string | null = null;
      let minDist = Infinity;
      for (const node of allNodes) {
        if (!visited.includes(node) && dist[node] < minDist) {
          minDist = dist[node];
          u = node;
        }
      }
      
      if (u === null || minDist === Infinity) break;
      visited.push(u);
      if (parent[u]) {
        const edgeId = [parent[u], u].sort().join("-");
        if (!finalEdges.includes(edgeId)) {
          finalEdges.push(edgeId);
          swaps++;
        }
      }
      
      addFrame(u, visited, [], finalEdges, `Extract node ${u} with minimum distance (${minDist}).`, 1, stepCount, comps, swaps, getQueueStr());
      stepCount++;
      
      const neighbors = adjacencyList[u] || [];
      const edgeIds = neighbors.map(n => n.edgeId);
      addFrame(u, visited, edgeIds, finalEdges, `Relaxing neighbors of node ${u}.`, 3, stepCount, comps, swaps, getQueueStr());
      stepCount++;
      
      for (const neighbor of neighbors) {
        const v = neighbor.node;
        const weight = neighbor.weight;
        const edgeId = neighbor.edgeId;
        comps++;
        
        if (!visited.includes(v)) {
          const alt = dist[u] + weight;
          if (alt < dist[v]) {
            dist[v] = alt;
            parent[v] = u;
            swaps++;
            addFrame(v, visited, [edgeId], finalEdges, `Relax path to ${v}: dist[${v}] = ${alt} (parent: ${u}).`, 3, stepCount, comps, swaps, getQueueStr());
            stepCount++;
          } else {
            addFrame(u, visited, [edgeId], finalEdges, `Current path to ${v} (${dist[v]}) is better than alt (${alt}).`, 3, stepCount, comps, swaps, getQueueStr());
            stepCount++;
          }
        }
      }
    }
    addFrame(null, visited, [], finalEdges, `Dijkstra completed. Shortest paths found.`, 1, stepCount, comps, swaps, []);
  } else if (slug === "prim") {
    const visited: string[] = [source];
    const finalEdges: string[] = [];
    const allNodes = ["A", "B", "C", "D", "E", "F"];
    
    const getQueueStr = (active: string[]) => {
      const uniqueTargets = new Set<string>();
      active.forEach(e => {
        const [n1, n2] = e.split("-");
        const target = visited.includes(n1) ? n2 : n1;
        uniqueTargets.add(target);
      });
      return Array.from(uniqueTargets).map(t => `${t}`);
    };
    
    addFrame(source, visited, [], [], `Start MST search from source node ${source}.`, 0, 1, 0, 0, []);
    
    let comps = 0;
    let swaps = 0;
    let stepCount = 2;
    
    while (visited.length < allNodes.length) {
      let minEdge: { u: string; v: string; weight: number; edgeId: string } | null = null;
      let minWeight = Infinity;
      
      const activeEdges: string[] = [];
      for (const u of visited) {
        const neighbors = adjacencyList[u] || [];
        for (const neighbor of neighbors) {
          const v = neighbor.node;
          const edgeId = neighbor.edgeId;
          if (!visited.includes(v)) {
            activeEdges.push(edgeId);
            comps++;
            if (neighbor.weight < minWeight) {
              minWeight = neighbor.weight;
              minEdge = { u, v, weight: neighbor.weight, edgeId };
            }
          }
        }
      }
      
      if (!minEdge) break;
      
      addFrame(minEdge.u, visited, activeEdges, finalEdges, `Inspecting cut-crossing edges. Min weight is ${minEdge.edgeId} (${minWeight}).`, 3, stepCount, comps, swaps, getQueueStr(activeEdges));
      stepCount++;
      
      visited.push(minEdge.v);
      finalEdges.push(minEdge.edgeId);
      swaps++;
      
      addFrame(minEdge.v, visited, [minEdge.edgeId], finalEdges, `Add node ${minEdge.v} to MST. Enforce edge ${minEdge.edgeId}.`, 4, stepCount, comps, swaps, getQueueStr(activeEdges));
      stepCount++;
    }
    addFrame(null, visited, [], finalEdges, `Prim's algorithm completed. MST spans all nodes.`, 1, stepCount, comps, swaps, []);
  }

  return frames;
}

const graphStructures: Record<string, string[][]> = {
  bfs: [
    [],
    ["A"],
    ["B", "C"],
    ["B", "C"],
    ["C", "D"],
    ["C", "D"],
    ["D", "E"],
    ["D", "E"],
    ["E", "F"],
    ["E", "F"],
    ["F"],
    ["F"],
    []
  ],
  dfs: [
    [],
    ["A"],
    ["C", "B"],
    ["B"],
    ["E", "B"],
    ["B"],
    ["D"],
    ["F", "E"],
    ["E"],
    []
  ],
  dijkstra: [
    [],
    ["A:0"],
    ["C:2", "B:4"],
    ["B:3", "E:5"],
    ["E:5", "D:8"],
    ["D:7", "F:9"],
    ["F:9"],
    []
  ],
  prim: [
    [],
    ["A:0"],
    ["C:2", "B:4"],
    ["B:1", "E:3"],
    ["E:3", "D:5"],
    ["D:2", "F:4"],
    ["F:3"],
    []
  ]
};

export function GraphLab({ initialAlgorithm }: { initialAlgorithm: string }) {
  const [algorithm, setAlgorithm] = useState(initialAlgorithm);
  const [sourceNode, setSourceNode] = useState("A");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(600);

  const states = useMemo(() => generateGraphTrace(algorithm, sourceNode), [algorithm, sourceNode]);
  const current = states[Math.min(step, states.length - 1)];
  const meta = graphMeta[algorithm] || graphMeta.bfs;
  const progress = Math.round((step / (states.length - 1)) * 100);

  const activeStructure = useMemo(() => {
    return current?.queueStructure || [];
  }, [current]);

  const restart = useCallback(() => {
    setStep(0);
    setPlaying(false);
  }, []);

  // Animation Autoplay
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
      if (current.currentNode) {
        const charCode = current.currentNode.charCodeAt(0) - 65;
        const freq = 180 + charCode * 20;
        audioEngine.playTone(freq, 0.1, "sine");
      } else if (current.activeEdges.length > 0) {
        audioEngine.playTone(280, 0.06, "triangle");
      }
    }
  }, [step, current]);

  // Sync React Flow nodes/edges to highlight visited, active, and final path edges
  const flowNodes = useMemo(() => {
    return initialNodes.map((n) => {
      const isCurrent = current.currentNode === n.id;
      const isVisited = current.visited.includes(n.id);
      let borderStyle = "1px solid rgba(34, 211, 238, 0.4)";
      let backgroundStyle = "rgba(15, 23, 42, 0.85)";
      let shadowStyle = "0 0 20px rgba(34, 211, 238, 0.1)";

      if (isCurrent) {
        borderStyle = "2px solid #a855f7"; // purple pivot
        backgroundStyle = "rgba(168, 85, 247, 0.2)";
        shadowStyle = "0 0 25px rgba(168, 85, 247, 0.4)";
      } else if (isVisited) {
        borderStyle = "2px solid #22c55e"; // green sorted
        backgroundStyle = "rgba(34, 197, 94, 0.15)";
        shadowStyle = "0 0 20px rgba(34, 197, 94, 0.25)";
      }

      return {
        ...n,
        style: {
          border: borderStyle,
          background: backgroundStyle,
          boxShadow: shadowStyle,
          color: "#e0f2fe",
          borderRadius: "999px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          fontSize: "13px",
          width: "36px",
          height: "36px"
        }
      };
    });
  }, [current]);

  const flowEdges = useMemo(() => {
    return initialEdges.map((e) => {
      const isActive = current.activeEdges.includes(e.id);
      const isFinal = current.finalEdges.includes(e.id);
      let strokeColor = "rgba(103, 232, 249, 0.35)";
      let strokeWidth = 1.5;

      if (isFinal) {
        strokeColor = "#22c55e"; // green final MST/Path edge
        strokeWidth = 3;
      } else if (isActive) {
        strokeColor = "#eab308"; // yellow comparing edge
        strokeWidth = 2.5;
      }

      return {
        ...e,
        animated: isActive || isFinal,
        style: { stroke: strokeColor, strokeWidth },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: strokeColor,
          width: 12,
          height: 12
        }
      };
    });
  }, [current]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-8 pt-24 sm:px-6 lg:px-8">
      <AnimatedBackground />
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200 font-bold">Graph Visualizer</p>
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
                <span className="mb-2 block text-sm text-slate-300">Algorithm</span>
                <select
                  value={algorithm}
                  onChange={(event) => {
                    setAlgorithm(event.target.value);
                    restart();
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-3 text-white outline-none focus:border-cyan-300"
                >
                  <option value="bfs">Breadth First Search (BFS)</option>
                  <option value="dfs">Depth First Search (DFS)</option>
                  <option value="dijkstra">Dijkstra's Algorithm</option>
                  <option value="prim">Prim's Algorithm (MST)</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Source Node</span>
                <select
                  value={sourceNode}
                  onChange={(event) => {
                    setSourceNode(event.target.value);
                    restart();
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-3 text-white outline-none focus:border-cyan-300"
                >
                  <option value="A">Node A</option>
                  <option value="B">Node B</option>
                  <option value="C">Node C</option>
                  <option value="D">Node D</option>
                  <option value="E">Node E</option>
                  <option value="F">Node F</option>
                </select>
              </label>

              <div>
                <div className="mb-2 flex justify-between text-sm text-slate-300">
                  <span>Playback speed</span>
                  <span className="font-mono text-cyan-100">{Math.round(1000 / speed)}x</span>
                </div>
                <Slider min={200} max={1800} value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs space-y-2 text-slate-400">
                <p className="font-semibold text-white">Graph Instructions:</p>
                <p>• Node <span className="text-[#a855f7] font-bold">Purple</span> is the active Node currently expanding.</p>
                <p>• Nodes/edges in <span className="text-[#22c55e] font-bold">Green</span> belong to final traversed paths/MST.</p>
                <p>• Edges in <span className="text-[#eab308] font-bold">Yellow</span> represent active connections being evaluated.</p>
              </div>
            </CardContent>
          </Card>

          {/* Visualization stage */}
          <section className="space-y-5">
            <Card className="glass overflow-hidden">
              <CardContent className="p-4 md:p-6">
                {/* Underlying Memory Structure Panel */}
                <div className="mb-4 flex items-center justify-between rounded-[1.25rem] border border-white/5 bg-slate-950/60 p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {algorithm === "bfs" ? "FIFO Queue" : algorithm === "dfs" ? "LIFO Stack" : "Min-Priority Queue"}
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

                <div className="h-[430px] border border-white/10 rounded-[2rem] overflow-hidden bg-slate-950/75 relative">
                  <ReactFlow nodes={flowNodes} edges={flowEdges} fitView>
                    <Background color="rgba(103,232,249,.15)" gap={24} />
                    <Controls showInteractive={false} />
                  </ReactFlow>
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

          {/* Statistics and Pseudocode */}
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
                swaps: current.stats.swaps,
                pass: current.stats.pass,
                recursionDepth: 0
              }}
              meta={{
                slug: algorithm,
                name: meta.name,
                category: "Graphs",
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
                category: "Graphs",
                difficulty: "Intermediate",
                description: meta.description,
                time: { best: meta.average, average: meta.average, worst: meta.average },
                space: meta.space,
                icon: Sparkles,
                accent: ""
              }}
            />
            <PseudocodePanel lines={graphPseudocode[algorithm] || []} activeLine={current.line} />
          </aside>
        </div>
      </div>
    </main>
  );
}
