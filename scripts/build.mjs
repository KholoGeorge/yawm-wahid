#!/usr/bin/env node
/* node scripts/build.mjs 1   → regenerates level-1/index.html from content/level-1.json
   Copy this pattern unchanged for levels 2–6. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const n = process.argv[2];
if (!n) { console.error('Usage: node scripts/build.mjs <level>'); process.exit(1); }

const d = JSON.parse(readFileSync(resolve(root, `content/level-${n}.json`), 'utf8'));

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const secA = s => `
    <article class="story" id="a-${s.id}" data-sky="${s.sky}" aria-labelledby="a-${s.id}-t">
      <div class="wrap">
        <div class="sec-head">
          <p class="eyebrow">${String(d.sections.indexOf(s) + 1).padStart(2, '0')}</p>
          <h3 class="sec-title" id="a-${s.id}-t" lang="ar" dir="rtl">${esc(s.arTitle)}</h3>
          <p class="sec-sub">${esc(s.enTitle)}</p>
        </div>
        <p lang="ar" dir="rtl">${esc(s.ar)}</p>
        <details class="peek"><summary>Peek · English</summary><p class="en">${esc(s.en)}</p></details>
      </div>
    </article>`;

const secB = s => `
    <article class="story" id="b-${s.id}" data-sky="${s.sky}" aria-labelledby="b-${s.id}-t">
      <div class="wrap">
        <div class="sec-head">
          <p class="eyebrow">${String(d.sections.indexOf(s) + 1).padStart(2, '0')}</p>
          <h3 class="sec-title" id="b-${s.id}-t" lang="ar" dir="rtl">${esc(s.arTitle)}</h3>
          <p class="sec-sub">${esc(s.enTitle)}</p>
        </div>
        <p lang="ar" dir="rtl">${esc(s.ar)}</p>
        <p class="en">${esc(s.en)}</p>
      </div>
    </article>`;

const dot = s => `    <a href="#a-${s.id}" data-section="${s.id}" aria-label="${esc(s.enTitle)}"><span>${esc(s.enTitle)}</span></a>`;

const row = v => `          <tr data-s="${v.s}"><td lang="ar" dir="rtl">${esc(v.ar)}</td><td class="tl">${esc(v.tr)}</td><td>${esc(v.en)}</td><td lang="ar" dir="rtl" class="ex">${esc(v.ex)}</td></tr>`;

const gex = e => `      <p class="g-ex"><span lang="ar" dir="rtl">${esc(e.ar)} <span class="pred">${esc(e.pred)}</span>${esc(e.tail)}</span> <span class="gloss">— ${esc(e.en)}</span></p>`;

/* The shell below is identical to the hand-written level-1/index.html.
   Only the marked regions are injected. */
const shell = (regions) => `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Level ${d.level} · ${esc(d.tagline)} — Yawm Wahid</title>
<meta name="description" content="Level ${d.level} (${d.code}) of Yawm Wahid. ${d.sections.length} sections, in Arabic only or with English beneath each paragraph.">
<meta name="theme-color" content="#0B1530">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/assets/icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icons/icon-192.png">
<link rel="preload" href="/assets/fonts/amiri-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<header class="toolbar">
  <div class="toolbar__inner">
    <a class="brand" href="/" lang="ar" dir="rtl">${esc(d.titleAr)} <span class="brand__sub">Level ${d.level} · ${d.code}</span></a>
    <div class="controls js-only">
      <div class="seg" role="group" aria-label="Version">
        <button type="button" data-version-btn="a" aria-pressed="true">Arabic only</button>
        <button type="button" data-version-btn="b" aria-pressed="false">Arabic + English</button>
      </div>
      <button type="button" id="tashkeel-btn" aria-pressed="true">Harakat <span>on</span></button>
      <button type="button" id="theme-btn" aria-pressed="false">Dark</button>
      <div class="fontctl">
        <button type="button" id="font-dec" aria-label="Decrease Arabic font size">A−</button>
        <button type="button" id="font-inc" aria-label="Increase Arabic font size">A+</button>
      </div>
      <button type="button" id="print-btn">Download PDF</button>
      <button type="button" id="printfriendly-btn" aria-pressed="false">Print-friendly</button>
    </div>
  </div>
  <nav class="timeline" aria-label="Jump to a section of the day">
${regions.dots}
  </nav>
</header>

<p id="print-hint" class="hint" hidden>Choose “Save as PDF” in the print dialog.</p>

<main id="main">
  <section class="intro" data-sky="night">
    <div class="wrap">
      <p class="eyebrow">Level ${d.level} · ${d.code}</p>
      <p class="ar-lead" lang="ar" dir="rtl">${esc(d.titleAr)}</p>
      <h1>${esc(d.tagline)}</h1>
      <h2 style="margin-top:2.5rem">How to use this book</h2>
      <p>${esc(d.howToUse)}</p>
      <div class="progress js-only" aria-live="polite">
        <p class="progress__title">Days read</p>
        <div class="progress__dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <p class="progress__label" id="progress-label">0 of 3 days</p>
        <button type="button" id="mark-read">I read this today</button>
        <button type="button" id="reset-progress" class="linkbtn">reset progress</button>
      </div>
    </div>
  </section>

  <section class="version" id="version-a" aria-labelledby="version-a-h">
    <div class="version__head">
      <h2 id="version-a-h">Version A — Arabic only</h2>
      <p>Read straight through. If a line stops you, open “Peek” under it.</p>
    </div>
${regions.secA}
  </section>

  <section class="version" id="version-b" aria-labelledby="version-b-h">
    <div class="version__head">
      <h2 id="version-b-h">Version B — Arabic with English</h2>
      <p>One English paragraph under each Arabic paragraph.</p>
    </div>
${regions.secB}
  </section>

  <section class="vocab" data-sky="morning" id="vocabulary">
    <div class="wrap">
      <h2>Vocabulary</h2>
      <p class="muted">Search in Arabic or English. Harakat are ignored when matching.</p>
      <div class="vocab-tools">
        <input type="search" id="vocab-search" placeholder="Search a word…" aria-label="Search vocabulary">
        <select id="vocab-section" aria-label="Filter vocabulary by section">
          <option value="">All sections</option>
${regions.options}
        </select>
      </div>
      <p class="vocab-count" id="vocab-count">${d.vocab.length} of ${d.vocab.length} words</p>
      <table>
        <thead><tr><th lang="ar" dir="rtl">Arabic</th><th>Transliteration</th><th>English</th><th lang="ar" dir="rtl">Example</th></tr></thead>
        <tbody>
${regions.rows}
        </tbody>
      </table>
    </div>
  </section>

  <section class="grammar" data-sky="dhuhr" id="grammar">
    <div class="wrap">
      <h2>Grammar Focus</h2>
      <h3>${esc(d.grammar.heading)}</h3>
      <p>${esc(d.grammar.intro)}</p>
      <p class="muted">Examples (the predicate is in gold):</p>
${regions.gex}
    </div>
  </section>

  <section class="heart" data-sky="muhasaba" id="heart-note">
    <div class="wrap">
      <h2>Heart Note</h2>
${d.heartNote.paragraphs.map(p => `      <p>${esc(p)}</p>`).join('\n')}
      <p class="heart__q">${esc(d.heartNote.question)}</p>
      <label class="sr-only" for="reflection">Your private reflection</label>
      <textarea id="reflection" rows="5" placeholder="Write it here…"></textarea>
      <p class="privacy">Private: this stays on your device and is never sent anywhere.</p>
      <button type="button" id="reflection-clear">Clear</button>
    </div>
  </section>

  <section class="ayah" data-sky="isha" id="ayah">
    <div class="wrap">
      <h2>Ayah &amp; Hadith</h2>
      <h3>1. The waking dua</h3>
      <div class="frame">
        <p class="hadith-ar" lang="ar" dir="rtl">${esc(d.hadith.ar)}</p>
        <p class="ref">${esc(d.hadith.ref)}</p>
        <p class="meaning">${esc(d.hadith.meaning)}</p>
      </div>
      <h3>2. The ayah of hope</h3>
      <div class="frame frame--quran">
        <p class="quran" lang="ar" dir="rtl">${esc(d.ayah.ar)}</p>
        <p class="ref">${esc(d.ayah.ref)}</p>
        <p class="meaning">${esc(d.ayah.meaning)}</p>
      </div>
    </div>
  </section>

  <section class="closing" data-sky="night">
    <div class="wrap">
      <p class="label">Level ${d.level + 1} coming next, in sha’ Allah.</p>
      <p><a class="btn btn--gold" href="/">Back to the cover</a></p>
    </div>
  </section>
</main>

<footer class="site-foot" data-sky="night">
  <div class="wrap">
    <p>Yawm Wahid · Level ${d.level} · ${d.code}</p>
    <p class="muted">No tracking, no analytics, no cookies. Your reflections and progress stay in this browser.</p>
  </div>
</footer>

<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;

const out = shell({
  dots: d.sections.map(dot).join('\n'),
  secA: d.sections.map(secA).join('\n'),
  secB: d.sections.map(secB).join('\n'),
  options: d.sections.map(s => `          <option value="${s.id}">${esc(s.enTitle)}</option>`).join('\n'),
  rows: d.vocab.map(row).join('\n'),
  gex: d.grammar.examples.map(gex).join('\n')
});

writeFileSync(resolve(root, `level-${n}/index.html`), out, 'utf8');
console.log(`✓ wrote level-${n}/index.html (${out.length} bytes)`);
