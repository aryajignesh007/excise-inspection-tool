const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const distDir = 'C:\\Users\\hp\\.openclaw\\workspace\\excise-tool\\dist';
const appDir = path.join(distDir, 'Excise Inspection Manager-win32-x64');
const rendererTarget = path.join(appDir, 'resources', 'app', 'renderer', 'index.html');

// Step 1: Patch renderer in existing build
try {
  const src = 'C:\\Users\\hp\\.openclaw\\workspace\\excise-tool\\renderer\\index.html';
  if (fs.existsSync(rendererTarget)) {
    fs.copyFileSync(src, rendererTarget);
    fs.writeFileSync('C:\\Users\\hp\\.openclaw\\workspace\\step1.txt', '1.OK');
  } else {
    // Full rebuild needed
    execSync('cd C:\\Users\\hp\\.openclaw\\workspace\\excise-tool && npx @electron/packager . "Excise Inspection Manager" --platform=win32 --arch=x64 --out=dist --overwrite --no-prune --asar=false', { timeout: 240000, shell: 'powershell.exe' });
    fs.writeFileSync('C:\\Users\\hp\\.openclaw\\workspace\\step1.txt', '1.REBUILT');
  }
} catch(e) {
  fs.writeFileSync('C:\\Users\\hp\\.openclaw\\workspace\\step1.txt', '1.FAIL:' + e.message);
}
