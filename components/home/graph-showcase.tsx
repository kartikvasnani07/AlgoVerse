"use client";

import { useState, useMemo, useEffect } from "react";
import { Background, Controls, ReactFlow, MarkerType } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, ArrowRight, Lightbulb } from "lucide-react";

const initialNodes = [
  { id: "a", position: { x: 30, y: 110 }, data: { label: "A" } },
  { id: "b", position: { x: 170, y: 30 }, data: { label: "B" } },
  { id: "d", position: { x: 170, y: 190 }, data: { label: "D" } },
  { id: "e", position: { x: 290, y: 190 }, data: { label: "E" } },
  { id: "c", position: { x: 330, y: 60 }, data: { label: "C" } }
];

const initialEdges = [
  { id: "a-b", source: "a", target: "b", label: "4", type: "straight", animated: false },
  { id: "b-c", source: "b", target: "c", label: "2", type: "straight", animated: false },
  { id: "a-d", source: "a", target: "d", label: "1", type: "straight", animated: false },
  { id: "d-e", source: "d", target: "e", label: "7", type: "straight", animated: false },
  { id: "e-c", source: "e", target: "c", label: "3", type: "straight", animated: false }
];

interface DemoFrame {
  currentNode: string | null;
  visited: string[];
  activeEdges: string[];
  pathEdges: string[];
  explanation: string;
}

const demoFrames: DemoFrame[] = [
  {
    currentNode: null,
    visited: [],
    activeEdges: [],
    pathEdges: [],
    explanation: "Ready to explore? Click Play to watch Dijkstra's algorithm find the shortest route from Source node A to Destination C."
  },
  {
    currentNode: "a",
    visited: ["a"],
    activeEdges: [],
    pathEdges: [],
    explanation: "Step 1: Set Source Node A distance to 0, other nodes to infinity (∞). Extract A as the active min-distance node."
  },
  {
    currentNode: "a",
    visited: ["a"],
    activeEdges: ["a-b", "a-d"],
    pathEdges: [],
    explanation: "Step 2: Scan outgoing edges from A. Update tentative path costs: B is 4 (via A), D is 1 (via A)."
  },
  {
    currentNode: "d",
    visited: ["a", "d"],
    activeEdges: [],
    pathEdges: ["a-d"],
    explanation: "Step 3: Node D has the minimum tentative cost (1). Extract D, mark it visited, and lock in the edge A-D."
  },
  {
    currentNode: "d",
    visited: ["a", "d"],
    activeEdges: ["d-e"],
    pathEdges: ["a-d"],
    explanation: "Step 4: Scan outgoing edges from D. Update tentative cost to E: 1 (A-D) + 7 (D-E) = 8."
  },
  {
    currentNode: "e",
    visited: ["a", "d", "e"],
    activeEdges: [],
    pathEdges: ["a-d", "d-e"],
    explanation: "Step 5: Node E has the next minimum tentative cost (8). Extract E, mark it visited, and lock in edge D-E."
  },
  {
    currentNode: "e",
    visited: ["a", "d", "e"],
    activeEdges: ["e-c"],
    pathEdges: ["a-d", "d-e"],
    explanation: "Step 6: Scan outgoing edges from E. Update tentative cost to C: 8 (A-E) + 3 (E-C) = 11."
  },
  {
    currentNode: "c",
    visited: ["a", "d", "e", "c"],
    activeEdges: [],
    pathEdges: ["a-d", "d-e", "e-c"],
    explanation: "Step 7: Destination C reached with cost 11! The shortest path is A → D → E → C. Algorithmic search successfully completed!"
  }
];

export function GraphShowcase() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const current = demoFrames[step];

  // Auto-play loop
  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setStep((s) => {
        if (s >= demoFrames.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, [playing]);

  const flowNodes = useMemo(() => {
    return initialNodes.map((n) => {
      const isCurrent = current.currentNode === n.id;
      const isVisited = current.visited.includes(n.id);
      let border = "1px solid rgba(34, 211, 238, 0.4)";
      let background = "rgba(15, 23, 42, 0.85)";
      let shadow = "0 0 20px rgba(34, 211, 238, 0.1)";

      if (isCurrent) {
        border = "2px solid #a855f7"; // active pivot
        background = "rgba(168, 85, 247, 0.2)";
        shadow = "0 0 25px rgba(168, 85, 247, 0.4)";
      } else if (isVisited) {
        border = "2px solid #22c55e"; // visited
        background = "rgba(34, 197, 94, 0.15)";
        shadow = "0 0 20px rgba(34, 197, 94, 0.25)";
      }

      return {
        ...n,
        style: {
          border,
          background,
          boxShadow: shadow,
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
      const isPath = current.pathEdges.includes(e.id);
      let stroke = "rgba(103, 232, 249, 0.35)";
      let strokeWidth = 1.5;

      if (isPath) {
        stroke = "#22c55e"; // green path
        strokeWidth = 3;
      } else if (isActive) {
        stroke = "#eab308"; // yellow check
        strokeWidth = 2.5;
      }

      return {
        ...e,
        animated: isActive || isPath,
        style: { stroke, strokeWidth },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: stroke,
          width: 10,
          height: 10
        }
      };
    });
  }, [current]);

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      {/* Explanation panel on left */}
      <div className="flex flex-col justify-between py-2">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200">Graphs</p>
          <h2 className="mt-3 text-4xl font-black text-white md:text-5xl">Interactive Search. Real-time Pathfinding.</h2>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Dijkstra's search greedily tracks tentative routes, relaxing edges and narrowing path options. Watch how we lock in node connections to map the optimal route.
          </p>
        </div>

        {/* Live step explanation card */}
        <div className="mt-8 rounded-3xl border border-cyan-300/10 bg-cyan-300/5 p-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(34,211,238,0.1),transparent_50%)]" />
          <div className="flex items-start gap-3 relative z-10">
            <Lightbulb className="h-5 w-5 text-cyan-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-cyan-300 font-mono">Dijkstra Simulation Step {step + 1}/8</span>
              <p className="text-sm leading-6 text-cyan-50 font-medium transition-all">{current.explanation}</p>
            </div>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            onClick={() => setPlaying(!playing)}
            className="shadow-glow bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-5 font-bold"
          >
            {playing ? (
              <>
                <Pause className="mr-2 h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" /> Play Dijkstra
              </>
            )}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setStep(0);
              setPlaying(false);
            }}
          >
            <RotateCcw className="mr-2 h-4 w-4" /> Reset
          </Button>

          {/* Scrubber dots */}
          <div className="flex items-center gap-1.5 ml-auto">
            {demoFrames.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setStep(idx);
                  setPlaying(false);
                }}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  step === idx ? "bg-cyan-400 scale-125" : "bg-slate-700 hover:bg-slate-600"
                }`}
                aria-label={`Go to step ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Visualizer card on right */}
      <Card className="glass overflow-hidden border-white/10">
        <CardContent className="h-[380px] p-0 relative">
          <ReactFlow nodes={flowNodes} edges={flowEdges} fitView>
            <Background color="rgba(103,232,249,.15)" gap={24} />
            <Controls showInteractive={false} />
          </ReactFlow>
        </CardContent>
      </Card>
    </section>
  );
}
