import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-sm uppercase tracking-[0.36em] text-cyan-200">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-gradient md:text-6xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">{description}</p>
        </div>
        {children}
      </section>
    </main>
  );
}
