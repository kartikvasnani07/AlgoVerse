import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(34, 211, 238, 0.28)",
        "glow-purple": "0 0 60px rgba(168, 85, 247, 0.28)"
      },
      backgroundImage: {
        "mesh-gradient":
          "radial-gradient(circle at 15% 20%, rgba(34, 211, 238, 0.26), transparent 28%), radial-gradient(circle at 80% 10%, rgba(168, 85, 247, 0.24), transparent 30%), radial-gradient(circle at 50% 85%, rgba(59, 130, 246, 0.22), transparent 32%)"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.85" }
        }
      },
      animation: {
        shimmer: "shimmer 2.4s ease-in-out infinite",
        "pulse-line": "pulseLine 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
