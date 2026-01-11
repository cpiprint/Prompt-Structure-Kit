import fs from 'fs/promises';
import path from 'path';

const repoRoot = process.cwd();
const logs = path.join(repoRoot, 'docs', '03-logs');

const type = (process.argv[2] || '').toLowerCase();
const title = process.argv.slice(3).join(' ') || 'Untitled';

const date = new Date().toISOString().slice(0,10);

const files = {
  decisions: 'decisions-log.md',
  implementation: 'implementation-log.md',
  validation: 'validation-log.md',
  context: 'context-update-log.md',
  ai: 'ai-collaboration-log.md',
  bug: 'bug-log.md'
};

function block(t) {
  switch (t) {
    case 'decisions':
      return `\n### ${date} – Decision: ${title}\n**Context:**\n**Options:** A / B / C\n**Chosen:**\n**Implications:**\n**Links:**\n`;
    case 'implementation':
      return `\n### ${date} – Change: ${title}\n**Files touched:**\n**Summary:**\n**Feature:**\n`;
    case 'validation':
      return `\n### ${date} – Validation: ${title}\n**Tests run:**\n**Result:**\n**Follow-up:**\n`;
    case 'context':
      return `\n### ${date} – Change Summary: ${title}\n**Files Updated:**\n**Why:**\n`;
    case 'ai':
      return `\n### ${date} – Session: ${title}\n**Prompt used:**\n**Outcome:**\n**Follow-up:**\n`;
    case 'bug':
      return `\n| ${date} | ${title} | severity | status | ref |\n`;
    default:
      return '';
  }
}

async function run() {
  if (!files[type]) {
    console.error('Usage: npm run add:log <decisions|implementation|validation|context|ai|bug> "Title"');
    process.exit(1);
  }
  const target = path.join(logs, files[type]);
  const append = block(type);
  await fs.appendFile(target, append, 'utf8');
  console.log(`✅ Appended to ${path.relative(repoRoot, target)}`);
}

run().catch(e => { console.error(e); process.exit(1); });
