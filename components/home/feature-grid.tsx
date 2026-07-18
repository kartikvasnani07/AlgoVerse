import {
  BadgeCheck,
  Bot,
  Command,
  Download,
  Gamepad2,
  Keyboard,
  Maximize2,
  Palette,
  Presentation
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Bot,
    title: "AI algorithm advisor",
    text: "A mock-ready assistant panel suggests the best algorithm from goals and constraints."
  },
  {
    icon: Command,
    title: "Command palette",
    text: "Jump instantly to visualizers with Ctrl+K, built for power learners."
  },
  {
    icon: Keyboard,
    title: "Keyboard native",
    text: "Space, arrows, and R control playback without leaving the visualization."
  },
  {
    icon: Gamepad2,
    title: "Challenge mode",
    text: "Predict swaps, pivots, complexities, and earn polished achievement badges."
  },
  {
    icon: Palette,
    title: "Theme customizer",
    text: "Nebula, aurora, cyber, and midnight palettes are stored locally."
  },
  {
    icon: Download,
    title: "Export ready",
    text: "UI affordances for PNG/GIF export and classroom-ready presentation mode."
  },
  {
    icon: Presentation,
    title: "Teaching panels",
    text: "Theory, pseudocode, use cases, advantages, disadvantages, and tips sit beside the animation."
  },
  {
    icon: Maximize2,
    title: "Presentation mode",
    text: "A full-screen layout turns algorithms into a lecture-friendly visual stage."
  },
  {
    icon: BadgeCheck,
    title: "Achievement badges",
    text: "Progression hooks make DSA practice feel like a premium learning product."
  }
];

export function FeatureGrid() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200">Wow layer</p>
        <h2 className="mt-3 text-4xl font-black text-white md:text-5xl">Built like premium educational software.</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title} className="glass">
              <CardContent className="p-6">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                <p className="mt-2 leading-7 text-slate-300">{feature.text}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
