import { Activity, ArrowLeftRight, Clock, Database, Gauge, GitBranch, Percent } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AlgorithmMeta, SortingState } from "@/types/algorithm";

export function StatsGrid({
  state,
  meta,
  progress
}: {
  state: SortingState;
  meta: AlgorithmMeta;
  progress: number;
}) {
  const items = [
    { label: "Comparisons", value: state.comparisons, icon: Activity },
    { label: "Swaps / writes", value: state.swaps, icon: ArrowLeftRight },
    { label: "Current pass", value: state.pass, icon: Gauge },
    { label: "Recursion depth", value: state.recursionDepth, icon: GitBranch },
    { label: "Big O", value: meta.time.average, icon: Clock },
    { label: "Space", value: meta.space, icon: Database },
    { label: "Progress", value: `${progress}%`, icon: Percent }
  ];

  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle>Live statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                  <Icon className="h-3.5 w-3.5 text-cyan-200" />
                  {item.label}
                </div>
                <p className="font-mono text-lg font-semibold text-white">{item.value}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
