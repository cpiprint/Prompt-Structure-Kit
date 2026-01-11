import fs from 'fs/promises';
import path from 'path';
import readline from 'readline';

const repoRoot = process.cwd();
const docsRoot = path.join(repoRoot, 'docs');
const tplDir = path.join(docsRoot, '02-features', 'feature-template');

function slugify(name) {
  return String(name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function prompt(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise(res => rl.question(question, res));
  rl.close();
  return answer;
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const e of entries) {
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isDirectory()) await copyDir(s, d);
    else await fs.copyFile(s, d);
  }
}

async function run() {
  const args = process.argv.slice(2);
  let name = args.find(a => !a.startsWith('-'));
  const ask = args.includes('--ask');

  if (!name && ask) {
    name = await prompt('Feature name: ');
  }
  if (!name) {
    console.error('Usage: npm run add:feature <feature-name>');
    process.exit(1);
  }

  const slug = slugify(name);
  const dest = path.join(docsRoot, '02-features', `feature-${slug}`);

  // Preconditions
  try {
    await fs.access(tplDir);
  } catch {
    console.error('❌ Template directory not found:', tplDir);
    process.exit(1);
  }
  try {
    await fs.access(dest);
    console.error('❌ Feature already exists at', dest);
    process.exit(1);
  } catch { /* ok if not exists */ }

  await copyDir(tplDir, dest);

  // Personalize placeholders in core files
  const filesToTouch = [
    'feature-spec.md', 'tech-design.md', 'dev-tasks.md', 'test-plan.md', 'feature-history.md'
  ];
  const today = new Date().toISOString().slice(0,10);
  for (const f of filesToTouch) {
    const p = path.join(dest, f);
    let content = await fs.readFile(p, 'utf8');
    content = content.replace(/\[Feature Name\]|<FeatureName>|Feature Specification/g, (m)=>{
      if (m === 'Feature Specification') return `Feature: ${name}`;
      return name;
    });
    // Seed dev-tasks with a header
    if (f === 'dev-tasks.md') {
      content += `\n\n---\nGenerated ${today} via add-feature script.\n`;
      content += `\n- [ ] Link this feature in PRD if needed`;
    }
    await fs.writeFile(p, content, 'utf8');
  }

  // Friendly output
  console.log('✅ Created feature folder:');
  console.log(dest);
  console.log('\nNext:');
  console.log('- Fill out feature-spec.md and acceptance criteria.');
  console.log('- Break work into atomic items in dev-tasks.md.');
  console.log('- Commit and push your changes.');
}

run().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
