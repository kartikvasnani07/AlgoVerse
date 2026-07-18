"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Award, Brain, CheckCircle, XCircle, ArrowRight, ShieldCheck, Flame, Compass, Filter } from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  xp: number;
  topic: string;
  subtopic: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Challenging";
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What is the time complexity of looking up a value in a contiguous Array at a specific index?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(1)",
    explanation: "Arrays store elements in contiguous memory slots, meaning memory calculation is a direct offset calculation (address = base + index * size) which resolves in constant time.",
    xp: 50,
    topic: "Data Structures",
    subtopic: "Arrays",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "Which of the following sorting algorithms is inherently stable?",
    options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"],
    answer: "Merge Sort",
    explanation: "Merge Sort maintains the relative order of identical elements because during the merge step, the left run element is preferred over the right run when values are equal.",
    xp: 100,
    topic: "Sorting",
    subtopic: "Stability",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "Which data structure is typically used to implement Breadth-First Search (BFS) on a graph?",
    options: ["Stack", "Queue", "Priority Queue", "Hash Table"],
    answer: "Queue",
    explanation: "BFS explores neighbors level-by-level (FIFO structure). A queue holds the frontier nodes to verify we visit them in order of distance.",
    xp: 80,
    topic: "Graphs",
    subtopic: "Graph-Traversal",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "Which tree structure balances itself using rotations when child subtree heights differ by more than 1?",
    options: ["Binary Search Tree", "AVL Tree", "Trie", "Max Heap"],
    answer: "AVL Tree",
    explanation: "AVL trees enforce the height-balance property where heights of left/right subtrees differ by at most 1, rotating subtrees during inserts/deletions if violated.",
    xp: 120,
    topic: "Trees",
    subtopic: "Node-Search",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "Which sorting algorithm performs the minimum number of swaps/writes in the worst case?",
    options: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Merge Sort"],
    answer: "Selection Sort",
    explanation: "Selection Sort only performs at most O(n) swaps because it selects the absolute minimum from the unsorted region and places it directly into its final position once per outer loop pass.",
    xp: 150,
    topic: "Sorting",
    subtopic: "Swaps",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "What is the worst-case time complexity of Quick Sort when picking the last element as pivot on sorted data?",
    options: ["O(n log n)", "O(n)", "O(n²)", "O(2^n)"],
    answer: "O(n²)",
    explanation: "If the pivot choice consistently partitions the array into size 0 and size n-1 segments (like on already-sorted data with the last element pivot), Quick Sort degrades to quadratic time.",
    xp: 200,
    topic: "Complexity",
    subtopic: "Big-O",
    difficulty: "Hard"
  },
  {
    id: 7,
    question: "In a row-major 2D matrix of dimensions R x C, what is the memory offset calculation of element matrix[i][j]?",
    options: ["i * R + j", "i * C + j", "j * C + i", "(i + j) * C"],
    answer: "i * C + j",
    explanation: "In row-major order, rows are stored consecutively. To access matrix[i][j], we bypass i full rows (each of size C) and then offset by j columns.",
    xp: 180,
    topic: "Data Structures",
    subtopic: "Matrix",
    difficulty: "Hard"
  },
  {
    id: 8,
    question: "In a binary Max Heap represented as an array, what index formula contains the parent of the node at index i?",
    options: ["2i + 1", "2i + 2", "floor((i - 1) / 2)", "i - 2"],
    answer: "floor((i - 1) / 2)",
    explanation: "For a zero-indexed binary heap array, children of node i are at 2i+1 and 2i+2. Inversely, the parent index of node i is always floor((i-1)/2).",
    xp: 250,
    topic: "Trees",
    subtopic: "Heapify",
    difficulty: "Challenging"
  },
  {
    id: 9,
    question: "What graph algorithm uses a min-priority queue and finds the shortest path from a single source to all other vertices in a weighted graph with no negative weights?",
    options: ["Kruskal's", "Dijkstra's", "A* Search", "Prim's"],
    answer: "Dijkstra's",
    explanation: "Dijkstra's algorithm selects the vertex with the minimum distance, updates relaxation values for neighbors, and relies on positive weights to maintain correctness.",
    xp: 250,
    topic: "Graphs",
    subtopic: "Shortest-Path",
    difficulty: "Challenging"
  }
];

const achievements = [
  { name: "Big-O Master", desc: "Correctly guess 3 complexity questions in a row.", unlocked: true, icon: Brain },
  { name: "Bubble Buster", desc: "Predict swaps for a bubble sort run.", unlocked: true, icon: Flame },
  { name: "Tree Explorer", desc: "Complete all Tree traversal animations.", unlocked: false, icon: Compass },
  { name: "Code Sentinel", desc: "Achieve a perfect 100% accuracy score.", unlocked: false, icon: ShieldCheck }
];

const leaderboard = [
  { rank: 1, name: "ByteCommander", xp: 4200, badge: "Master" },
  { rank: 2, name: "RecursionKing", xp: 3850, badge: "Expert" },
  { rank: 3, name: "StackOverflowed", xp: 3400, badge: "Expert" },
  { rank: 4, name: "PivotScanner", xp: 2950, badge: "Senior" },
  { rank: 5, name: "LinkListPro", xp: 2500, badge: "Junior" }
];

export default function ChallengesPage() {
  // Filters State
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");

  // Game Play State
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);

  // Filter Questions dynamically
  const filteredQuestions = useMemo(() => {
    return quizQuestions.filter((q) => {
      const matchTopic = selectedTopic === "All" || q.topic === selectedTopic;
      const matchDiff = selectedDifficulty === "All" || q.difficulty === selectedDifficulty;
      return matchTopic && matchDiff;
    });
  }, [selectedTopic, selectedDifficulty]);

  // Adjust active question
  const question = useMemo(() => {
    if (filteredQuestions.length === 0) return null;
    const safeIdx = currentIdx % filteredQuestions.length;
    return filteredQuestions[safeIdx];
  }, [filteredQuestions, currentIdx]);

  const handleSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (selectedOption === null || !question) return;
    setIsAnswered(true);
    if (selectedOption === question.answer) {
      setScore((prev) => prev + 1);
      setXp((prev) => prev + question.xp);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setCurrentIdx((prev) => prev + 1);
  };

  // Get unique list of topics and difficulties for the filters
  const topics = ["All", ...Array.from(new Set(quizQuestions.map((q) => q.topic)))];
  const difficulties = ["All", "Easy", "Medium", "Hard", "Challenging"];

  return (
    <PageShell
      eyebrow="Gamified DSA"
      title="Interactive Challenges"
      description="Test your understanding, filter questions by difficulty and topic, unlock achievement badges, and climb the leaderboard."
    >
      <AnimatedBackground />

      <div className="grid gap-6 md:grid-cols-[250px_1fr] xl:grid-cols-[250px_1.1fr_0.9fr]">
        {/* Left Side: Filter Sidepanel */}
        <Card className="glass h-fit sticky top-24">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm flex items-center gap-2 uppercase tracking-wider font-bold">
              <Filter className="h-4 w-4 text-cyan-300" />
              Challenge Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Topic Filter */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Topic</span>
              <div className="flex flex-col gap-1.5">
                {topics.map((t) => {
                  const active = selectedTopic === t;
                  const count = quizQuestions.filter((q) => t === "All" || q.topic === t).length;
                  return (
                    <button
                      key={t}
                      onClick={() => {
                        setSelectedTopic(t);
                        setCurrentIdx(0);
                        setSelectedOption(null);
                        setIsAnswered(false);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-all border ${
                        active
                          ? "bg-cyan-400/10 border-cyan-400 text-cyan-200 shadow-glow"
                          : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{t}</span>
                      <span className="text-[10px] opacity-70 font-mono">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Difficulty</span>
              <div className="flex flex-col gap-1.5">
                {difficulties.map((d) => {
                  const active = selectedDifficulty === d;
                  const count = quizQuestions.filter((q) => d === "All" || q.difficulty === d).length;
                  return (
                    <button
                      key={d}
                      onClick={() => {
                        setSelectedDifficulty(d);
                        setCurrentIdx(0);
                        setSelectedOption(null);
                        setIsAnswered(false);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-all border ${
                        active
                          ? "bg-purple-500/15 border-purple-400 text-purple-200 shadow-glow"
                          : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{d}</span>
                      <span className="text-[10px] opacity-70 font-mono">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Center/Right: Questions and Leaderboard */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!question ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass rounded-3xl p-12 text-center"
              >
                <Award className="mx-auto h-16 w-16 text-slate-600 mb-4" />
                <h3 className="text-xl font-bold text-white">No challenges found</h3>
                <p className="text-slate-400 mt-2 text-sm max-w-sm mx-auto">
                  There are no questions matching the selected topic and difficulty level. Try adjusting the filters.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="glass relative overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="space-y-1">
                    <CardTitle className="text-white">Active Question: {question.topic}</CardTitle>
                    <CardDescription className="text-slate-400 font-mono text-xs flex gap-2">
                      <span>Subtopic: {question.subtopic}</span>
                      <span>·</span>
                      <span className={`font-semibold ${
                        question.difficulty === "Easy" ? "text-emerald-400" :
                        question.difficulty === "Medium" ? "text-amber-400" :
                        question.difficulty === "Hard" ? "text-orange-400" : "text-rose-400"
                      }`}>{question.difficulty}</span>
                    </CardDescription>
                  </div>
                  <Badge className="bg-cyan-500/10 text-cyan-300 font-mono border-cyan-400/20 text-xs px-2.5 py-1">
                    +{question.xp} XP
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-6 p-6">
                  <p className="text-base font-semibold text-white leading-relaxed">{question.question}</p>

                  <div className="grid gap-3">
                    {question.options.map((option) => {
                      const isSelected = selectedOption === option;
                      const isCorrect = option === question.answer;
                      let optionStyle = "border-white/10 bg-slate-950/40 text-slate-300 hover:border-cyan-300/40 hover:text-white";

                      if (isAnswered) {
                        if (isCorrect) {
                          optionStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-100";
                        } else if (isSelected) {
                          optionStyle = "border-rose-500 bg-rose-500/10 text-rose-100";
                        } else {
                          optionStyle = "border-white/5 bg-slate-950/20 text-slate-500 opacity-60";
                        }
                      } else if (isSelected) {
                        optionStyle = "border-cyan-400 bg-cyan-400/15 text-cyan-200 shadow-glow";
                      }

                      return (
                        <button
                          key={option}
                          onClick={() => handleSelect(option)}
                          disabled={isAnswered}
                          className={`w-full rounded-2xl border p-4 text-left font-mono text-sm transition-all flex items-center justify-between ${optionStyle}`}
                        >
                          <span>{option}</span>
                          {isAnswered && isCorrect && <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 ml-2" />}
                          {isAnswered && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-rose-400 shrink-0 ml-2" />}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300 leading-relaxed"
                    >
                      <p className="font-semibold text-white mb-1">
                        {selectedOption === question.answer ? "🎉 Correct! Well reasoned." : "❌ Incorrect"}
                      </p>
                      {question.explanation}
                    </motion.div>
                  )}

                  <div className="flex gap-3 justify-end pt-3">
                    {!isAnswered ? (
                      <Button onClick={handleSubmit} disabled={selectedOption === null} className="shadow-glow">
                        Verify Answer
                      </Button>
                    ) : (
                      <Button onClick={handleNext} variant="secondary">
                        Next Challenge
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="glass">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider">Correct Answers</p>
                  <p className="text-lg font-bold text-white font-mono mt-0.5">{score}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-purple-300/10 text-purple-200">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider">Total XP Gained</p>
                  <p className="text-lg font-bold text-white font-mono mt-0.5">+{xp} XP</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right: Leaderboard & Achievements */}
        <div className="space-y-6">
          {/* Achievements */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Award className="h-5 w-5 text-cyan-300" />
                Achievement Badges
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {achievements.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className={`flex items-center gap-4 rounded-2xl border p-4 transition-all ${
                      item.unlocked
                        ? "bg-cyan-400/5 border-cyan-400/20 text-white"
                        : "bg-slate-900/45 border-white/5 text-slate-500 opacity-60"
                    }`}
                  >
                    <div
                      className={`grid h-10 w-10 place-items-center rounded-xl ${
                        item.unlocked
                          ? "bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950 shadow-glow"
                          : "bg-slate-800 text-slate-600"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{item.name}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                    <div className="ml-auto">
                      <Badge className={item.unlocked ? "bg-cyan-400 text-slate-950 border-cyan-400/20" : "bg-slate-800 text-slate-500 border-white/5"}>
                        {item.unlocked ? "Unlocked" : "Locked"}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="h-5 w-5 text-purple-300" />
                Global Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm text-slate-300 border-collapse">
                  <thead>
                    <tr className="bg-slate-950/70 border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                      <th className="px-4 py-3 text-center">Rank</th>
                      <th className="px-4 py-3">Player</th>
                      <th className="px-4 py-3">Badge</th>
                      <th className="px-4 py-3 text-right">XP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((player) => (
                      <tr key={player.rank} className="border-b border-white/5 bg-slate-950/20 hover:bg-slate-900/30">
                        <td className="px-4 py-3 text-center font-mono font-bold text-cyan-200">
                          #{player.rank}
                        </td>
                        <td className="px-4 py-3 font-semibold text-white">
                          {player.name}
                        </td>
                        <td className="px-4 py-3">
                          <Badge className="border-purple-300/20 bg-purple-300/10 text-purple-200 text-[10px]">
                            {player.badge}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-white">
                          {player.xp}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
