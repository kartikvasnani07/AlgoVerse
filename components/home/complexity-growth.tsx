"use client";

import * as d3 from "d3";
import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";

const curves = [
  { label: "O(1)", color: "#67e8f9", fn: () => 12 },
  { label: "O(log n)", color: "#60a5fa", fn: (n: number) => Math.log2(n) * 14 },
  { label: "O(n)", color: "#a78bfa", fn: (n: number) => n * 2.1 },
  { label: "O(n log n)", color: "#f0abfc", fn: (n: number) => n * Math.log2(n) * 0.48 },
  { label: "O(n²)", color: "#fb7185", fn: (n: number) => n * n * 0.036 }
];

export function ComplexityGrowth() {
  const [inputSize, setInputSize] = useState(64);
  const width = 760;
  const height = 340;

  const paths = useMemo(() => {
    const x = d3.scaleLinear().domain([1, 128]).range([36, width - 24]);
    const y = d3.scaleLinear().domain([0, 620]).range([height - 34, 24]);
    const line = d3
      .line<{ n: number; val: number }>()
      .x((d) => x(d.n))
      .y((d) => y(d.val));
    const samples = d3.range(1, inputSize + 1);

    return curves.map((curve) => ({
      ...curve,
      d: line(samples.map((n) => ({ n, val: Math.min(curve.fn(n), 620) }))) ?? ""
    }));
  }, [inputSize]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="glass overflow-hidden rounded-[2.5rem] p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200">Complexity Visualizer</p>
            <h2 className="mt-3 text-4xl font-black text-white">Big O becomes visible.</h2>
            <p className="mt-4 text-slate-300">
              Change input size and watch growth curves separate. It is the kind of graph that politely whispers
              “please don&apos;t use quadratic code here.”
            </p>
            <div className="mt-8">
              <div className="mb-3 flex justify-between text-sm text-slate-300">
                <span>Input size</span>
                <span className="font-mono text-cyan-100">n = {inputSize}</span>
              </div>
              <Slider min={8} max={128} value={inputSize} onChange={(event) => setInputSize(Number(event.target.value))} />
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="h-full min-h-[320px] w-full">
              <defs>
                <linearGradient id="chartGlow" x1="0" x2="1">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#c084fc" />
                </linearGradient>
              </defs>
              {d3.range(0, height, 56).map((y) => (
                <line key={y} x1="34" x2={width - 20} y1={y + 10} y2={y + 10} stroke="rgba(148,163,184,.12)" />
              ))}
              {paths.map((path) => (
                <path key={path.label} d={path.d} fill="none" stroke={path.color} strokeWidth="4" strokeLinecap="round" />
              ))}
              {paths.map((path, index) => (
                <g key={path.label} transform={`translate(${52 + index * 128} 24)`}>
                  <circle r="5" fill={path.color} />
                  <text x="12" y="5" fill="#cbd5e1" fontSize="13">
                    {path.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
