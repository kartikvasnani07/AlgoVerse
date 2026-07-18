"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import type { SortingState } from "@/types/algorithm";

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

export function MiniSortingPreview({ states }: { states: SortingState[] }) {
  const [index, setIndex] = useState(0);

  const statesWithIds = useMemo(() => associateUniqueIds(states), [states]);

  useEffect(() => {
    setIndex(0);
  }, [states]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setIndex((value) => (value + 1) % states.length);
    }, 85);
    return () => window.clearTimeout(timeout);
  }, [index, states.length]);

  const state = states[index];
  const max = Math.max(...state.array, 1);
  const currentArrayWithIds = statesWithIds[index] || [];

  return (
    <div className="flex h-60 items-end gap-1 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
      {currentArrayWithIds.map((item, itemIndex) => (
        <motion.div
          key={item.id}
          layout
          className={`flex-1 rounded-t-lg ${
            state.sorted.includes(itemIndex)
              ? "bg-emerald-400"
              : state.swapping.includes(itemIndex)
                ? "bg-rose-400"
                : state.comparing.includes(itemIndex)
                  ? "bg-yellow-200"
                  : "bg-cyan-400"
          }`}
          style={{ height: `${Math.max(8, (item.value / max) * 100)}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      ))}
    </div>
  );
}
