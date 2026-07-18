"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { Button } from "@/components/ui/button";

export function Hero() {
  const treeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!treeRef.current) return;
    gsap.to(treeRef.current, {
      rotate: 360,
      duration: 38,
      repeat: -1,
      ease: "none"
    });
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden px-4 pt-28 sm:px-6 lg:px-8">
      <AnimatedBackground />
      <div className="mx-auto grid max-w-7xl items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
            <Sparkles className="h-4 w-4" />
            AlgoVerse · See Every Algorithm Think.
          </div>
          <h1 className="max-w-5xl text-5xl font-black leading-[0.96] tracking-tight text-white md:text-7xl xl:text-8xl">
            Algorithms aren&apos;t memorized.
            <span className="block text-gradient">They&apos;re experienced.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            Watch algorithms come alive with beautiful animations, reversible timelines,
            synced pseudocode, and side-by-side performance comparisons.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/algorithms">
                Explore
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/visualizer/quick-sort">
                <Play className="mr-2 h-5 w-5" />
                Get Started
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="glass relative min-h-[560px] overflow-hidden rounded-[2.5rem] p-6"
          initial={{ opacity: 0, scale: 0.92, rotateX: 8 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          {/* Header Sandbox Label */}
          <div className="absolute left-6 top-6 z-10 flex flex-col gap-1 pointer-events-none select-none">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Sandbox Preview</span>
            <span className="text-[10px] text-slate-400">Dynamic algorithm tracing pipelines</span>
          </div>

          <div className="absolute inset-x-8 top-16 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent animate-pulse-line" />
          <SortingBars />
          
          <div ref={treeRef} className="absolute right-8 top-16 h-52 w-52 rounded-full border border-cyan-300/20 flex flex-col items-center justify-center">
            <TreeOrbit />
            {/* Balanced Tree tag */}
            <div className="absolute -bottom-8 text-center pointer-events-none select-none">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-cyan-300">
                Self-Balancing Trees
              </span>
            </div>
          </div>
          
          <GraphPulse />
          
          {/* Dynamic Programming Showcase (Replaces overlapping text stream) */}
          <DpMatrixPreview />
        </motion.div>
      </div>
    </section>
  );
}

function DpMatrixPreview() {
  const rows = 3;
  const cols = 6;
  return (
    <div className="absolute bottom-6 left-6 right-6 h-36 rounded-3xl border border-white/10 bg-slate-950/60 p-4">
      <div className="mb-2 flex items-center gap-2 pointer-events-none select-none">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-cyan-300">
          Dynamic Programming Solver (Knapsack)
        </span>
      </div>
      <div className="grid grid-cols-6 gap-1.5 h-16 mt-3">
        {Array.from({ length: rows * cols }).map((_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const isActive = (r === 1 && c === 3) || (r === 2 && c === 4);
          const value = r === 0 ? 0 : r * 10 + c * 5;
          return (
            <motion.div
              key={i}
              className={`flex items-center justify-center rounded-lg border font-mono text-[10px] transition-all ${
                isActive
                  ? "border-emerald-400 bg-emerald-950/30 text-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.3)]"
                  : "border-white/5 bg-white/[0.02] text-slate-400"
              }`}
              animate={isActive ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {value}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function SortingBars() {
  const heights = [42, 88, 54, 122, 68, 156, 96, 132, 74, 174, 118, 62];

  return (
    <div className="absolute bottom-40 left-6 flex h-64 w-[58%] items-end gap-2 rounded-3xl border border-white/10 bg-slate-950/50 p-5">
      <div className="absolute left-5 top-5 flex items-center gap-2 pointer-events-none select-none">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-cyan-300">
          Sorting Visualizer
        </span>
      </div>
      {heights.map((height, index) => (
        <motion.div
          key={index}
          className="flex-1 rounded-t-2xl bg-gradient-to-t from-blue-600 via-cyan-400 to-cyan-100 shadow-glow"
          animate={{ height: [height, heights[(index + 3) % heights.length], height] }}
          transition={{ duration: 3.4, delay: index * 0.09, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function TreeOrbit() {
  const nodes = [
    { x: 100, y: 25, val: 1 },
    { x: 45, y: 78, val: 2 },
    { x: 150, y: 80, val: 3 },
    { x: 24, y: 152, val: 4 },
    { x: 70, y: 154, val: 5 },
    { x: 126, y: 154, val: 6 },
    { x: 178, y: 152, val: 7 }
  ];

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 200">
      <path 
        d="M100 25 L45 78 M100 25 L150 80 M45 78 L24 152 M45 78 L70 154 M150 80 L126 154 M150 80 L178 152" 
        stroke="rgba(34, 211, 238, 0.4)" 
        strokeWidth="1.5" 
        fill="none" 
      />
      {nodes.map((node) => (
        <g key={node.val}>
          <circle 
            cx={node.x} 
            cy={node.y} 
            r="12" 
            className="tree-node-circle fill-slate-950 stroke-cyan-400" 
            strokeWidth="1.5" 
          />
          <text 
            x={node.x} 
            y={node.y + 3.5} 
            textAnchor="middle" 
            className="tree-node-text fill-cyan-100" 
            fontSize="9" 
            fontFamily="monospace"
            fontWeight="bold"
          >
            {node.val}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GraphPulse() {
  return (
    <div className="absolute right-10 top-80 h-40 w-56 rounded-3xl border border-white/10 bg-white/[0.04]">
      <div className="absolute left-5 top-4 flex items-center gap-2 pointer-events-none select-none">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-cyan-300">
          Pathfinding Graphs
        </span>
      </div>
      <svg viewBox="0 0 220 160" className="h-full w-full pt-8">
        {[
          ["40,38", "110,28"],
          ["110,28", "178,58"],
          ["40,38", "74,116"],
          ["74,116", "178,58"],
          ["110,28", "74,116"]
        ].map(([a, b], index) => (
          <motion.line
            key={`${a}-${b}`}
            x1={a.split(",")[0]}
            y1={a.split(",")[1]}
            x2={b.split(",")[0]}
            y2={b.split(",")[1]}
            stroke="rgba(34,211,238,.6)"
            strokeWidth="2"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 2, delay: index * 0.2, repeat: Infinity }}
          />
        ))}
        {[
          [40, 38],
          [110, 28],
          [178, 58],
          [74, 116]
        ].map(([cx, cy], index) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="11"
            fill="#020617"
            stroke="#67e8f9"
            strokeWidth="2"
            animate={{ r: [10, 14, 10] }}
            transition={{ duration: 2.2, delay: index * 0.15, repeat: Infinity }}
          />
        ))}
      </svg>
    </div>
  );
}
