"use client";

import { motion } from "framer-motion";
import type { SortingState } from "@/types/algorithm";

export function SortingStage({
  state,
  arrayWithIds,
  styleMode = "smooth"
}: {
  state: SortingState;
  arrayWithIds: { value: number; id: string }[];
  styleMode?: "smooth" | "glow" | "neon" | "grid";
}) {
  const max = Math.max(...state.array, 1);

  return (
    <div
      className="relative flex h-[380px] items-end gap-1 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/75 p-4 md:gap-2 md:p-6"
      aria-label="Sorting visualization stage"
    >
      {/* Background oscilloscope lines for grid mode */}
      {styleMode === "grid" ? (
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none rounded-[2rem]" />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,.12),transparent_45%)] pointer-events-none" />
      )}

      {arrayWithIds.map((item, index) => {
        const height = Math.max(7, (item.value / max) * 100);
        const isComparing = state.comparing.includes(index);
        const isSwapping = state.swapping.includes(index);
        const isSorted = state.sorted.includes(index);

        let barClass = "";

        if (styleMode === "neon") {
          // Sharp neon borders
          barClass = "border-2 rounded-t-lg bg-slate-950/70";
          if (isSwapping) {
            barClass += " border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)]";
          } else if (isComparing) {
            barClass += " border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]";
          } else if (isSorted) {
            barClass += " border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.4)]";
          } else {
            barClass += " border-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.2)]";
          }
        } else if (styleMode === "glow") {
          // Standard gradients + custom heavy shadows
          const color = getBarColor(index, state);
          barClass = `rounded-t-lg bg-gradient-to-t ${color}`;
          if (isSwapping) {
            barClass += " shadow-[0_0_22px_rgba(244,63,94,0.75)] scale-105 z-10";
          } else if (isComparing) {
            barClass += " shadow-[0_0_18px_rgba(250,204,21,0.65)] z-10";
          } else if (isSorted) {
            barClass += " shadow-[0_0_15px_rgba(52,211,153,0.4)]";
          }
        } else if (styleMode === "grid") {
          // Sharp square blocks, retro colors
          barClass = "rounded-none";
          if (isSwapping) {
            barClass += " bg-rose-500 shadow-[0_0_10px_#f43f5e]";
          } else if (isComparing) {
            barClass += " bg-yellow-500 shadow-[0_0_10px_#eab308]";
          } else if (isSorted) {
            barClass += " bg-emerald-500 shadow-[0_0_8px_#10b981]";
          } else {
            barClass += " bg-cyan-500/80 shadow-[0_0_6px_rgba(6,182,212,0.4)]";
          }
        } else {
          // Default: "smooth"
          const color = getBarColor(index, state);
          barClass = `rounded-t-xl bg-gradient-to-t ${color} shadow-lg`;
        }

        return (
          <motion.div
            key={item.id}
            layout
            className={`relative flex-1 ${barClass} transition-all`}
            style={{ height: `${height}%`, minHeight: 18 }}
            animate={{
              scaleY: isSwapping ? 1.08 : 1,
              y: isComparing ? -8 : 0
            }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            {state.array.length <= 36 && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 font-mono text-xs text-slate-300">
                {item.value}
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

function getBarColor(index: number, state: SortingState) {
  if (state.sorted.includes(index)) return "from-emerald-500 to-lime-200 shadow-emerald-300/40";
  if (state.pivot === index) return "from-purple-600 to-fuchsia-200 shadow-purple-300/40";
  if (state.minIndex === index) return "from-orange-500 to-amber-200 shadow-orange-300/40";
  if (state.swapping.includes(index)) return "from-rose-500 to-red-200 shadow-rose-300/50";
  if (state.comparing.includes(index)) return "from-yellow-500 to-amber-100 shadow-yellow-300/40";
  return "from-blue-600 via-cyan-500 to-cyan-100 shadow-cyan-300/20";
}
