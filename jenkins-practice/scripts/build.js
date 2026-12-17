// "Build" step: copies src into dist, so the pipeline has something to archive.
const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('src', 'dist', { recursive: true });
fs.writeFileSync('dist/BUILD_INFO.txt', `Built at ${new Date().toISOString()}\nBuild number: ${process.env.BUILD_NUMBER || 'local'}\n`);
console.log('Build finished: dist/ created');
