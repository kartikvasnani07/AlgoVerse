import Link from "next/link";
import { Binary, Home } from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-slate-950 px-6 pt-24">
      <AnimatedBackground />
      <section className="glass max-w-2xl rounded-[2rem] p-10 text-center">
        <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-3xl bg-cyan-400/10 text-cyan-200 shadow-glow">
          <Binary className="h-10 w-10" />
        </div>
        <p className="font-mono text-sm uppercase tracking-[0.4em] text-cyan-200">404 branch miss</p>
        <h1 className="mt-4 text-5xl font-black text-gradient">This path never terminates.</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          The algorithm walked into an impossible state. Let&apos;s rewind to a valid node.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Return home
          </Link>
        </Button>
      </section>
    </main>
  );
}
