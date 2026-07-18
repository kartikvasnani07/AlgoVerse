const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log(`📦 Setting up pptxgenjs library...`);
try {
  // Install pptxgenjs locally if not present
  require.resolve('pptxgenjs');
} catch (e) {
  console.log(`Installing pptxgenjs package...`);
  execSync('npm install pptxgenjs', { stdio: 'inherit' });
}

const PptxGenJS = require('pptxgenjs');
const pptx = new PptxGenJS();

pptx.layout = 'LAYOUT_16x9';

// Define Theme Constants
const BG_DARK = '0B1329';
const CYAN = '00F0FF';
const WHITE = 'FFFFFF';
const SLATE_LIGHT = '94A3B8';
const CARD_BG = '1E293B';

const addSlideTemplate = (titleText) => {
  const slide = pptx.addSlide();
  slide.background = { fill: BG_DARK };
  
  // Header bar
  slide.addText(titleText, {
    x: 0.5,
    y: 0.4,
    w: 12.33,
    h: 0.8,
    fontSize: 28,
    color: CYAN,
    bold: true,
    fontFace: 'Arial'
  });
  
  // Bottom branding line
  slide.addText('AlgoVerse — See Every Algorithm Think.', {
    x: 0.5,
    y: 7.0,
    w: 12.33,
    h: 0.3,
    fontSize: 10,
    color: SLATE_LIGHT,
    fontFace: 'Arial'
  });
  
  return slide;
};

// ----------------------------------------------------
// SLIDE 1: Title Slide (Dark Cover)
// ----------------------------------------------------
const slide1 = pptx.addSlide();
slide1.background = { fill: BG_DARK };

slide1.addText('AlgoVerse', {
  x: 1.0,
  y: 2.2,
  w: 11.33,
  h: 1.0,
  fontSize: 54,
  color: CYAN,
  bold: true,
  fontFace: 'Arial'
});

slide1.addText('See Every Algorithm Think.', {
  x: 1.05,
  y: 3.2,
  w: 11.33,
  h: 0.6,
  fontSize: 24,
  color: WHITE,
  fontFace: 'Arial',
  italic: true
});

slide1.addText('A Premium, Interactive Algorithm Visualization Platform for Modern Computer Science', {
  x: 1.05,
  y: 4.2,
  w: 11.33,
  h: 0.5,
  fontSize: 14,
  color: SLATE_LIGHT,
  fontFace: 'Arial'
});

// ----------------------------------------------------
// SLIDE 2: Why AlgoVerse? (The Problem & Solution)
// ----------------------------------------------------
const slide2 = addSlideTemplate('Why AlgoVerse?');

slide2.addText('The Problem in Algorithm Education', {
  x: 0.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true, fontFace: 'Arial'
});
slide2.addText('• Static diagrams fail to capture spatial movements.\n• Dry terminal outputs make recursion call trees hard to trace.\n• Memory structures like AVL rotations are difficult to explain visually.', {
  x: 0.8, y: 2.2, w: 5.5, h: 4.0, fontSize: 14, color: WHITE, fontFace: 'Arial', lineSpacing: 24
});

slide2.addText('The AlgoVerse Solution', {
  x: 6.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true, fontFace: 'Arial'
});
slide2.addText('• Interactive playgrounds where users watch algorithms think.\n• Real-time, step-by-step frame controls.\n• Physical layout animations showing state updates and comparisons.', {
  x: 6.8, y: 2.2, w: 5.5, h: 4.0, fontSize: 14, color: WHITE, fontFace: 'Arial', lineSpacing: 24
});

// ----------------------------------------------------
// SLIDE 3: System Architecture & Stack
// ----------------------------------------------------
const slide3 = addSlideTemplate('Technical Architecture & Stack');

slide3.addText('Frontend Core', { x: 0.8, y: 1.6, w: 3.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide3.addText('Next.js (React 19)\nProvides modular page templates and component states.', { x: 0.8, y: 2.2, w: 3.5, h: 1.5, fontSize: 13, color: WHITE });

slide3.addText('Rendering Engines', { x: 4.8, y: 1.6, w: 3.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide3.addText('SVG Canvas & React Flow\nNatively draws tree coordinate loops and straight-line graph connections.', { x: 4.8, y: 2.2, w: 3.5, h: 1.5, fontSize: 13, color: WHITE });

slide3.addText('Compiler & Speed', { x: 8.8, y: 1.6, w: 3.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide3.addText('Next.js Turbopack\nBypasses Babel build lag. Compiles all visualizer pages instantly (under 100ms).', { x: 8.8, y: 2.2, w: 3.5, h: 1.5, fontSize: 13, color: WHITE });

// ----------------------------------------------------
// SLIDE 4: Interactive Sorting & Searching Labs
// ----------------------------------------------------
const slide4 = addSlideTemplate('Core Playgrounds: Sorting & Searching');

slide4.addText('Sorting Playground Features', { x: 0.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true });
slide4.addText('• 11 sorting algorithms (Quick, Merge, Heap Sort, etc.).\n• Full frame scrubbing timeline with custom array inputs.\n• Physical slide-swapping animation using Framer Motion layout keys (instead of instant color updates).', { x: 0.8, y: 2.2, w: 5.5, h: 3.8, fontSize: 14, color: WHITE, lineSpacing: 22 });

slide4.addText('Searching Playground Features', { x: 6.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true });
slide4.addText('• Linear and Binary Search visualizers.\n• Active boundary pointers highlighting searching ranges.\n• Live display of target values and scan indices.', { x: 6.8, y: 2.2, w: 5.5, h: 3.8, fontSize: 14, color: WHITE, lineSpacing: 22 });

// ----------------------------------------------------
// SLIDE 5: Tree & Graph Pathfinding Labs
// ----------------------------------------------------
const slide5 = addSlideTemplate('Advanced Visuals: Trees & Graphs');

slide5.addText('SVG Bounded Tree nodes', { x: 0.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true });
slide5.addText('• BST & AVL tree growth playgrounds with self-balancing triggers.\n• Circles and path lines drawn in the same SVG coordinate system, keeping nodes locked to branches.', { x: 0.8, y: 2.2, w: 5.5, h: 3.8, fontSize: 14, color: WHITE, lineSpacing: 22 });

slide5.addText('Untangled Network Graphs', { x: 6.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true });
slide5.addText('• BFS, DFS, Dijkstra, and Prim\'s algorithm visualizations.\n• Uses straight-line connections to eliminate tangled overlapping curves.\n• Live path lists display current traversal traces.', { x: 6.8, y: 2.2, w: 5.5, h: 3.8, fontSize: 14, color: WHITE, lineSpacing: 22 });

// ----------------------------------------------------
// SLIDE 6: Dynamic Programming & Math
// ----------------------------------------------------
const slide6 = addSlideTemplate('Dynamic Programming & Math Playground');

slide6.addText('• 0/1 Knapsack Solver:', { x: 0.8, y: 1.6, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide6.addText('Builds the DP matrix cell-by-cell in real-time, showing cost formula comparisons.', { x: 1.0, y: 2.1, w: 11.0, h: 0.6, fontSize: 14, color: WHITE });

slide6.addText('• N-Queens Backtracking:', { x: 0.8, y: 2.8, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide6.addText('Chessboard layout demonstrating state placements, safety checks, and step-by-step retreats.', { x: 1.0, y: 3.3, w: 11.0, h: 0.6, fontSize: 14, color: WHITE });

slide6.addText('• KMP String Matcher & Sieve of Eratosthenes:', { x: 0.8, y: 4.0, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide6.addText('KMP tracks prefix indices. Sieve matrix crosses out composites dynamically to reveal primes.', { x: 1.0, y: 4.5, w: 11.0, h: 0.6, fontSize: 14, color: WHITE });

// ----------------------------------------------------
// SLIDE 7: Underlying Data Structure Visualizer
// ----------------------------------------------------
const slide7 = addSlideTemplate('Visualizing Algorithm Memory States');

slide7.addText('What is it?', { x: 0.8, y: 1.6, w: 11.5, h: 0.4, fontSize: 18, color: CYAN, bold: true });
slide7.addText('A dedicated frontier visualizer bar placed above the primary visualization canvas showing the actual data structure state:', { x: 0.8, y: 2.1, w: 11.5, h: 0.6, fontSize: 14, color: WHITE });

slide7.addText('• BFS / DFS frontier:', { x: 0.8, y: 2.9, w: 5.5, h: 0.4, fontSize: 15, color: CYAN, bold: true });
slide7.addText('Displays the FIFO Queue or LIFO Stack elements updating.', { x: 1.0, y: 3.3, w: 5.3, h: 0.6, fontSize: 13, color: WHITE });

slide7.addText('• Dijkstra / Prim frontier:', { x: 0.8, y: 4.1, w: 5.5, h: 0.4, fontSize: 15, color: CYAN, bold: true });
slide7.addText('Displays the Min-Priority Queue elements and current weights.', { x: 1.0, y: 4.5, w: 5.3, h: 0.6, fontSize: 13, color: WHITE });

slide7.addText('• Recursion Stack:', { x: 6.8, y: 2.9, w: 5.5, h: 0.4, fontSize: 15, color: CYAN, bold: true });
slide7.addText('Displays active call stack frames and return values.', { x: 7.0, y: 3.3, w: 5.3, h: 0.6, fontSize: 13, color: WHITE });

// ----------------------------------------------------
// SLIDE 8: Benchmark Mode (Head-to-Head Compare)
// ----------------------------------------------------
const slide8 = addSlideTemplate('Benchmark Mode (Head-to-Head Compare)');

slide8.addText('• Side-by-Side Playground:', { x: 0.8, y: 1.6, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide8.addText('Users can select and execute two different sorting algorithms simultaneously on the same randomized dataset, with physical slide-swap preview animations.', { x: 1.0, y: 2.1, w: 11.0, h: 0.8, fontSize: 14, color: WHITE, lineSpacing: 20 });

slide8.addText('• Complexity Comparison curves:', { x: 0.8, y: 3.1, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide8.addText('Renders Big O theoretical growth lines (Time & Space complexity graphs) side-by-side horizontally below the playgrounds.', { x: 1.0, y: 3.6, w: 11.0, h: 0.8, fontSize: 14, color: WHITE, lineSpacing: 20 });

// ----------------------------------------------------
// SLIDE 9: Gamification & Challenges Center
// ----------------------------------------------------
const slide9 = addSlideTemplate('Gamification & Challenges Center');

slide9.addText('LeetCode-Style Sidepanel', { x: 0.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true });
slide9.addText('• A clean sidebar replaces old dropdowns, letting users filter tasks by Topic and Difficulty.\n• Live count badges indicate total matching question counts.', { x: 0.8, y: 2.2, w: 5.5, h: 3.8, fontSize: 14, color: WHITE, lineSpacing: 22 });

slide9.addText('XP Rewards & Leaderboard', { x: 6.8, y: 1.6, w: 5.5, h: 0.4, fontSize: 18, color: CYAN, bold: true });
slide9.addText('• Interactive DSA quizzes reward users with experience points (XP).\n• Unlocks achievement badges (e.g. "Sorting Sensei", "BST Boss") and tracks ranks on the Global Leaderboard.', { x: 6.8, y: 2.2, w: 5.5, h: 3.8, fontSize: 14, color: WHITE, lineSpacing: 22 });

// ----------------------------------------------------
// SLIDE 10: Multi-Device Launcher & Mobile
// ----------------------------------------------------
const slide10 = addSlideTemplate('Multi-Device Launcher & Mobile Sync');

slide10.addText('• Double-Click batch launcher:', { x: 0.8, y: 1.6, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide10.addText('Double-clicking run-algoverse.bat runs our start.js utility which starts the server instantly.', { x: 1.0, y: 2.1, w: 11.0, h: 0.6, fontSize: 14, color: WHITE });

slide10.addText('• Local network Wi-Fi binding:', { x: 0.8, y: 2.8, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide10.addText('Dev server listens on 0.0.0.0, allowing phones connected to the same Wi-Fi network to open the website directly.', { x: 1.0, y: 3.3, w: 11.0, h: 0.6, fontSize: 14, color: WHITE });

slide10.addText('• Mobile Responsive designs:', { x: 0.8, y: 4.0, w: 11.5, h: 0.4, fontSize: 16, color: CYAN, bold: true });
slide10.addText('Includes a mobile navigation hamburger menu and touch-scrollable tabs bar on the Data Structures page.', { x: 1.0, y: 4.5, w: 11.0, h: 0.6, fontSize: 14, color: WHITE });

// ----------------------------------------------------
// Write File
// ----------------------------------------------------
const outputPath = path.join(__dirname, '..', 'AlgoVerse_Presentation.pptx');
pptx.writeFile({ fileName: outputPath })
  .then((fileName) => {
    console.log(`\n\x1b[32m✔ PowerPoint presentation generated successfully: ${outputPath}\x1b[0m\n`);
  })
  .catch((err) => {
    console.error(`\x1b[31m❌ Failed to write PPTX: ${err.message}\x1b[0m`);
  });
