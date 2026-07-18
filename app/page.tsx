import { AlgorithmLibraryPreview } from "@/components/home/algorithm-library-preview";
import { ComplexityGrowth } from "@/components/home/complexity-growth";
import { FeatureGrid } from "@/components/home/feature-grid";
import { GraphShowcase } from "@/components/home/graph-showcase";
import { Hero } from "@/components/home/hero";
import { LearningShowcase } from "@/components/home/learning-showcase";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-slate-950">
      <Hero />
      <AlgorithmLibraryPreview />
      <GraphShowcase />
      <ComplexityGrowth />
      <FeatureGrid />
      <LearningShowcase />
    </main>
  );
}
