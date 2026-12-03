// Checks that SKILL.md's states, Spanish states and topics match the live site.
// Run daily by .github/workflows/check.yml; fails when the site adds, renames or removes one.
import { readFileSync } from 'node:fs';

const SITE = 'https://coparley.com';
const skill = readFileSync(new URL('../skills/custody-law/SKILL.md', import.meta.url), 'utf8');
const codesAfter = (label) => (skill.match(new RegExp(`\\*\\*${label}\\*\\*[^:]*: ([a-z ]+)`))?.[1] ?? '').trim().split(/\s+/).sort();
const topics = [...skill.matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]);
const problems = [];
const same = (name, a, b) => {
  if (a.join(' ') !== b.join(' ')) problems.push(`${name}: SKILL.md has ${a.join(' ')}; site has ${b.join(' ')}`);
};

const res = await fetch(`${SITE}/custody/states.json`);
if (!res.ok) throw new Error(`states.json: HTTP ${res.status}`);
const { states } = await res.json();
same('States', codesAfter('States'), states.map((s) => s.code).sort());
same('Spanish pages', codesAfter('Spanish pages'), states.filter((s) => s.langs.includes('es')).map((s) => s.code).sort());
if (topics.length !== 16) problems.push(`Topics: SKILL.md lists ${topics.length}, expected 16`);
for (const topic of topics) {
  const page = await fetch(`${SITE}/custody/ca/${topic}.md`);
  if (!page.ok) problems.push(`Topic ${topic}: ${SITE}/custody/ca/${topic}.md is HTTP ${page.status}`);
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${states.length} states, ${topics.length} topics`);
