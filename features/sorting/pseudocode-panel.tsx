import { Code2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PseudocodePanel({
  lines,
  activeLine
}: {
  lines: string[];
  activeLine: number;
}) {
  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-cyan-200" />
          Pseudocode
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 rounded-2xl bg-slate-950/70 p-3">
          {lines.map((line, index) => (
            <div
              key={`${line}-${index}`}
              className={cn(
                "rounded-xl px-3 py-2 font-mono text-sm text-slate-400 transition",
                activeLine === index && "bg-cyan-300/15 text-cyan-100 shadow-glow"
              )}
            >
              <span className="mr-3 text-slate-600">{String(index + 1).padStart(2, "0")}</span>
              {line}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
