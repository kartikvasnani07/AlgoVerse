"use client";

import { motion } from "framer-motion";
import { GitCompareArrows, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatedBackground } from "@/components/animated-background";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ComparisonChart } from "@/features/compare/comparison-chart";
import { ComplexityComparisonChart } from "@/features/compare/complexity-comparison-chart";
import { MiniSortingPreview } from "@/features/sorting/mini-sorting-preview";
import { sortingAlgorithms } from "@/features/sorting/sorting-data";
import { generateRandomArray, generateSortStates } from "@/features/sorting/sorting-engine";

export default function ComparePage() {
  const [left, setLeft] = useState("quick-sort");
  const [right, setRight] = useState("merge-sort");
  const [seed, setSeed] = useState(() => generateRandomArray(28));

  const leftStates = useMemo(() => generateSortStates(left, seed), [left, seed]);
  const rightStates = useMemo(() => generateSortStates(right, seed), [right, seed]);
  const leftFinal = leftStates[leftStates.length - 1];
  const rightFinal = rightStates[rightStates.length - 1];
  const winner =
    leftFinal.comparisons + leftFinal.swaps <= rightFinal.comparisons + rightFinal.swaps
      ? sortingAlgorithms[left].name
      : sortingAlgorithms[right].name;

  return (
    <PageShell
      eyebrow="Compare Mode"
      title="Run algorithms head-to-head."
      description="Benchmark two algorithms on the same input and watch the tradeoffs appear in real time."
    >
      <AnimatedBackground />
      <div className="space-y-6">
        {/* Top half: Side-by-side interactive panels */}
        <div className="grid gap-6 md:grid-cols-2">
          <ComparePanel
            side="A"
            value={left}
            onChange={setLeft}
            states={leftStates}
            total={leftFinal}
          />
          <ComparePanel
            side="B"
            value={right}
            onChange={setRight}
            states={rightStates}
            total={rightFinal}
          />
        </div>

        {/* Bottom half: Side-by-side benchmark details and curves */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.8fr]">
          <Card className="glass overflow-hidden h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white text-base">
                <GitCompareArrows className="h-5 w-5 text-cyan-300" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ComparisonChart
                data={[
                  {
                    label: sortingAlgorithms[left].name,
                    comparisons: leftFinal.comparisons,
                    swaps: leftFinal.swaps,
                    states: leftStates.length
                  },
                  {
                    label: sortingAlgorithms[right].name,
                    comparisons: rightFinal.comparisons,
                    swaps: rightFinal.swaps,
                    states: rightStates.length
                  }
                ]}
              />
              <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-cyan-100">
                  <Trophy className="h-4 w-4" />
                  Winner
                </div>
                <p className="text-xl font-bold text-white">{winner}</p>
                <p className="mt-1 text-xs text-slate-300">
                  Winner is estimated by total operations on this dataset.
                </p>
              </div>
              <Button className="w-full" onClick={() => setSeed(generateRandomArray(28))}>
                New shared input
              </Button>
            </CardContent>
          </Card>

          <Card className="glass h-fit">
            <CardHeader>
              <CardTitle className="text-white text-base">Theoretical Growth Curves</CardTitle>
            </CardHeader>
            <CardContent>
              <ComplexityComparisonChart
                leftSlug={left}
                rightSlug={right}
                leftName={sortingAlgorithms[left].name}
                rightName={sortingAlgorithms[right].name}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}

function ComparePanel({
  side,
  value,
  onChange,
  states,
  total
}: {
  side: string;
  value: string;
  onChange: (value: string) => void;
  states: ReturnType<typeof generateSortStates>;
  total: ReturnType<typeof generateSortStates>[number];
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="glass h-full">
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <CardTitle>Algorithm {side}</CardTitle>
            <select
              value={value}
              onChange={(event) => onChange(event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300"
            >
              {Object.values(sortingAlgorithms).map((algorithm) => (
                <option key={algorithm.slug} value={algorithm.slug}>
                  {algorithm.name}
                </option>
              ))}
            </select>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <MiniSortingPreview states={states} />
          <div className="grid grid-cols-2 gap-3">
            <Metric label="Comparisons" value={total.comparisons} />
            <Metric label="Swaps / writes" value={total.swaps} />
            <Metric label="Frames" value={states.length} />
            <Metric label="Big O" value={sortingAlgorithms[value].time.average} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 font-mono text-lg font-semibold text-white">{value}</p>
    </div>
  );
}
