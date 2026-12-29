import fs from 'node:fs';
import path from 'node:path';

const IGNORE = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.cache',
  'coverage',
  '.DS_Store'
]);

function shouldIgnore(name) {
  return IGNORE.has(name);
}

function generateTree(dir, prefix = '', result = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const dirs = entries.filter(e => e.isDirectory() && !shouldIgnore(e.name));
  const files = entries.filter(e => !e.isDirectory() && !shouldIgnore(e.name));

  dirs.sort((a, b) => a.name.localeCompare(b.name));
  files.sort((a, b) => a.name.localeCompare(b.name));

  const all = [...dirs, ...files];

  all.forEach((entry, index) => {
    const isLast = index === all.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    result.push(prefix + connector + entry.name);

    if (entry.isDirectory()) {
      const extension = isLast ? '    ' : '│   ';
      generateTree(path.join(dir, entry.name), prefix + extension, result);
    }
  });

  return result;
}

const root = process.cwd();
const treeLines = [path.basename(root), ...generateTree(root)];
const output = treeLines.join('\n') + '\n';

fs.writeFileSync(path.join(root, 'tree.md'), '```\n' + output + '```\n');
console.log('tree.md created in project root');
