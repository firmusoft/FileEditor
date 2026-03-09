const fs = require('fs');
const path = require('path');

const inputPath = process.argv[2];

if (!inputPath) {
  console.error('Usage: node process-file.js <file-path>');
  process.exit(1);
}

if (!fs.existsSync(inputPath)) {
  console.error(`File not found: ${inputPath}`);
  process.exit(1);
}

const lines = fs.readFileSync(inputPath, 'utf8').split('\n');

const processed = lines.map(line => {
  const commentIndex = line.indexOf('#');
  return commentIndex === -1 ? line : line.slice(0, commentIndex);
});

const ext = path.extname(inputPath);
const base = path.basename(inputPath, ext);
const dir = path.dirname(inputPath);
const outputPath = path.join(dir, `${base}-modified${ext}`);

fs.writeFileSync(outputPath, processed.join('\n'), 'utf8');
console.log(`Saved: ${outputPath}`);
