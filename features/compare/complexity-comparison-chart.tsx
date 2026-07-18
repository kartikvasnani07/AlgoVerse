"use client";

import * as d3 from "d3";
import { useMemo } from "react";

const timeFunctions: Record<string, (n: number) => number> = {
  "bubble-sort": (n) => n * n * 0.05,
  "selection-sort": (n) => n * n * 0.05,
  "insertion-sort": (n) => n * n * 0.05,
  "cocktail-sort": (n) => n * n * 0.05,
  "shell-sort": (n) => Math.pow(n, 1.5) * 0.15,
  "merge-sort": (n) => n * Math.log2(Math.max(n, 1.1)) * 0.5,
  "quick-sort": (n) => n * Math.log2(Math.max(n, 1.1)) * 0.5,
  "heap-sort": (n) => n * Math.log2(Math.max(n, 1.1)) * 0.5,
  "tim-sort": (n) => n * Math.log2(Math.max(n, 1.1)) * 0.5,
  "counting-sort": (n) => n * 0.9,
  "radix-sort": (n) => n * 1.1,
  "bucket-sort": (n) => n * 0.9
};

const spaceFunctions: Record<string, (n: number) => number> = {
  "bubble-sort": () => 10,
  "selection-sort": () => 10,
  "insertion-sort": () => 10,
  "heap-sort": () => 10,
  "shell-sort": () => 10,
  "cocktail-sort": () => 10,
  "quick-sort": (n) => Math.log2(Math.max(n, 1.1)) * 12 + 10,
  "merge-sort": (n) => n * 3.5 + 10,
  "tim-sort": (n) => n * 3.5 + 10,
  "counting-sort": () => 40,
  "radix-sort": (n) => n * 3.5 + 10,
  "bucket-sort": (n) => n * 3.5 + 10
};

export function ComplexityComparisonChart({
  leftSlug,
  rightSlug,
  leftName,
  rightName
}: {
  leftSlug: string;
  rightSlug: string;
  leftName: string;
  rightName: string;
}) {
  const width = 320;
  const height = 180;

  const { timePaths, spacePaths } = useMemo(() => {
    const timeFnLeft = timeFunctions[leftSlug] || ((n) => n);
    const timeFnRight = timeFunctions[rightSlug] || ((n) => n);
    const spaceFnLeft = spaceFunctions[leftSlug] || (() => 10);
    const spaceFnRight = spaceFunctions[rightSlug] || (() => 10);

    const x = d3.scaleLinear().domain([1, 64]).range([30, width - 20]);
    // Max domain calculation to make sure curves fit nicely
    const maxValTime = Math.max(timeFnLeft(64), timeFnRight(64), 20);
    const yTime = d3.scaleLinear().domain([0, maxValTime]).range([height - 30, 15]);

    const maxValSpace = Math.max(spaceFnLeft(64), spaceFnRight(64), 20);
    const ySpace = d3.scaleLinear().domain([0, maxValSpace]).range([height - 30, 15]);

    const lineTime = d3
      .line<number>()
      .x((d) => x(d))
      .y((d) => yTime(timeFnLeft(d)));

    const lineTimeRight = d3
      .line<number>()
      .x((d) => x(d))
      .y((d) => yTime(timeFnRight(d)));

    const lineSpaceLeft = d3
      .line<number>()
      .x((d) => x(d))
      .y((d) => ySpace(spaceFnLeft(d)));

    const lineSpaceRight = d3
      .line<number>()
      .x((d) => x(d))
      .y((d) => ySpace(spaceFnRight(d)));

    const samples = d3.range(1, 65);

    return {
      timePaths: {
        left: lineTime(samples) ?? "",
        right: lineTimeRight(samples) ?? ""
      },
      spacePaths: {
        left: lineSpaceLeft(samples) ?? "",
        right: lineSpaceRight(samples) ?? ""
      }
    };
  }, [leftSlug, rightSlug]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Time Complexity Chart */}
      <div className="rounded-2xl border border-white/5 bg-slate-950/40 p-4">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Time Complexity (O) Growth
        </h4>
        <svg viewBox={`0 0 ${width} ${height}`} className="h-44 w-full">
          {/* Y Axis Grid lines */}
          <line x1="30" x2={width - 20} y1="15" y2="15" stroke="rgba(255,255,255,.05)" />
          <line x1="30" x2={width - 20} y1={height / 2 - 7} y2={height / 2 - 7} stroke="rgba(255,255,255,.05)" />
          <line x1="30" x2={width - 20} y1={height - 30} y2={height - 30} stroke="rgba(255,255,255,.1)" />

          {/* Left Curve */}
          <path d={timePaths.left} fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
          {/* Right Curve */}
          <path d={timePaths.right} fill="none" stroke="#f0abfc" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />

          {/* Labels */}
          <text x="30" y={height - 10} fill="#64748b" fontSize="9">n = 1</text>
          <text x={width - 45} y={height - 10} fill="#64748b" fontSize="9">n = 64</text>
        </svg>
      </div>

      {/* Space Complexity Chart */}
      <div className="rounded-2xl border border-white/5 bg-slate-950/40 p-4">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Space Complexity (Auxiliary)
        </h4>
        <svg viewBox={`0 0 ${width} ${height}`} className="h-44 w-full">
          <line x1="30" x2={width - 20} y1="15" y2="15" stroke="rgba(255,255,255,.05)" />
          <line x1="30" x2={width - 20} y1={height / 2 - 7} y2={height / 2 - 7} stroke="rgba(255,255,255,.05)" />
          <line x1="30" x2={width - 20} y1={height - 30} y2={height - 30} stroke="rgba(255,255,255,.1)" />

          <path d={spacePaths.left} fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
          <path d={spacePaths.right} fill="none" stroke="#f0abfc" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />

          <text x="30" y={height - 10} fill="#64748b" fontSize="9">n = 1</text>
          <text x={width - 45} y={height - 10} fill="#64748b" fontSize="9">n = 64</text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex justify-between items-center px-2 text-[10px] text-slate-400 lg:col-span-2 border-t border-white/5 pt-2">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-5 bg-[#67e8f9] rounded" />
          {leftName.replace(" Sort", "")}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-5 border-t border-dashed border-[#f0abfc] border-t-2" />
          {rightName.replace(" Sort", "")}
        </span>
      </div>
    </div>
  );
}
