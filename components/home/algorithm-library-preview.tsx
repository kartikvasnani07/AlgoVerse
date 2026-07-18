"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AlgorithmCard } from "@/components/algorithm-card";
import { Button } from "@/components/ui/button";
import { sortingAlgorithms } from "@/features/sorting/sorting-data";

export function AlgorithmLibraryPreview() {
  const algorithms = Object.values(sortingAlgorithms).slice(0, 6);

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200">Library</p>
          <h2 className="mt-3 text-4xl font-black text-white md:text-5xl">Algorithm cards with living previews.</h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Start with sorting, then branch into graphs, trees, DP, strings, math, and interview-focused learning paths.
          </p>
        </div>
        <Button variant="secondary" asChild>
          <Link href="/algorithms">
            View all
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {algorithms.map((algorithm) => (
          <AlgorithmCard key={algorithm.slug} algorithm={algorithm} />
        ))}
      </div>
    </section>
  );
}
