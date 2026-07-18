"use client";

import { AlgorithmCard } from "@/components/algorithm-card";
import { AnimatedBackground } from "@/components/animated-background";
import { PageShell } from "@/components/layout/page-shell";
import { algorithmCatalog, categories } from "@/features/algorithms/catalog";

export default function AlgorithmsPage() {
  return (
    <PageShell
      eyebrow="Algorithm Library"
      title="Every major pattern, beautifully mapped."
      description="Browse sorting, searching, graph, tree, dynamic programming, greedy, string, bit, and math algorithms."
    >
      <AnimatedBackground />
      <div className="space-y-10">
        {categories.map((category) => (
          <section key={category}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">{category}</h2>
              <span className="rounded-full border border-cyan-400/20 px-3 py-1 text-xs text-cyan-200">
                {algorithmCatalog.filter((item) => item.category === category).length} modules
              </span>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {algorithmCatalog
                .filter((item) => item.category === category)
                .map((algorithm) => (
                  <AlgorithmCard key={algorithm.slug} algorithm={algorithm} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
