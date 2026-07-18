# 🌌 AlgoVerse — High-Performance DSA Interactive Sandbox

AlgoVerse is a premium, immersive sandbox environment designed to visualize and test Data Structures and Algorithms (DSA) in real-time. Built using Next.js and the native Web Audio API, it pairs visually striking layouts with responsive simulation controls and sound-pitch synthesizers.

---

## 🚀 Key Features

### 1. Interactive Algorithm Sandboxes
*   **Sorting Lab:** Visualize sorting routines (Quick Sort, Merge Sort, Bubble Sort, Heap Sort, Insertion Sort, Selection Sort) with selective animation styles (Smooth, Neon swaps, Glow, oscilloscope Dark grids).
*   **Searching Lab:** Watch Binary Search and Linear Search index pointers boundaries dynamically scale.
*   **Graph Traversals:** Trace BFS, DFS, Dijkstra's algorithm, and Prim's MST dynamically starting from any node (A-F).
*   **Self-Balancing Trees:** Build Binary Search Trees (BST) and AVL trees with dynamic nodes locked inside standard SVG boundaries to prevent floating.
*   **Dynamic Programming (DP) & Greedy Solver:** Customize dimensions, knapsack sizes, sieve grids, KMP texts, or Fibonacci stack levels.

### 🔊 2. Low-Pitch Web Audio Synthesizer
*   Features a built-in, zero-dependency audio synthesizer that generates low-pitch, soothing tones during array swaps and comparisons.
*   Includes a **Navbar Sound Settings Popover** to adjust master Volume (0% - 100%), Pitch scale multiplier (0.3x - 2.5x), or mute options on-the-fly.

### 🎨 3. Eye-Soothing Light & Dark Themes
*   **Dark Mode:** Sleek obsidian-blue layout.
*   **Light Mode:** Warm warm-slate contrast system mapping Tailwind classes to clear borders and charcoal/slate texts.

### 📱 4. One-Click Launcher & Mobile Broadcaster
*   Equipped with a double-clickable Windows launcher `run-algoverse.bat`.
*   Automatically validates build caches: does a single build on first click, then boots instantly under 2 seconds.
*   **Mobile Broadcasting:** Detects your local network IP and displays it on startup, allowing you to run visualizers on mobile phones.

---

## 🛠️ Technology Stack
*   **Core:** React / Next.js (App Router), TypeScript
*   **Styling:** Tailwind CSS + Vanilla CSS Overrides
*   **Animations:** Framer Motion
*   **Graph Layouts:** React Flow (`@xyflow/react`)
*   **Synthesizer:** HTML5 Web Audio API
*   **Slide Utilities:** PptxGenJS (PowerPoint Generator)

---

## 🗂️ Project Structure

```
AlgoVisualizer/
├── app/                  # Next.js Page routes (algorithms, compare, structures, etc.)
├── components/           # UI elements (Navbar, Slider, Hero, Layout Panels)
├── features/             # Playground labs (sorting, graphs, DP, tree builders)
│   ├── sorting/          # Stage nodes and animation styles
│   ├── graphs/           # React Flow nodes mapping and MST solvers
│   ├── dp/               # Backtracking, Sieve limits, and KMP strings
│   └── trees/            # Coordinate-bound tree layouts
├── lib/                  # Native Audio Engine (volume & pitch multiplier scales)
├── scripts/              # PowerPoint PPT presentation deck generator
├── run-algoverse.bat     # Windows Double-Click Server Launcher helper
└── start.js              # Launcher build-cache and network IP broadcaster script
```

---

## 🏁 Quick Start

### 1. Unified Launch (Windows Recommended)
1.  Double-click [run-algoverse.bat](file:///c:/Users/krish/OneDrive/Documents/AlgoVisualizer/run-algoverse.bat) at the root of the project.
2.  The script will verify if a production build exists. If not, it builds the project once.
3.  The server launches, opens your default browser at `http://localhost:3000`, and prints the local network URL (e.g., `http://192.168.1.50:3000`) to let you scan and play on mobile devices.

### 2. Manual CLI Launch
If running on macOS or Linux, execute:
```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Or build and launch in production
npm run build
npm run start
```

---

## 📊 PowerPoint Generation
To generate a comprehensive 10-slide PowerPoint PPT presentation about AlgoVerse:
```bash
node scripts/make-ppt.js
```
This saves a slides file `algoverse-presentation.pptx` in your workspace folder.
