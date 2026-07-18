import { Bot, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AlgorithmMeta } from "@/types/algorithm";

export function ExplanationPanel({
  message,
  meta
}: {
  message: string;
  meta: AlgorithmMeta;
}) {
  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-cyan-200" />
          Teaching assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-4">
          <p className="leading-7 text-cyan-50">{message}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
            <Lightbulb className="h-4 w-4 text-amber-200" />
            Interview tip
          </div>
          <p className="text-sm leading-6 text-slate-300">
            {meta.name} is worth comparing by stability, memory, and data shape—not only average time complexity.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
