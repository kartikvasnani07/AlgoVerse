import type * as React from "react";
import { cn } from "@/lib/utils";

export function Slider({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="range"
      className={cn(
        "h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-cyan-300 outline-none",
        className
      )}
      {...props}
    />
  );
}
