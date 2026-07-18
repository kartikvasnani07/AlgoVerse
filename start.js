const { spawn, exec } = require('child_process');
const os = require('os');

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
}

const localIp = getLocalIp();
const port = 3000;
const localUrl = `http://localhost:${port}`;
const networkUrl = `http://${localIp}:${port}`;

console.log(`\x1b[36m==================================================`);
console.log(`🚀 Starting AlgoVerse in Turbo Speed Mode...`);
console.log(`💻 Local Laptop: ${localUrl}`);
console.log(`📱 Mobile/Phone: ${networkUrl}`);
console.log(`==================================================\x1b[0m\n`);

// Start Server using Turbopack for ultra-fast on-demand compilation
const cmdArgs = ['next', 'dev', '--turbo', '--hostname', '0.0.0.0', '--port', `${port}`];

console.log(`🛰️ Launching Turbopack compiler...`);
const serverProcess = spawn('npx', cmdArgs, {
  shell: true,
  stdio: 'inherit'
});

// Launch Browser after a quick startup delay
setTimeout(() => {
  console.log(`\n\x1b[32m✔ Server launched!\x1b[0m`);
  console.log(`🌐 Opening default browser at ${localUrl}...`);
  
  // Cross-platform browser launcher
  const openCmd = process.platform === 'win32' 
    ? `start "" "${localUrl}"` 
    : process.platform === 'darwin' 
      ? `open "${localUrl}"` 
      : `xdg-open "${localUrl}"`;
  
  exec(openCmd);
  
  console.log(`\n📱 To view on your phone:`);
  console.log(`1. Connect your phone to the SAME Wi-Fi network as this laptop.`);
  console.log(`2. Open your phone browser and visit: \x1b[33m\x1b[1m${networkUrl}\x1b[0m`);
  console.log(`\n\x1b[90m(Press Ctrl+C in this terminal to shut down the server)\x1b[0m\n`);
}, 2200);
