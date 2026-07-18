"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Box,
  Layers,
  RefreshCw,
  ArrowLeftRight,
  LayoutGrid,
  TrendingUp,
  GitFork,
  Binary
} from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type DSType = "linkedlist" | "stack" | "queue" | "deque" | "array" | "matrix" | "bst" | "heap";

export default function DataStructuresPage() {
  const [activeTab, setActiveTab] = useState<DSType>("linkedlist");

  // Global State for DS representations
  const [stack, setStack] = useState<number[]>([42, 28, 17, 9]);
  const [stackPeekMsg, setStackPeekMsg] = useState("");

  const [queue, setQueue] = useState<number[]>([15, 30, 45, 60]);
  const [queuePeekMsg, setQueuePeekMsg] = useState("");

  const [deque, setDeque] = useState<number[]>([8, 16, 24, 32]);
  const [dequeMsg, setDequeMsg] = useState("");

  const [arrayList, setArrayList] = useState<number[]>([10, 20, 30, 40, 50, 60]);
  const [arrayMsg, setArrayMsg] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);

  const [matrix, setMatrix] = useState<number[][]>([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]);
  const [matrixMsg, setMatrixMsg] = useState("");
  const [activeCells, setActiveCells] = useState<string[]>([]); // "row-col" e.g. "0-1"

  const [list, setList] = useState<number[]>([10, 20, 30, 40]);
  const [listExplanation, setListExplanation] = useState("Linked List initialized with 4 nodes.");

  // Tree representation for Heap & BST
  const [bstRoot, setBstRoot] = useState<number[]>([50, 30, 70, 20, 40, 60, 80]);
  const [bstMsg, setBstMsg] = useState("");
  const [bstHighlight, setBstHighlight] = useState<number | null>(null);

  const [heapArray, setHeapArray] = useState<number[]>([90, 80, 70, 40, 50, 30, 60]);
  const [heapMsg, setHeapMsg] = useState("");

  // ==========================================
  // STACK ACTIONS
  // ==========================================
  const pushStack = () => {
    if (stack.length >= 8) {
      setStackPeekMsg("Stack Overflow! Maximum size is 8.");
      return;
    }
    const val = Math.floor(Math.random() * 89) + 10;
    setStack((prev) => [val, ...prev]);
    setStackPeekMsg(`Pushed ${val} onto the Stack.`);
  };
  const popStack = () => {
    if (stack.length === 0) {
      setStackPeekMsg("Stack Underflow! The Stack is empty.");
      return;
    }
    const val = stack[0];
    setStack((prev) => prev.slice(1));
    setStackPeekMsg(`Popped ${val} from the Stack.`);
  };
  const peekStack = () => {
    if (stack.length === 0) {
      setStackPeekMsg("Nothing to peek. The Stack is empty.");
      return;
    }
    setStackPeekMsg(`Top of Stack value is ${stack[0]}.`);
  };

  // ==========================================
  // QUEUE ACTIONS
  // ==========================================
  const enqueue = () => {
    if (queue.length >= 8) {
      setQueuePeekMsg("Queue Full! Maximum size is 8.");
      return;
    }
    const val = Math.floor(Math.random() * 89) + 10;
    setQueue((prev) => [...prev, val]);
    setQueuePeekMsg(`Enqueued ${val} to the back.`);
  };
  const dequeue = () => {
    if (queue.length === 0) {
      setQueuePeekMsg("Queue Underflow! The Queue is empty.");
      return;
    }
    const val = queue[0];
    setQueue((prev) => prev.slice(1));
    setQueuePeekMsg(`Dequeued ${val} from the front.`);
  };
  const peekQueue = () => {
    if (queue.length === 0) {
      setQueuePeekMsg("Nothing to peek. The Queue is empty.");
      return;
    }
    setQueuePeekMsg(`Front of Queue value is ${queue[0]}.`);
  };

  // ==========================================
  // DEQUE ACTIONS
  // ==========================================
  const pushFrontDeque = () => {
    if (deque.length >= 8) {
      setDequeMsg("Deque Full! Maximum size is 8.");
      return;
    }
    const val = Math.floor(Math.random() * 89) + 10;
    setDeque((prev) => [val, ...prev]);
    setDequeMsg(`Pushed ${val} to the front.`);
  };
  const pushBackDeque = () => {
    if (deque.length >= 8) {
      setDequeMsg("Deque Full! Maximum size is 8.");
      return;
    }
    const val = Math.floor(Math.random() * 89) + 10;
    setDeque((prev) => [...prev, val]);
    setDequeMsg(`Pushed ${val} to the back.`);
  };
  const popFrontDeque = () => {
    if (deque.length === 0) {
      setDequeMsg("Deque Empty! Underflow.");
      return;
    }
    const val = deque[0];
    setDeque((prev) => prev.slice(1));
    setDequeMsg(`Popped ${val} from the front.`);
  };
  const popBackDeque = () => {
    if (deque.length === 0) {
      setDequeMsg("Deque Empty! Underflow.");
      return;
    }
    const val = deque[deque.length - 1];
    setDeque((prev) => prev.slice(0, -1));
    setDequeMsg(`Popped ${val} from the back.`);
  };

  // ==========================================
  // ARRAY ACTIONS
  // ==========================================
  const lookupIndex = () => {
    const idx = Math.floor(Math.random() * arrayList.length);
    setHighlightedIndex(idx);
    setArrayMsg(`Lookup at index ${idx}: found value ${arrayList[idx]}. Access is O(1) in contiguous memory.`);
  };
  const insertAtIndex = () => {
    if (arrayList.length >= 8) {
      setArrayMsg("Array reached capacity limit of 8 for visualization.");
      return;
    }
    const idx = Math.floor(Math.random() * (arrayList.length + 1));
    const val = Math.floor(Math.random() * 89) + 10;
    const nextList = [...arrayList];
    nextList.splice(idx, 0, val);
    setArrayList(nextList);
    setHighlightedIndex(idx);
    setArrayMsg(`Inserted ${val} at index ${idx}. Elements to the right were shifted (takes O(n) worst case).`);
  };
  const deleteAtIndex = () => {
    if (arrayList.length === 0) return;
    const idx = Math.floor(Math.random() * arrayList.length);
    const val = arrayList[idx];
    const nextList = [...arrayList];
    nextList.splice(idx, 1);
    setArrayList(nextList);
    setHighlightedIndex(null);
    setArrayMsg(`Deleted ${val} at index ${idx}. Remaining elements shifted left to close gaps (takes O(n)).`);
  };

  // ==========================================
  // MATRIX ACTIONS
  // ==========================================
  const traverseRowMajor = async () => {
    setMatrixMsg("Starting Row-Major Traversal...");
    setActiveCells([]);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        await new Promise((res) => setTimeout(res, 350));
        setActiveCells((prev) => [...prev, `${r}-${c}`]);
        setMatrixMsg(`Visiting cell (${r}, ${c}) = ${matrix[r][c]}. Offset = row * width + col.`);
      }
    }
  };
  const traverseColMajor = async () => {
    setMatrixMsg("Starting Column-Major Traversal...");
    setActiveCells([]);
    for (let c = 0; c < 3; c++) {
      for (let r = 0; r < 3; r++) {
        await new Promise((res) => setTimeout(res, 350));
        setActiveCells((prev) => [...prev, `${r}-${c}`]);
        setMatrixMsg(`Visiting cell (${r}, ${c}) = ${matrix[r][c]}. Offset = col * height + row.`);
      }
    }
  };
  const transposeMatrix = () => {
    const nextMatrix = [
      [matrix[0][0], matrix[1][0], matrix[2][0]],
      [matrix[0][1], matrix[1][1], matrix[2][1]],
      [matrix[0][2], matrix[1][2], matrix[2][2]]
    ];
    setMatrix(nextMatrix);
    setActiveCells([]);
    setMatrixMsg("Transposed Matrix! Swapped columns and rows (matrix[i][j] = matrix[j][i]).");
  };

  // ==========================================
  // BST ACTIONS
  // ==========================================
  const searchBst = () => {
    if (bstRoot.length === 0) return;
    const targets = [20, 30, 40, 50, 60, 70, 80];
    const target = targets[Math.floor(Math.random() * targets.length)];
    setBstMsg(`Searching for node ${target}...`);
    let idx = 0;
    const path: number[] = [];
    const traverse = (nodeIndex: number) => {
      if (nodeIndex >= bstRoot.length || bstRoot[nodeIndex] === undefined) return;
      const val = bstRoot[nodeIndex];
      path.push(val);
      if (val === target) {
        setBstHighlight(val);
        setBstMsg(`Found ${target}! Search path: ${path.join(" -> ")}.`);
        return;
      }
      if (target < val) {
        traverse(nodeIndex * 2 + 1);
      } else {
        traverse(nodeIndex * 2 + 2);
      }
    };
    traverse(0);
  };
  const insertBstNode = () => {
    const nextVal = Math.floor(Math.random() * 89) + 10;
    if (bstRoot.includes(nextVal)) return;
    // Basic array tree insertion mapping index
    const nextTree = [...bstRoot];
    let idx = 0;
    let placed = false;
    while (idx < 15 && !placed) {
      if (nextTree[idx] === undefined || nextTree[idx] === null) {
        nextTree[idx] = nextVal;
        placed = true;
      } else if (nextVal < nextTree[idx]) {
        idx = idx * 2 + 1;
      } else {
        idx = idx * 2 + 2;
      }
    }
    if (placed) {
      setBstRoot(nextTree);
      setBstHighlight(nextVal);
      setBstMsg(`Inserted node ${nextVal} into the Binary Search Tree.`);
    } else {
      setBstMsg("BST height limit exceeded for simple grid visualization!");
    }
  };

  // ==========================================
  // HEAP ACTIONS
  // ==========================================
  const insertHeap = () => {
    if (heapArray.length >= 10) {
      setHeapMsg("Heap size limit reached for visualization.");
      return;
    }
    const val = Math.floor(Math.random() * 89) + 10;
    const nextHeap = [...heapArray, val];
    // Perform heapify-up
    let currentIdx = nextHeap.length - 1;
    while (currentIdx > 0) {
      const parentIdx = Math.floor((currentIdx - 1) / 2);
      if (nextHeap[currentIdx] > nextHeap[parentIdx]) {
        [nextHeap[currentIdx], nextHeap[parentIdx]] = [nextHeap[parentIdx], nextHeap[currentIdx]];
        currentIdx = parentIdx;
      } else {
        break;
      }
    }
    setHeapArray(nextHeap);
    setHeapMsg(`Inserted ${val}. Bubbled up parent swaps to preserve Max Heap property.`);
  };
  const extractMax = () => {
    if (heapArray.length === 0) {
      setHeapMsg("Heap Underflow! Empty heap.");
      return;
    }
    const maxVal = heapArray[0];
    if (heapArray.length === 1) {
      setHeapArray([]);
      setHeapMsg(`Extracted Max value ${maxVal}. Heap is now empty.`);
      return;
    }
    const nextHeap = [...heapArray];
    const lastVal = nextHeap.pop()!;
    nextHeap[0] = lastVal;

    // Perform heapify-down
    let currentIdx = 0;
    while (currentIdx * 2 + 1 < nextHeap.length) {
      let largestIdx = currentIdx * 2 + 1;
      const rightIdx = currentIdx * 2 + 2;
      if (rightIdx < nextHeap.length && nextHeap[rightIdx] > nextHeap[largestIdx]) {
        largestIdx = rightIdx;
      }
      if (nextHeap[currentIdx] < nextHeap[largestIdx]) {
        [nextHeap[currentIdx], nextHeap[largestIdx]] = [nextHeap[largestIdx], nextHeap[currentIdx]];
        currentIdx = largestIdx;
      } else {
        break;
      }
    }
    setHeapArray(nextHeap);
    setHeapMsg(`Extracted Max root ${maxVal}. Replaced with last element ${lastVal} and bubbled down.`);
  };

  // ==========================================
  // LINKED LIST ACTIONS
  // ==========================================
  const insertHead = () => {
    if (list.length >= 7) return;
    const val = Math.floor(Math.random() * 89) + 10;
    setList((prev) => [val, ...prev]);
    setListExplanation(`Inserted node ${val} at the head. Old head points to new node.`);
  };
  const insertTail = () => {
    if (list.length >= 7) return;
    const val = Math.floor(Math.random() * 89) + 10;
    setList((prev) => [...prev, val]);
    setListExplanation(`Inserted node ${val} at the tail. Old tail next pointer updated to point to new node.`);
  };
  const deleteHead = () => {
    if (list.length === 0) {
      setListExplanation("Linked List is already empty.");
      return;
    }
    const val = list[0];
    setList((prev) => prev.slice(1));
    setListExplanation(`Deleted head node containing ${val}. Head pointer shifted to next node.`);
  };
  const deleteTail = () => {
    if (list.length === 0) {
      setListExplanation("Linked List is already empty.");
      return;
    }
    const val = list[list.length - 1];
    setList((prev) => prev.slice(0, -1));
    setListExplanation(`Deleted tail node containing ${val}. Previous node's next pointer updated to Null.`);
  };
  const reverseList = () => {
    if (list.length <= 1) return;
    setList((prev) => [...prev].reverse());
    setListExplanation("Reversed list. Iterated through nodes and swapped all next pointers to point to predecessor nodes.");
  };

  return (
    <PageShell
      eyebrow="Interactive Lab"
      title="Data Structures Playground"
      description="Build, inspect, and modify core memory models. Run pushes, pops, pointer swaps, heapify, and matrix traversals in real-time."
    >
      <AnimatedBackground />

      {/* Tabs list (horizontal layout wrapper) */}
      <div className="mb-8 flex justify-center w-full px-4 overflow-hidden">
        <div className="glass flex overflow-x-auto justify-start md:justify-center gap-1.5 rounded-3xl p-1.5 w-full max-w-4xl scrollbar-none">
          {[
            { id: "linkedlist", label: "Linked List", icon: ArrowLeftRight },
            { id: "stack", label: "Stack", icon: Layers },
            { id: "queue", label: "Queue", icon: Box },
            { id: "deque", label: "Deque", icon: ArrowLeftRight },
            { id: "array", label: "Array", icon: TrendingUp },
            { id: "matrix", label: "Matrix", icon: LayoutGrid },
            { id: "bst", label: "BST", icon: Binary },
            { id: "heap", label: "Binary Heap", icon: GitFork }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as DSType);
                  setHighlightedIndex(null);
                  setStackPeekMsg("");
                  setQueuePeekMsg("");
                  setDequeMsg("");
                  setArrayMsg("");
                  setMatrixMsg("");
                  setBstMsg("");
                  setHeapMsg("");
                }}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-cyan-400 text-slate-950 shadow-glow"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Side: Playground Visualizer */}
        <Card className="glass relative overflow-hidden min-h-[460px] flex flex-col justify-between">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,.08),transparent_40%)]" />
          <CardHeader>
            <CardTitle className="text-white capitalize">{activeTab} Visualization</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-center p-6 md:p-8">
            <div className="flex flex-1 items-center justify-center py-6">
              <AnimatePresence mode="popLayout">
                {/* 1. Stack */}
                {activeTab === "stack" && (
                  <div className="flex w-64 flex-col items-center justify-end rounded-b-[2rem] border-b-4 border-x-4 border-cyan-400/30 bg-slate-950/40 p-4 h-72 gap-2">
                    {stack.length === 0 ? (
                      <p className="text-center font-mono text-xs text-slate-500">Stack Empty (Underflow)</p>
                    ) : (
                      stack.map((item, index) => (
                        <motion.div
                          key={item}
                          layoutId={`stack-${item}`}
                          initial={{ opacity: 0, y: -40, scale: 0.8 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 120, scale: 0.9 }}
                          className={`w-full rounded-xl p-3 text-center font-mono font-bold text-white shadow-md border ${
                            index === 0
                              ? "bg-gradient-to-r from-cyan-500 to-blue-500 border-cyan-300 shadow-glow"
                              : "bg-slate-900 border-white/10"
                          }`}
                        >
                          {item} {index === 0 && <span className="ml-2 text-[10px] text-cyan-200">(TOP)</span>}
                        </motion.div>
                      ))
                    )}
                  </div>
                )}

                {/* 2. Queue */}
                {activeTab === "queue" && (
                  <div className="flex w-full max-w-xl items-center justify-center gap-2 p-4 min-h-32">
                    {queue.length === 0 ? (
                      <p className="text-center font-mono text-xs text-slate-500">Queue Empty</p>
                    ) : (
                      <div className="flex w-full items-center gap-2 py-4 justify-center">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Out</span>
                        {queue.map((item, index) => (
                          <motion.div
                            key={item}
                            layoutId={`queue-${item}`}
                            initial={{ opacity: 0, x: -50, scale: 0.8 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 50, scale: 0.8 }}
                            className={`flex h-14 w-14 items-center justify-center rounded-xl font-mono text-sm font-bold border ${
                              index === 0
                                ? "bg-gradient-to-br from-emerald-500 to-cyan-400 border-emerald-300 text-slate-950 shadow-glow"
                                : index === queue.length - 1
                                  ? "bg-gradient-to-br from-purple-600 to-fuchsia-500 border-purple-300 text-white"
                                  : "bg-slate-900 border-white/10 text-white"
                            }`}
                          >
                            <span>{item}</span>
                          </motion.div>
                        ))}
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">In</span>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Linked List */}
                {activeTab === "linkedlist" && (
                  <div className="flex w-full items-center justify-center gap-1.5 flex-wrap p-4 overflow-x-auto min-h-32">
                    {list.length === 0 ? (
                      <p className="text-center font-mono text-slate-500 text-xs">List Empty (Null)</p>
                    ) : (
                      list.map((item, index) => (
                        <div key={item} className="flex items-center gap-1.5">
                          <motion.div
                            layoutId={`node-${item}`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="flex flex-col rounded-xl border bg-slate-900 text-white shadow-lg overflow-hidden border-white/10"
                          >
                            <div className="px-3 py-1 bg-slate-950 font-mono text-[9px] text-slate-400 flex items-center justify-between gap-2">
                              <span>[{index}]</span>
                              {index === 0 && <span className="text-cyan-300">Head</span>}
                              {index === list.length - 1 && <span className="text-purple-300">Tail</span>}
                            </div>
                            <div className="flex items-center">
                              <div className="px-4 py-3 font-mono font-black text-sm bg-white/[0.01]">
                                {item}
                              </div>
                              <div className="px-2 py-3 border-l border-white/10 bg-slate-950/40 text-cyan-300 font-mono text-[10px]">
                                ptr
                              </div>
                            </div>
                          </motion.div>
                          {index < list.length - 1 ? (
                            <ArrowRight className="h-4 w-4 text-cyan-300 shrink-0" />
                          ) : (
                            <div className="flex items-center gap-0.5 text-slate-500 shrink-0">
                              <ArrowRight className="h-4 w-4" />
                              <span className="font-mono text-[9px]">Null</span>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 4. Deque */}
                {activeTab === "deque" && (
                  <div className="flex w-full max-w-xl flex-col items-center justify-center p-4 min-h-32">
                    <div className="flex w-full items-center justify-between border-b border-white/10 pb-2 mb-4 text-xs text-slate-400 font-mono">
                      <span>FRONT POINTER</span>
                      <span>BACK POINTER</span>
                    </div>
                    {deque.length === 0 ? (
                      <p className="text-center font-mono text-xs text-slate-500">Deque Empty</p>
                    ) : (
                      <div className="flex items-center gap-1.5 py-4 justify-center">
                        {deque.map((item, index) => (
                          <motion.div
                            key={item}
                            layoutId={`deque-${item}`}
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                            className={`flex h-14 w-14 items-center justify-center rounded-xl font-mono text-sm font-bold border ${
                              index === 0
                                ? "bg-cyan-500/25 border-cyan-400 text-cyan-200"
                                : index === deque.length - 1
                                  ? "bg-purple-500/25 border-purple-400 text-purple-200"
                                  : "bg-slate-900 border-white/10 text-white"
                            }`}
                          >
                            <span>{item}</span>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Array */}
                {activeTab === "array" && (
                  <div className="flex w-full flex-col items-center justify-center p-4 min-h-32">
                    <div className="flex items-center gap-1 bg-slate-950/60 p-2 rounded-2xl border border-white/5 overflow-x-auto w-full justify-center">
                      {arrayList.map((item, index) => {
                        const isHighlighted = highlightedIndex === index;
                        return (
                          <motion.div
                            key={`${item}-${index}`}
                            layout
                            className={`flex flex-col items-center border transition-all ${
                              isHighlighted
                                ? "border-cyan-400 bg-cyan-400/10 shadow-glow"
                                : "border-white/10 bg-slate-900"
                            } rounded-xl overflow-hidden shrink-0 w-14`}
                          >
                            <span className="w-full bg-slate-950/80 py-1 text-center font-mono text-[9px] text-slate-500 border-b border-white/10">
                              Idx {index}
                            </span>
                            <span className="py-3 font-mono font-bold text-sm text-white">
                              {item}
                            </span>
                            <span className="w-full bg-slate-950/50 py-0.5 text-center font-mono text-[8px] text-slate-600">
                              {0x1000 + index * 4}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 6. Matrix */}
                {activeTab === "matrix" && (
                  <div className="flex w-full flex-col items-center justify-center p-4 min-h-32">
                    <div className="grid grid-cols-3 gap-2 bg-slate-950/40 p-4 rounded-3xl border border-white/10">
                      {matrix.map((row, rIdx) =>
                        row.map((val, cIdx) => {
                          const key = `${rIdx}-${cIdx}`;
                          const isActive = activeCells.includes(key);
                          return (
                            <motion.div
                              key={key}
                              className={`h-14 w-14 rounded-xl border flex flex-col items-center justify-center font-mono transition-all ${
                                isActive
                                  ? "bg-cyan-400/20 border-cyan-400 text-cyan-200 shadow-glow scale-105"
                                  : "bg-slate-900 border-white/10 text-white"
                              }`}
                            >
                              <span className="text-[9px] text-slate-500">[{rIdx}][{cIdx}]</span>
                              <span className="font-bold text-sm mt-0.5">{val}</span>
                            </motion.div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

                {/* 7. BST (Binary Search Tree Layout) */}
                {activeTab === "bst" && (
                  <div className="relative w-full max-w-xl h-64 border border-white/5 bg-slate-950/30 rounded-3xl p-2 overflow-hidden flex items-center justify-center">
                    <svg className="w-full h-full text-slate-800" viewBox="0 0 400 240">
                      {/* Left side node paths */}
                      {bstRoot[0] !== undefined && (
                        <>
                          {bstRoot[1] !== undefined && <line x1="200" y1="30" x2="100" y2="90" stroke="currentColor" strokeWidth="1.5" />}
                          {bstRoot[2] !== undefined && <line x1="200" y1="30" x2="300" y2="90" stroke="currentColor" strokeWidth="1.5" />}
                          {bstRoot[3] !== undefined && <line x1="100" y1="90" x2="50" y2="150" stroke="currentColor" strokeWidth="1.5" />}
                          {bstRoot[4] !== undefined && <line x1="100" y1="90" x2="150" y2="150" stroke="currentColor" strokeWidth="1.5" />}
                          {bstRoot[5] !== undefined && <line x1="300" y1="90" x2="250" y2="150" stroke="currentColor" strokeWidth="1.5" />}
                          {bstRoot[6] !== undefined && <line x1="300" y1="90" x2="350" y2="150" stroke="currentColor" strokeWidth="1.5" />}
                        </>
                      )}

                      {/* Nodes overlay inside SVG */}
                      {bstRoot.map((val, idx) => {
                        if (val === undefined || val === null) return null;
                        // Positions
                        let x = 200;
                        let y = 30;
                        if (idx === 1) { x = 100; y = 90; }
                        else if (idx === 2) { x = 300; y = 90; }
                        else if (idx === 3) { x = 50; y = 150; }
                        else if (idx === 4) { x = 150; y = 150; }
                        else if (idx === 5) { x = 250; y = 150; }
                        else if (idx === 6) { x = 350; y = 150; }
                        else if (idx > 6) return null; // limit display to 3 levels

                        const isHighlighted = bstHighlight === val;

                        return (
                          <g key={idx}>
                            <circle
                              cx={x}
                              cy={y}
                              r="15"
                              fill="#0f172a"
                              stroke={isHighlighted ? "#22d3ee" : "rgba(255,255,255,0.15)"}
                              strokeWidth={isHighlighted ? "2" : "1.5"}
                            />
                            <text
                              x={x}
                              y={y}
                              fill={isHighlighted ? "#22d3ee" : "#ffffff"}
                              fontSize="11"
                              fontFamily="monospace"
                              fontWeight="bold"
                              textAnchor="middle"
                              alignmentBaseline="middle"
                              dy="3"
                            >
                              {val}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                )}

                {/* 8. Heap */}
                {activeTab === "heap" && (
                  <div className="flex w-full flex-col items-center justify-center p-4 gap-4">
                    {/* Heap Tree Layout */}
                    <div className="relative w-full max-w-xl h-44 border border-white/5 bg-slate-950/20 rounded-3xl flex items-center justify-center">
                      <svg className="w-full h-full text-slate-800" viewBox="0 0 400 180">
                        {heapArray[0] !== undefined && (
                          <>
                            {heapArray[1] !== undefined && <line x1="200" y1="24" x2="100" y2="76" stroke="currentColor" strokeWidth="1.5" />}
                            {heapArray[2] !== undefined && <line x1="200" y1="24" x2="300" y2="76" stroke="currentColor" strokeWidth="1.5" />}
                            {heapArray[3] !== undefined && <line x1="100" y1="76" x2="60" y2="128" stroke="currentColor" strokeWidth="1.5" />}
                            {heapArray[4] !== undefined && <line x1="100" y1="76" x2="140" y2="128" stroke="currentColor" strokeWidth="1.5" />}
                            {heapArray[5] !== undefined && <line x1="300" y1="76" x2="260" y2="128" stroke="currentColor" strokeWidth="1.5" />}
                            {heapArray[6] !== undefined && <line x1="300" y1="76" x2="340" y2="128" stroke="currentColor" strokeWidth="1.5" />}
                          </>
                        )}

                        {heapArray.map((val, idx) => {
                          let x = 200;
                          let y = 24;
                          if (idx === 1) { x = 100; y = 76; }
                          else if (idx === 2) { x = 300; y = 76; }
                          else if (idx === 3) { x = 60; y = 128; }
                          else if (idx === 4) { x = 140; y = 128; }
                          else if (idx === 5) { x = 260; y = 128; }
                          else if (idx === 6) { x = 340; y = 128; }
                          else if (idx > 6) return null; // display max 3 levels

                          return (
                            <g key={idx}>
                              <circle
                                cx={x}
                                cy={y}
                                r="13"
                                fill="#0f172a"
                                stroke="rgba(255,255,255,0.15)"
                                strokeWidth="1.5"
                              />
                              <text
                                x={x}
                                y={y}
                                fill="#ffffff"
                                fontSize="9"
                                fontFamily="monospace"
                                fontWeight="bold"
                                textAnchor="middle"
                                alignmentBaseline="middle"
                                dy="3"
                              >
                                {val}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* Heap Array Representation */}
                    <div className="flex items-center gap-1 bg-slate-900/60 p-2 rounded-2xl border border-white/10 overflow-x-auto w-full justify-center">
                      {heapArray.map((val, index) => (
                        <div key={index} className="flex flex-col items-center bg-slate-950 border border-white/5 rounded-xl shrink-0 w-11">
                          <span className="text-[8px] text-slate-500 py-0.5">{index}</span>
                          <span className="font-mono text-xs font-bold text-cyan-200 py-2">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>

        {/* Right Side: Operational Control Panel */}
        <div className="space-y-6">
          <Card className="glass h-fit">
            <CardHeader>
              <CardTitle className="text-white">Operation Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Stack Controls */}
              {activeTab === "stack" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="secondary" onClick={pushStack}>Push (LIFO)</Button>
                    <Button variant="secondary" onClick={popStack}>Pop (LIFO)</Button>
                    <Button variant="secondary" onClick={peekStack}>Peek</Button>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="font-mono text-sm text-cyan-200">
                      {stackPeekMsg || "Modify the stack above to trace memory allocations."}
                    </p>
                  </div>
                </div>
              )}

              {/* Queue Controls */}
              {activeTab === "queue" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="secondary" onClick={enqueue}>Enqueue</Button>
                    <Button variant="secondary" onClick={dequeue}>Dequeue</Button>
                    <Button variant="secondary" onClick={peekQueue}>Peek</Button>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="font-mono text-sm text-emerald-300">
                      {queuePeekMsg || "Modify the queue above to see FIFO traversal in action."}
                    </p>
                  </div>
                </div>
              )}

              {/* Linked List Controls */}
              {activeTab === "linkedlist" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="secondary" onClick={insertHead}>Insert Head</Button>
                    <Button variant="secondary" onClick={insertTail}>Insert Tail</Button>
                    <Button variant="secondary" onClick={deleteHead}>Delete Head</Button>
                    <Button variant="secondary" onClick={deleteTail}>Delete Tail</Button>
                  </div>
                  <Button className="w-full" variant="secondary" onClick={reverseList}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Reverse Linked List
                  </Button>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="text-sm text-slate-300 leading-6">{listExplanation}</p>
                  </div>
                </div>
              )}

              {/* Deque Controls */}
              {activeTab === "deque" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="secondary" onClick={pushFrontDeque}>Push Front</Button>
                    <Button variant="secondary" onClick={pushBackDeque}>Push Back</Button>
                    <Button variant="secondary" onClick={popFrontDeque}>Pop Front</Button>
                    <Button variant="secondary" onClick={popBackDeque}>Pop Back</Button>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="font-mono text-sm text-cyan-200">
                      {dequeMsg || "Deque supports O(1) double-ended insertion and deletion."}
                    </p>
                  </div>
                </div>
              )}

              {/* Array Controls */}
              {activeTab === "array" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="secondary" onClick={insertAtIndex}>Insert (Index)</Button>
                    <Button variant="secondary" onClick={deleteAtIndex}>Delete (Index)</Button>
                    <Button variant="secondary" onClick={lookupIndex}>O(1) Lookup</Button>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="text-sm text-slate-300 leading-6">
                      {arrayMsg || "Contiguous blocks of memory. Access is O(1). Insert/Delete triggers items shift (O(n))."}
                    </p>
                  </div>
                </div>
              )}

              {/* Matrix Controls */}
              {activeTab === "matrix" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="secondary" onClick={traverseRowMajor}>Row-Major</Button>
                    <Button variant="secondary" onClick={traverseColMajor}>Col-Major</Button>
                    <Button variant="secondary" onClick={transposeMatrix}>Transpose</Button>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="text-sm text-slate-300 leading-6">
                      {matrixMsg || "2D contiguous grids. Row-major travels left-to-right, col-major travels top-to-bottom."}
                    </p>
                  </div>
                </div>
              )}

              {/* BST Controls */}
              {activeTab === "bst" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="secondary" onClick={insertBstNode}>Insert Node</Button>
                    <Button variant="secondary" onClick={searchBst}>Random Search</Button>
                  </div>
                  <Button className="w-full" variant="secondary" onClick={() => { setBstRoot([50, 30, 70]); setBstMsg("BST reset."); }}>
                    Reset Tree
                  </Button>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="font-mono text-sm text-cyan-200">
                      {bstMsg || "Maintains sorting balance. Values on left subtree < Root. Right subtree > Root."}
                    </p>
                  </div>
                </div>
              )}

              {/* Heap Controls */}
              {activeTab === "heap" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="secondary" onClick={insertHeap}>Insert (Max Heap)</Button>
                    <Button variant="secondary" onClick={extractMax}>Extract Max</Button>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] p-4 min-h-16 flex items-center">
                    <p className="font-mono text-sm text-cyan-200">
                      {heapMsg || "Max Heap property: Parent is always strictly larger than children. Root is always maximum."}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Time and Space Complexity */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-white">Time & Space Complexities</CardTitle>
            </CardHeader>
            <CardContent>
              {activeTab === "stack" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Push" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Pop" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Peek" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Space (Total)" time="O(n)" space="-" />
                </div>
              )}

              {activeTab === "queue" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Enqueue" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Dequeue" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Front Peek" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Space (Total)" time="O(n)" space="-" />
                </div>
              )}

              {activeTab === "linkedlist" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Insert/Delete Head" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Insert/Delete Tail" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Search Node" time="O(n)" space="O(1)" />
                  <ComplexityInfo title="Reverse List" time="O(n)" space="O(1)" />
                </div>
              )}

              {activeTab === "deque" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Push Front/Back" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Pop Front/Back" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Space (Total)" time="O(n)" space="-" />
                </div>
              )}

              {activeTab === "array" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Access" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Insert (Worst)" time="O(n)" space="O(1)" />
                  <ComplexityInfo title="Delete (Worst)" time="O(n)" space="O(1)" />
                  <ComplexityInfo title="Space (Total)" time="O(n)" space="-" />
                </div>
              )}

              {activeTab === "matrix" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Row Traversal" time="O(r*c)" space="O(1)" />
                  <ComplexityInfo title="Col Traversal" time="O(r*c)" space="O(1)" />
                  <ComplexityInfo title="Transpose" time="O(r*c)" space="O(1)" />
                  <ComplexityInfo title="Space (Total)" time="O(r*c)" space="-" />
                </div>
              )}

              {activeTab === "bst" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Search (Avg)" time="O(log n)" space="O(log n)" />
                  <ComplexityInfo title="Insert (Avg)" time="O(log n)" space="O(log n)" />
                  <ComplexityInfo title="Search (Worst)" time="O(n)" space="O(n)" />
                  <ComplexityInfo title="Space (Total)" time="O(n)" space="-" />
                </div>
              )}

              {activeTab === "heap" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ComplexityInfo title="Insert" time="O(log n)" space="O(1)" />
                  <ComplexityInfo title="Extract Max" time="O(log n)" space="O(1)" />
                  <ComplexityInfo title="Get Max" time="O(1)" space="O(1)" />
                  <ComplexityInfo title="Space (Total)" time="O(n)" space="-" />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}

function ComplexityInfo({ title, time, space }: { title: string; time: string; space: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <h4 className="font-semibold text-white">{title}</h4>
      <div className="mt-2 flex justify-between text-xs font-mono text-cyan-200">
        <span>Time: {time}</span>
        {space !== "-" && <span>Space: {space}</span>}
      </div>
    </div>
  );
}
