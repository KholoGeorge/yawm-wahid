# Yawm Wahid — يَوْمٌ وَاحِدٌ

A static, offline-capable Arabic reader. Level 1 is live; Levels 2–6 slot in
without touching the design or the JavaScript.

Plain HTML + CSS + vanilla JS. No framework, no build step required, no
tracking, no analytics, no cookies. The core reading experience works with
JavaScript disabled.

---

## Contents

1. Run it locally
2. Tap a word for its meaning
3. Features and where they live
4. What stays on your device (privacy)
5. Quality check

---

## 1. Run it locally

Any static server works. Absolute paths (`/assets/...`) mean `file://` will
not render fonts correctly — use a server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open http://localhost:3000 (or :8080).

---

## 2. Tap a word for its meaning

Tap (or click) any Arabic word in either version of the story and a small
panel slides up with the headword, transliteration, and English.

- **Lookup uses the vocab table already on the page.** No extra JSON, no
  fetch, no build step. Every level you build with `scripts/build.mjs` gets
  the feature for free.
- **Harakat are stripped for comparison only.** The stored Arabic is never
  altered.
- **Multi-word entries work.** Tapping either word of `اللَّهُ أَكْبَرُ` or
  `يَا رَبِّ` resolves the phrase; the lookup tries word → word+next →
  prev+word → prev+word+next.
- **Never touches the Quranic verse.** It lives outside `.story`, and the
  handler scopes to `.story p[lang="ar"]`.
- **Never fires on drag-selection.** If `window.getSelection()` is non-empty
  when the click lands, the tap is ignored.
- **Works with harakat on or off.** Text is read fresh at click time.
- **Accessibility.** The panel has `role="status"` and `aria-live="polite"`;
  Escape closes it; there is a visible close button. Words are reached with
  the same caret gesture the browser itself uses for "Look Up".
- **Print / PDF.** The popover is hidden in `@media print`.

**Testing checklist:**

1. Tap `الغُرْفَة` in "The Night" → غُرْفَة · ghurfa · room.
2. Toggle Harakat off, tap `الغرفة` → same result.
3. Tap `اللَّهُ` in Fajr → resolves `اللَّهُ أَكْبَرُ`.
4. Tap a word not in the vocab (e.g. `فِي`) → the panel hides.
5. Drag-select several words → the panel does **not** appear.
6. Tap inside the Quranic frame in the Ayah section → nothing happens.
7. Press Escape with the panel open → it closes.

--- 

## Tap-a-word glosses for Level 1

Every Arabic word in the Level 1 story now has a translation when tapped
or clicked. The translations live in `assets/js/glosses-level-1.js` —
one entry per unique word form, keyed by the harakat-stripped Arabic so
that inflected and suffixed forms resolve to their base meaning.

- **`content/level-1.json` is untouched.** The glosses file is separate.
- **The vocab table is still the fallback.** If a stripped form is not
  in `glosses-level-1.js`, the popover falls through to `.vocab tbody tr`
  (same behaviour as before, unchanged).
- **Multi-word entries work.** Tapping either word of `اللَّهُ أَكْبَرُ`
  or `يَا رَبِّ` shows the phrase, because the lookup tries word, then
  word+next, then prev+word, then prev+word+next.
- **The Quranic verse is out of scope.** The click handler is scoped to
  `.story p[lang="ar"]`, so the Ayah frame is not tappable.

### Adding Level 2

When you build Level 2, create `assets/js/glosses-level-2.js` with the
same shape:

```js
window.YW_GLOSSES = Object.assign(window.YW_GLOSSES || {}, { /* entries */ });

---

## 5. Features and where they live

| Feature | File | With JS off |
|---|---|---|
| Sky follows the day | `main.css` §3, `main.js` §1 | Each section paints its own colour |
| Version A / B switch | `main.js` §2 | Both versions are printed, one after the other |
| Direct links `#version-a` / `#version-b` | `main.js` §2 | The anchors exist in the HTML |
| Peek English in Version A | `<details>` in HTML | Works natively, no JS |
| Tashkeel toggle | `main.js` §3 | Harakat stay visible (the default) |
| Dark / light | `main.js` §4 + CSS §3 | Follows `prefers-color-scheme` |
| Font size A− / A+ | `main.js` §5 | Browser zoom |
| Days read + reset | `main.js` §6 | Button hidden (`.js-only`) |
| Heart note | `main.js` §7 | Plain textarea, nothing saved |
| Vocab search / filter | `main.js` §8 | Full table visible |
| Print / Save as PDF | `main.js` §9 + `@media print` | Browser's own Print still works |
| Print-friendly mode | `main.js` §9 + CSS §16 | `@media print` handles it |
| Offline (PWA) | `sw.js`, `manifest.webmanifest` | Site simply loads from network |
| Timeline | `main.js` §10 | Links still jump to Version A |
| Tap a word for its meaning | `main.js` §12 + CSS §19 | Feature absent; text still readable |

---

## 6. What stays on your device (privacy)

The site makes no network requests except your own static files. No cookies. No analytics. No tracking. No ads. Reflections and progress live in `localStorage` only:

| Key | Contents |
|---|---|
| `yw.progress.level1` | Array of `YYYY-MM-DD` strings |
| `yw.reflection.level1` | Your reflection text |
| `yw.theme` | `"dark"` or `"light"` |
| `yw.font` | Integer 0–4 |
| `yw.tashkeel` | `true` or `false` |

Clear site data at any time in the browser to wipe them. The "reset progress" and "clear" buttons in the UI do the same for the relevant keys.

