import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";

export function Timeline({
  step,
  setStep,
  total,
  progress
}: {
  step: number;
  setStep: (value: number) => void;
  total: number;
  progress: number;
}) {
  return (
    <Card className="glass">
      <CardContent className="p-5">
        <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
          <span>Reversible timeline</span>
          <span className="font-mono text-cyan-100">
            {step + 1} / {total} · {progress}%
          </span>
        </div>
        <Slider min={0} max={Math.max(total - 1, 0)} value={step} onChange={(event) => setStep(Number(event.target.value))} />
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-purple-400" style={{ width: `${progress}%` }} />
        </div>
      </CardContent>
    </Card>
  );
}
