#!/usr/bin/env node
// Checks every skill under skills/ against the Agent Skills format and this
// repository's budget. Node standard library only. Run from the repository root.
//
// - SKILL.md exists, with front matter holding `name` and `description`
// - name: 1-64 characters, lowercase letters, digits and single hyphens, equal to the folder
// - description: 1-1024 characters, on one line
// - SKILL.md is at most 150 lines (the budget of this repository)
// - every relative link in a skill's Markdown resolves
// - every file under references/, assets/ and scripts/ is linked from SKILL.md

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const MAX_LINES = 150;
const problems = [];
const say = (where, what) => problems.push(`${where}: ${what}`);

function walk(dir) {
  return readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function links(file) {
  const text = readFileSync(file, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
  return [...text.matchAll(/\]\(([^)\s]+)\)/g)]
    .map((m) => m[1].split('#')[0])
    .filter((t) => t && !/^[a-z]+:/i.test(t));
}

const skills = readdirSync('skills').filter((d) => statSync(join('skills', d)).isDirectory());
for (const name of skills) {
  const dir = join('skills', name);
  const skill = join(dir, 'SKILL.md');
  if (!existsSync(skill)) {
    say(dir, 'no SKILL.md');
    continue;
  }
  const text = readFileSync(skill, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) {
    say(skill, 'no front matter');
    continue;
  }
  const field = (k) => (fm[1].match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1];
  const n = field('name');
  const d = field('description');
  if (!n || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n) || n.length > 64) say(skill, `bad name "${n}"`);
  if (n !== name) say(skill, `name "${n}" is not the folder "${name}"`);
  if (!d || d.length > 1024 || /^[>|]/.test(d)) say(skill, 'description missing, folded, or over 1024 characters');
  const lines = text.split('\n').length;
  if (lines > MAX_LINES) say(skill, `${lines} lines, over the budget of ${MAX_LINES}`);

  const files = walk(dir);
  const fromSkill = new Set(links(skill).map((t) => resolve(dir, t)));
  for (const f of files) {
    if (f.endsWith('.md')) {
      for (const t of links(f)) {
        if (!existsSync(resolve(dirname(f), t))) say(f, `broken link ${t}`);
      }
    }
    const rel = relative(dir, f);
    if (/^(references|assets|scripts)\//.test(rel) && !fromSkill.has(resolve(f))) {
      say(skill, `${rel} is not linked from SKILL.md`);
    }
  }
}

for (const f of ['README.md', 'AGENTS.md', ...walk('docs')].filter((f) => f.endsWith('.md') && existsSync(f))) {
  for (const t of links(f)) if (!existsSync(resolve(dirname(f), t))) say(f, `broken link ${t}`);
}

for (const p of problems) console.log(p);
console.log(`check-skills: ${skills.length} skill(s), ${problems.length} problem(s)`);
process.exit(problems.length > 0 ? 1 : 0);
