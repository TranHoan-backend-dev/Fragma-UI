import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const requiredFiles = [
  'AGENTS.md',
  'CLAUDE.md',
  'GEMINI.md',
  '.claudeignore',
  '.geminiignore',
  '.ai/README.md',
  '.ai/project-purpose.md',
  '.ai/architecture.md',
  '.ai/workflows.md',
  '.ai/checklists/add-component.md',
  '.ai/checklists/registry-and-export.md',
  '.ai/hooks/README.md',
  '.ai/hooks/session-start.mjs',
  '.ai/skills/add-component/SKILL.md',
  '.ai/skills/update-registry-export/SKILL.md',
  '.ai/skills/review-change/SKILL.md',
];
const issues = [];

for (const file of requiredFiles) {
  if (!existsSync(resolve(root, file))) issues.push(`Missing required file: ${file}`);
}

function markdownFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return markdownFiles(path);
    return extname(entry.name) === '.md' ? [path] : [];
  });
}

const markdown = [
  ...['AGENTS.md', 'CLAUDE.md', 'GEMINI.md'].map((file) => resolve(root, file)),
  ...markdownFiles(resolve(root, '.ai')),
].filter(existsSync);

for (const file of markdown) {
  const content = readFileSync(file, 'utf8');
  const links = content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g);

  for (const [, target] of links) {
    if (/^(?:[a-z][a-z\d+.-]*:|#)/i.test(target)) continue;
    const localPath = target.split(/[?#]/, 1)[0];
    if (!localPath) continue;

    const targetPath = resolve(dirname(file), decodeURIComponent(localPath));
    if (!existsSync(targetPath)) {
      issues.push(`Broken Markdown link in ${file.slice(root.length + 1)}: ${target}`);
    }
  }
}

if (issues.length > 0) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`AI guidance files and local Markdown links verified (${markdown.length} Markdown files).`);
}
