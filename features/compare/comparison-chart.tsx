"use client";

import * as d3 from "d3";
import { useMemo } from "react";

export function ComparisonChart({
  data
}: {
  data: { label: string; comparisons: number; swaps: number; states: number }[];
}) {
  const width = 320;
  const height = 240;
  const bars = useMemo(() => {
    const metrics = data.flatMap((item) => [
      { algorithm: item.label, metric: "Comparisons", value: item.comparisons },
      { algorithm: item.label, metric: "Swaps", value: item.swaps },
      { algorithm: item.label, metric: "Frames", value: item.states }
    ]);
    const y = d3
      .scaleLinear()
      .domain([0, d3.max(metrics, (item) => item.value) ?? 1])
      .range([0, height - 72]);

    return metrics.map((item, index) => ({
      ...item,
      x: 30 + index * 45,
      h: y(item.value),
      color: item.metric === "Comparisons" ? "#67e8f9" : item.metric === "Swaps" ? "#f0abfc" : "#a7f3d0"
    }));
  }, [data]);

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-64 w-full">
        {bars.map((bar) => (
          <g key={`${bar.algorithm}-${bar.metric}`} transform={`translate(${bar.x} ${height - 44 - bar.h})`}>
            <rect width="28" height={bar.h} rx="8" fill={bar.color} opacity="0.82" />
            <text x="14" y="-8" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              {bar.value}
            </text>
          </g>
        ))}
        {data.map((item, index) => (
          <text key={item.label} x={76 + index * 135} y={height - 14} textAnchor="middle" fill="#94a3b8" fontSize="12">
            {item.label.replace(" Sort", "")}
          </text>
        ))}
      </svg>
      <div className="flex flex-wrap gap-3 text-xs text-slate-300">
        <Legend color="#67e8f9" label="Comparisons" />
        <Legend color="#f0abfc" label="Swaps" />
        <Legend color="#a7f3d0" label="Frames" />
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
