import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const requiredFiles = ['AGENTS.md', '.ai/README.md', '.ai/workflows.md'];
const missingFiles = requiredFiles.filter((file) => !existsSync(resolve(root, file)));

if (missingFiles.length > 0) {
  console.error(`AI guidance files are missing: ${missingFiles.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('Read AGENTS.md and the relevant .ai guide or skill before editing.');
}
