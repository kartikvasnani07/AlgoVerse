"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Moon, Sun, Search, Sparkles, Menu, X, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { audioEngine } from "@/lib/audio";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/algorithms", label: "Algorithms" },
  { href: "/data-structures", label: "Data Structures" },
  { href: "/challenges", label: "Challenges" },
  { href: "/compare", label: "Compare" },
  { href: "/#about", label: "About" }
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [audioSettingsOpen, setAudioSettingsOpen] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [pitch, setPitch] = useState(1.0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("algoverse-theme") || "dark";
      setTheme(savedTheme);
      const root = window.document.documentElement;
      if (savedTheme === "light") {
        root.classList.add("light");
      } else {
        root.classList.remove("light");
      }
      setMuted(audioEngine.muted);
      setVolume(audioEngine.volume);
      setPitch(audioEngine.pitchMultiplier);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem("algoverse-theme", nextTheme);
      const root = window.document.documentElement;
      if (nextTheme === "light") {
        root.classList.add("light");
      } else {
        root.classList.remove("light");
      }
    }
  };

  const handleVolumeChange = (val: number) => {
    audioEngine.volume = val;
    setVolume(val);
    if (val > 0 && muted) {
      audioEngine.muted = false;
      setMuted(false);
    }
  };

  const handlePitchChange = (val: number) => {
    audioEngine.pitchMultiplier = val;
    setPitch(val);
  };

  const handleMuteToggle = () => {
    const nextMute = !muted;
    audioEngine.muted = nextMute;
    setMuted(nextMute);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-2xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300 text-slate-950 shadow-glow">
            <Sparkles className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-lg font-black tracking-tight text-white">AlgoVerse</span>
            <span className="-mt-1 hidden text-xs text-cyan-100/80 sm:block">See Every Algorithm Think.</span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white",
                pathname === item.href && "bg-white/10 text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-400 transition hover:border-cyan-300/40 hover:text-white md:flex"
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))}
          >
            <Search className="h-4 w-4" />
            Search
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">Ctrl K</kbd>
          </button>

          {/* Audio Settings Popover */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAudioSettingsOpen(!audioSettingsOpen)}
              aria-label="Sound settings"
              className={cn(audioSettingsOpen && "bg-white/10")}
            >
              {muted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-rose-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-cyan-300" />
              )}
            </Button>

            {audioSettingsOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setAudioSettingsOpen(false)} />
                <div className="glass absolute right-0 top-12 z-50 w-64 rounded-3xl p-4 shadow-xl border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Audio Settings</span>
                    <button
                      onClick={handleMuteToggle}
                      className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase transition ${
                        muted ? "bg-rose-500/20 text-rose-400" : "bg-cyan-500/20 text-cyan-300"
                      }`}
                    >
                      {muted ? "Muted" : "Active"}
                    </button>
                  </div>

                  {/* Volume Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-300">
                      <span>Volume</span>
                      <span>{Math.round(volume * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={volume}
                      onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Pitch Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-300">
                      <span>Pitch Scale</span>
                      <span>{pitch.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.3"
                      max="2.5"
                      step="0.1"
                      value={pitch}
                      onChange={(e) => handlePitchChange(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
            {theme === "light" ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-slate-300" />}
          </Button>
          <Button variant="secondary" size="sm" asChild className="hidden sm:inline-flex">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden ml-1 text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 border-b border-white/10 bg-slate-950/95 backdrop-blur-2xl px-6 py-6 space-y-3 z-50">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "block rounded-xl px-4 py-2.5 text-base font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white",
                pathname === item.href && "bg-white/10 text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
