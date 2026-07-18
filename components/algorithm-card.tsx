"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { AlgorithmMeta } from "@/types/algorithm";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function AlgorithmCard({ algorithm }: { algorithm: AlgorithmMeta }) {
  const Icon = algorithm.icon;
  const href = `/visualizer/${algorithm.slug}`;

  return (
    <motion.div whileHover={{ y: -8, rotateX: 2, rotateY: -2 }} transition={{ type: "spring", stiffness: 250 }}>
      <Link href={href} aria-label={`Open ${algorithm.name}`}>
        <Card className="glass group relative h-full overflow-hidden">
          <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${algorithm.accent}`} />
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl transition group-hover:bg-cyan-300/20" />
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${algorithm.accent} text-slate-950 shadow-glow`}>
                <Icon className="h-6 w-6" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan-200" />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge>{algorithm.difficulty}</Badge>
              <Badge className="border-purple-300/20 bg-purple-300/10 text-purple-100">
                {algorithm.category}
              </Badge>
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">{algorithm.name}</h3>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-300">{algorithm.description}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-white/[0.04] p-3">
                <p className="text-slate-500">Average</p>
                <p className="mt-1 font-mono text-cyan-100">{algorithm.time.average}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-3">
                <p className="text-slate-500">Space</p>
                <p className="mt-1 font-mono text-cyan-100">{algorithm.space}</p>
              </div>
            </div>
            <AnimatedPreview />
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

function AnimatedPreview() {
  return (
    <div className="mt-5 flex h-16 items-end gap-1 rounded-2xl border border-white/10 bg-slate-950/55 p-3">
      {[24, 42, 18, 52, 30, 60, 36, 48, 20].map((height, index) => (
        <motion.span
          key={`${height}-${index}`}
          className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-500 to-cyan-200"
          animate={{ height: [height, height + 12, height] }}
          transition={{ duration: 1.8, delay: index * 0.08, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
