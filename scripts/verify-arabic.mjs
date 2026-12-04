#!/usr/bin/env node
/* Verifies that every Arabic and English string in content/level-N.json
   appears verbatim in level-N/index.html. Run: node scripts/verify-arabic.mjs 1 */
import { readFileSync } from 'node:fs';

const level = process.argv[2] || '1';
const json = JSON.parse(readFileSync(new URL(`../content/level-${level}.json`, import.meta.url), 'utf8'));
const html = readFileSync(new URL(`../level-${level}/index.html`, import.meta.url), 'utf8');

let fails = 0, checks = 0;
const test = (label, s) => {
  checks++;
  if (!s) return;
  if (!html.includes(s)) { fails++; console.error(`✗ ${label}\n   missing: ${s.slice(0, 90)}…`); }
};

test('titleAr', json.titleAr);
test('subtitleAr', json.subtitleAr);
test('bismillah', json.bismillah);
test('howToUse', json.howToUse);

for (const s of json.sections) {
  test(`section ${s.id} / arTitle`, s.arTitle);
  test(`section ${s.id} / ar`, s.ar);
  test(`section ${s.id} / en`, s.en);
}
for (const v of json.vocab) {
  test(`vocab ${v.ar} / ar`, v.ar);
  test(`vocab ${v.ar} / ex`, v.ex);
  test(`vocab ${v.ar} / en`, v.en);
}
for (const ex of json.grammar.examples) {
  test(`grammar ${ex.ar}`, ex.ar);
  test(`grammar pred ${ex.pred}`, ex.pred);
}
test('hadith.ar', json.hadith.ar);
test('ayah.ar', json.ayah.ar);
test('heartNote.question', json.heartNote.question);

console.log(`\n${checks - fails}/${checks} strings matched.`);
if (fails) { console.error(`\n${fails} mismatch(es). Nothing was auto-corrected.`); process.exit(1); }
console.log('✓ Arabic and English match the content files character for character.');
