How to add Level 2 (and 3, 4, 5, 6)

The site is built so that a new level is one JSON file plus one command.

  1.  Copy content/level-1.json to content/level-2.json.

    Edit the Arabic and English inside it. Copy Arabic exactly. Do not
    re-vowel, "fix", or normalise anything.

    Change "level": 1 to "level": 2 and "code": "A1" to the new code.

---

    Build the page:

    > node scripts/build.mjs 2

2. In index.html, change the Level 2 card from the "coming soon" <li> to a live link

<li class="level-card level-card--live">
  <a href="/level-2/">
    <span class="level-card__n">Level 2</span>
    <span class="level-card__t">…</span>
    <span class="level-card__m">A1+ · Available now</span>
  </a>
</li>


3. Bump the cache version in sw.js 
