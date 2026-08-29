const fs = require('fs');
const path = require('path');

function countLinesInDir(dir, excludes = ['node_modules', '.git', 'dist', '.next', 'coverage', 'scripts']) {
  let totalLines = 0;
  let fileCount = 0;
  const langCount = {};

  function traverse(current) {
    if (!fs.existsSync(current)) return;
    const entries = fs.readdirSync(current, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        if (!excludes.includes(entry.name)) {
          traverse(fullPath);
        }
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (['.ts', '.tsx', '.js', '.jsx', '.json', '.prisma', '.css', '.md'].includes(ext)) {
          // Exclude tests from production LOC count
          if (fullPath.includes(path.sep + 'tests' + path.sep) || entry.name.endsWith('.test.ts')) {
            return;
          }
          const content = fs.readFileSync(fullPath, 'utf8');
          const lines = content.split('\n').length;
          totalLines += lines;
          fileCount++;
          langCount[ext] = (langCount[ext] || 0) + lines;
        }
      }
    }
  }

  traverse(dir);
  return { totalLines, fileCount, langCount };
}

const res = countLinesInDir(process.cwd());
console.log('--- Production LOC Count ---');
console.log(`Total Production LOC: ${res.totalLines}`);
console.log(`Total Production Files: ${res.fileCount}`);
console.log('Breakdown by extension:', JSON.stringify(res.langCount, null, 2));
