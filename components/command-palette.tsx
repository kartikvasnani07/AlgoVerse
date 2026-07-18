"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Command, Search } from "lucide-react";
import { algorithmCatalog } from "@/features/algorithms/catalog";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const normalized = query.toLowerCase();
    return algorithmCatalog
      .filter((item) => item.name.toLowerCase().includes(normalized) || item.category.toLowerCase().includes(normalized))
      .slice(0, 8);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-slate-950/70 p-4 backdrop-blur-xl" onClick={() => setOpen(false)}>
      <div className="glass mx-auto mt-24 max-w-2xl overflow-hidden rounded-[2rem]" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search className="h-5 w-5 text-cyan-200" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to an algorithm..."
            className="flex-1 bg-transparent text-white outline-none placeholder:text-slate-500"
          />
          <kbd className="rounded-lg bg-white/10 px-2 py-1 font-mono text-xs text-slate-400">Esc</kbd>
        </div>
        <div className="max-h-96 overflow-y-auto p-3">
          {results.map((item) => {
            const href = item.category === "Sorting" ? `/visualizer/${item.slug}` : "/algorithms";
            return (
              <Link
                key={item.slug}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-white/10"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200">
                  <Command className="h-4 w-4" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium text-white">{item.name}</span>
                  <span className="text-sm text-slate-400">{item.category} · {item.time.average}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
