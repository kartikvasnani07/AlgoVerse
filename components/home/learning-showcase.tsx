import { Lightbulb, ListChecks, MessageSquareText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function LearningShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 lg:px-8">
      <Card className="glass overflow-hidden">
        <CardContent className="grid gap-8 p-7 md:grid-cols-3 md:p-10">
          <div className="md:col-span-1">
            <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200">Learning Mode</p>
            <h2 className="mt-3 text-3xl font-black text-white">A teaching assistant sits beside every animation.</h2>
          </div>
          {[
            {
              icon: MessageSquareText,
              title: "Narrated steps",
              text: "Each operation explains what changed and why."
            },
            {
              icon: ListChecks,
              title: "Synced pseudocode",
              text: "Highlighted lines match the current visual frame."
            },
            {
              icon: Lightbulb,
              title: "Interview insights",
              text: "Use cases, tradeoffs, and memory notes make recall easier."
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <Icon className="mb-4 h-7 w-7 text-cyan-200" />
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </section>
  );
}
