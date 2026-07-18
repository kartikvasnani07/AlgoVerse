import { notFound } from "next/navigation";
import { SortingLab } from "@/features/sorting/sorting-lab";
import { GraphLab } from "@/features/graphs/graph-lab";
import { TreeLab } from "@/features/trees/tree-lab";
import { SearchingLab } from "@/features/searching/searching-lab";
import { DpLab } from "@/features/dp/dp-lab";
import { sortingAlgorithms } from "@/features/sorting/sorting-data";

export default async function VisualizerPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const isGraph = ["bfs", "dfs", "dijkstra", "prim"].includes(slug);
  const isTree = ["bst", "avl-tree", "avl", "heap"].includes(slug);
  const isSearching = ["binary-search", "queue"].includes(slug);
  const isDp = [
    "knapsack",
    "activity-selection",
    "n-queens",
    "kmp",
    "bitmasking",
    "sieve",
    "recursion-stack",
    "binary-lifting"
  ].includes(slug);

  if (isGraph) {
    return <GraphLab initialAlgorithm={slug} />;
  }

  if (isTree) {
    return <TreeLab initialAlgorithm={slug === "avl-tree" ? "avl" : slug} />;
  }

  if (isSearching) {
    return <SearchingLab initialAlgorithm={slug} />;
  }

  if (isDp) {
    return <DpLab initialAlgorithm={slug} />;
  }

  if (sortingAlgorithms[slug]) {
    return <SortingLab initialAlgorithm={slug} />;
  }

  notFound();
}
