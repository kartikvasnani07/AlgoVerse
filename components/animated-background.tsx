"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export function AnimatedBackground() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const orbX = useTransform(smoothX, (value) => value * 0.02);
  const orbY = useTransform(smoothY, (value) => value * 0.02);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      pointerX.set(event.clientX - window.innerWidth / 2);
      pointerY.set(event.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [pointerX, pointerY]);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-mesh-gradient opacity-80" />
      <div className="grid-mask absolute inset-0 bg-[linear-gradient(rgba(148,163,184,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.08)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <motion.div
        style={{ x: orbX, y: orbY }}
        className="absolute left-[8%] top-[18%] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.16, 1], opacity: [0.32, 0.55, 0.32] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[7%] top-[12%] h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -28, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[8%] left-[35%] h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
      />
      {Array.from({ length: 24 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-cyan-200/60"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`
          }}
          animate={{ y: [0, -36, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{
            duration: 6 + (index % 6),
            delay: index * 0.18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
