"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { audioEngine } from "@/lib/audio";
import {
  Download,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles
} from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { usePreferences } from "@/store/preferences";
import {
  generateDuplicateArray,
  generateNearlySortedArray,
  generateRandomArray,
  generateReversedArray,
  generateSortStates,
  parseCustomInput
} from "@/features/sorting/sorting-engine";
import { pseudocode, sortingAlgorithms } from "@/features/sorting/sorting-data";
import { SortingStage } from "@/features/sorting/sorting-stage";
import { StatsGrid } from "@/features/sorting/stats-grid";
import { PseudocodePanel } from "@/features/sorting/pseudocode-panel";
import { ExplanationPanel } from "@/features/sorting/explanation-panel";
import { Timeline } from "@/features/sorting/timeline";

function associateUniqueIds(states: any[]): { value: number; id: string }[][] {
  if (states.length === 0) return [];
  const firstState = states[0];
  const items: { value: number; id: string }[] = firstState.array.map((val: number, idx: number) => ({
    value: val,
    id: `${val}-${idx}`
  }));

  const result: { value: number; id: string }[][] = [items];

  for (let i = 1; i < states.length; i++) {
    const prevStateItems = result[i - 1];
    const currStateArray = states[i].array;

    const currStateItems: { value: number; id: string }[] = [];
    const usedIndices = new Set<number>();

    for (let j = 0; j < currStateArray.length; j++) {
      const val = currStateArray[j];
      let matchedItemIndex = -1;
      let minDistance = Infinity;

      for (let k = 0; k < prevStateItems.length; k++) {
        if (!usedIndices.has(k) && prevStateItems[k].value === val) {
          const dist = Math.abs(k - j);
          if (dist < minDistance) {
            minDistance = dist;
            matchedItemIndex = k;
          }
        }
      }

      if (matchedItemIndex !== -1) {
        usedIndices.add(matchedItemIndex);
        currStateItems.push(prevStateItems[matchedItemIndex]);
      } else {
        currStateItems.push({ value: val, id: `${val}-new-${Date.now()}-${j}` });
      }
    }
    result.push(currStateItems);
  }

  return result;
}

export function SortingLab({ initialAlgorithm }: { initialAlgorithm: string }) {
  const { speed, arraySize, autoReplay, setSpeed, setArraySize, toggleAutoReplay } = usePreferences();
  const [algorithm, setAlgorithm] = useState(initialAlgorithm);
  const [array, setArray] = useState(() => generateRandomArray(arraySize));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [animationStyle, setAnimationStyle] = useState<"smooth" | "glow" | "neon" | "grid">("smooth");

  const states = useMemo(() => generateSortStates(algorithm, array), [algorithm, array]);
  const statesWithIds = useMemo(() => associateUniqueIds(states), [states]);
  const current = states[Math.min(step, states.length - 1)];
  const meta = sortingAlgorithms[algorithm];
  const progress = states.length <= 1 ? 100 : Math.round((step / (states.length - 1)) * 100);

  const restart = useCallback(() => {
    setStep(0);
    setPlaying(false);
  }, []);

  const randomize = useCallback(() => {
    setArray(generateRandomArray(arraySize));
    restart();
  }, [arraySize, restart]);

  useEffect(() => {
    setArray((previous) => generateRandomArray(arraySize || previous.length));
    restart();
  }, [arraySize, restart]);

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      setStep((value) => {
        if (value >= states.length - 1) {
          if (autoReplay) return 0;
          setPlaying(false);
          return value;
        }
        return value + 1;
      });
    }, speed);
    return () => window.clearTimeout(timeout);
  }, [playing, speed, states.length, autoReplay, step]);

  useEffect(() => {
    if (current) {
      const maxVal = Math.max(...current.array, 1);
      if (current.swapping.length > 0) {
        const val = current.array[current.swapping[0]] ?? 50;
        audioEngine.playSortTone(val, maxVal, true);
      } else if (current.comparing.length > 0) {
        const val = current.array[current.comparing[0]] ?? 30;
        audioEngine.playSortTone(val, maxVal, false);
      }
    }
  }, [step, current]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
      if (event.code === "Space") {
        event.preventDefault();
        setPlaying((value) => !value);
      }
      if (event.key === "ArrowRight") setStep((value) => Math.min(states.length - 1, value + 1));
      if (event.key === "ArrowLeft") setStep((value) => Math.max(0, value - 1));
      if (event.key.toLowerCase() === "r") restart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [restart, states.length]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-8 pt-24 sm:px-6 lg:px-8">
      <AnimatedBackground />
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200">Visualizer</p>
            <h1 className="mt-2 text-4xl font-black text-gradient md:text-6xl">{meta.name}</h1>
            <p className="mt-3 max-w-3xl text-slate-300">{meta.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary">
              <Download className="mr-2 h-4 w-4" />
              Export PNG
            </Button>
            <Button variant="secondary">
              <Maximize2 className="mr-2 h-4 w-4" />
              Presentation
            </Button>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[310px_minmax(0,1fr)_360px]">
          <Sidebar
            algorithm={algorithm}
            setAlgorithm={(value) => {
              setAlgorithm(value);
              restart();
            }}
            arraySize={arraySize}
            setArraySize={setArraySize}
            speed={speed}
            setSpeed={setSpeed}
            customInput={customInput}
            setCustomInput={setCustomInput}
            randomize={randomize}
            nearlySorted={() => {
              setArray(generateNearlySortedArray(arraySize));
              restart();
            }}
            reversed={() => {
              setArray(generateReversedArray(arraySize));
              restart();
            }}
            duplicates={() => {
              setArray(generateDuplicateArray(arraySize));
              restart();
            }}
            applyCustom={() => {
              setArray(parseCustomInput(customInput, array));
              restart();
            }}
            autoReplay={autoReplay}
            toggleAutoReplay={toggleAutoReplay}
            animationStyle={animationStyle}
            setAnimationStyle={setAnimationStyle}
          />

          <section className="space-y-5">
            <Card className="glass overflow-hidden">
              <CardContent className="p-4 md:p-6">
                <SortingStage
                  state={current}
                  arrayWithIds={statesWithIds[Math.min(step, statesWithIds.length - 1)]}
                  styleMode={animationStyle}
                />
                <Controls
                  playing={playing}
                  setPlaying={setPlaying}
                  restart={restart}
                  stepBack={() => setStep((value) => Math.max(0, value - 1))}
                  stepForward={() => setStep((value) => Math.min(states.length - 1, value + 1))}
                />
              </CardContent>
            </Card>
            <Timeline step={step} setStep={setStep} total={states.length} progress={progress} />
          </section>

          <aside className="space-y-5">
            <StatsGrid state={current} meta={meta} progress={progress} />
            <ExplanationPanel message={current.message} meta={meta} />
            <PseudocodePanel lines={pseudocode[algorithm]} activeLine={current.line} />
          </aside>
        </div>
      </div>
    </main>
  );
}

function Sidebar({
  algorithm,
  setAlgorithm,
  arraySize,
  setArraySize,
  speed,
  setSpeed,
  customInput,
  setCustomInput,
  randomize,
  nearlySorted,
  reversed,
  duplicates,
  applyCustom,
  autoReplay,
  toggleAutoReplay,
  animationStyle,
  setAnimationStyle
}: {
  algorithm: string;
  setAlgorithm: (value: string) => void;
  arraySize: number;
  setArraySize: (value: number) => void;
  speed: number;
  setSpeed: (value: number) => void;
  customInput: string;
  setCustomInput: (value: string) => void;
  randomize: () => void;
  nearlySorted: () => void;
  reversed: () => void;
  duplicates: () => void;
  applyCustom: () => void;
  autoReplay: boolean;
  toggleAutoReplay: () => void;
  animationStyle: "smooth" | "glow" | "neon" | "grid";
  setAnimationStyle: (value: "smooth" | "glow" | "neon" | "grid") => void;
}) {
  return (
    <Card className="glass h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-cyan-200" />
          Control Room
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm text-slate-300">Algorithm</span>
          <select
            value={algorithm}
            onChange={(event) => setAlgorithm(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-3 text-white outline-none focus:border-cyan-300"
          >
            {Object.values(sortingAlgorithms).map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <ControlSlider label="Array size" value={arraySize} min={8} max={64} onChange={setArraySize} />
        <ControlSlider label="Speed" value={speed} min={70} max={900} onChange={setSpeed} suffix="ms/frame" inverted />

        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={randomize}>Randomize</Button>
          <Button variant="secondary" onClick={nearlySorted}>Nearly sorted</Button>
          <Button variant="secondary" onClick={reversed}>Reversed</Button>
          <Button variant="secondary" onClick={duplicates}>Duplicates</Button>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Custom input</label>
          <textarea
            value={customInput}
            onChange={(event) => setCustomInput(event.target.value)}
            placeholder="12, 18, 7, 42, 9"
            className="min-h-24 w-full resize-none rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-300"
          />
          <Button className="mt-2 w-full" variant="secondary" onClick={applyCustom}>
            Apply input
          </Button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
          <p className="mb-3 text-sm font-medium text-white">Animation style</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { id: "smooth", label: "Smooth bars" },
              { id: "glow", label: "Glow compare" },
              { id: "neon", label: "Neon swaps" },
              { id: "grid", label: "Dark grid" }
            ].map((style) => {
              const active = animationStyle === style.id;
              return (
                <button
                  key={style.id}
                  onClick={() => setAnimationStyle(style.id as any)}
                  className={`rounded-2xl px-3 py-2 text-left transition font-semibold ${
                    active
                      ? "bg-cyan-300 text-slate-950 shadow-glow"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {style.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={toggleAutoReplay}
          className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left text-sm text-white transition hover:border-cyan-300/40"
        >
          Auto replay
          <span className={`h-6 w-11 rounded-full p-1 transition ${autoReplay ? "bg-cyan-300" : "bg-slate-700"}`}>
            <span className={`block h-4 w-4 rounded-full bg-slate-950 transition ${autoReplay ? "translate-x-5" : ""}`} />
          </span>
        </button>
      </CardContent>
    </Card>
  );
}

function ControlSlider({
  label,
  value,
  min,
  max,
  onChange,
  suffix,
  inverted
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  suffix?: string;
  inverted?: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm text-slate-300">
        <span>{label}</span>
        <span className="font-mono text-cyan-100">
          {inverted ? `${Math.round(1000 / value)}x` : value} {suffix}
        </span>
      </div>
      <Slider min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </div>
  );
}

function Controls({
  playing,
  setPlaying,
  restart,
  stepBack,
  stepForward
}: {
  playing: boolean;
  setPlaying: (value: boolean | ((value: boolean) => boolean)) => void;
  restart: () => void;
  stepBack: () => void;
  stepForward: () => void;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
      <Button variant="secondary" size="icon" onClick={stepBack} aria-label="Step back">
        <SkipBack className="h-4 w-4" />
      </Button>
      <Button size="lg" onClick={() => setPlaying((value) => !value)}>
        {playing ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
        {playing ? "Pause" : "Play"}
      </Button>
      <Button variant="secondary" size="icon" onClick={stepForward} aria-label="Step forward">
        <SkipForward className="h-4 w-4" />
      </Button>
      <Button variant="secondary" onClick={restart}>
        <RotateCcw className="mr-2 h-4 w-4" />
        Restart
      </Button>
    </div>
  );
}
