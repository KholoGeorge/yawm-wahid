/* Yawm Wahid — progressive enhancements only.
   Everything below degrades gracefully: with JS off the book still reads. */
(function () {
  'use strict';

  var html = document.documentElement;
  html.classList.remove('no-js');
  html.classList.add('js');

  /* ---------- tiny safe storage ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ---------- 1. The page follows the day ---------- */
  var skies = Array.prototype.slice.call(document.querySelectorAll('[data-sky]'));
  if (skies.length) {
    html.dataset.sky = skies[0].dataset.sky;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) html.dataset.sky = e.target.dataset.sky;
        });
      }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
      skies.forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- 2. Version switch (A / B) ---------- */
  var vBtns = Array.prototype.slice.call(document.querySelectorAll('[data-version-btn]'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.timeline a'));

  function setVersion(v, updateHash) {
    html.dataset.version = v;
    vBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.versionBtn === v));
    });
    dots.forEach(function (a) {
      a.setAttribute('href', '#' + v + '-' + a.dataset.section);
    });
    if (updateHash) {
      history.replaceState(null, '', v === 'b' ? '#version-b' : '#version-a');
    }
  }
  if (vBtns.length) {
    vBtns.forEach(function (b) {
      b.addEventListener('click', function () { setVersion(b.dataset.versionBtn, true); });
    });
    setVersion(location.hash === '#version-b' ? 'b' : 'a', false);
    window.addEventListener('hashchange', function () {
      if (location.hash === '#version-b') setVersion('b', false);
      if (location.hash === '#version-a') setVersion('a', false);
    });
  }

  /* ---------- 3. Tashkeel toggle (display only — never stored) ---------- */
  var HARAKAT = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
  var arTexts = Array.prototype.slice
    .call(document.querySelectorAll('.story [lang="ar"]'))
    .filter(function (n) { return !n.closest('.quran') && n.childElementCount === 0; });
  var originals = new Map();
  arTexts.forEach(function (n) { originals.set(n, n.textContent); });

  function applyTashkeel(on) {
    arTexts.forEach(function (n) {
      var src = originals.get(n);
      n.textContent = on ? src : src.replace(HARAKAT, '');
    });
  }
  var tBtn = document.getElementById('tashkeel-btn');
  if (tBtn && arTexts.length) {
    var tOn = store.get('yw.tashkeel', true);
    applyTashkeel(tOn);
    var paintT = function () {
      tBtn.setAttribute('aria-pressed', String(tOn));
      tBtn.innerHTML = 'Harakat <span>' + (tOn ? 'on' : 'off') + '</span>';
    };
    paintT();
    tBtn.addEventListener('click', function () {
      tOn = !tOn;
      store.set('yw.tashkeel', tOn);
      applyTashkeel(tOn);
      paintT();
    });
  }

  /* ---------- 4. Theme ---------- */
  var themeBtn = document.getElementById('theme-btn');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var savedTheme = store.get('yw.theme', null);

  function applyTheme(t) {
    html.dataset.theme = t;
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
      themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
    }
  }
  applyTheme(savedTheme || (mq.matches ? 'dark' : 'light'));
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = html.dataset.theme === 'dark' ? 'light' : 'dark';
      store.set('yw.theme', next);
      applyTheme(next);
    });
  }
  if (mq.addEventListener && !savedTheme) {
    mq.addEventListener('change', function (e) {
      if (!store.get('yw.theme', null)) applyTheme(e.matches ? 'dark' : 'light');
    });
  }

  /* ---------- 5. Font size ---------- */
  var SIZES = ['20px', '22px', '24px', '27px', '30px'];
  var fsIndex = Math.min(4, Math.max(0, store.get('yw.font', 2)));
  function applyFont() { html.style.setProperty('--ar-size', SIZES[fsIndex]); }
  applyFont();
  var fInc = document.getElementById('font-inc');
  var fDec = document.getElementById('font-dec');
  if (fInc) fInc.addEventListener('click', function () { fsIndex = Math.min(4, fsIndex + 1); store.set('yw.font', fsIndex); applyFont(); });
  if (fDec) fDec.addEventListener('click', function () { fsIndex = Math.max(0, fsIndex - 1); store.set('yw.font', fsIndex); applyFont(); });

  /* ---------- 6. Progress (localStorage only) ---------- */
  var PROGRESS_KEY = 'yw.progress.level1';
  var markBtn = document.getElementById('mark-read');
  var resetBtn = document.getElementById('reset-progress');
  var dotsEl = document.querySelectorAll('.progress__dots span');
  var labelEl = document.getElementById('progress-label');

  function todayKey() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function paintProgress() {
    var days = store.get(PROGRESS_KEY, []);
    if (!Array.isArray(days)) days = [];
    var n = Math.min(days.length, 3);
    if (labelEl) labelEl.textContent = n + ' of 3 days';
    dotsEl.forEach(function (d, i) { d.classList.toggle('is-on', i < n); });
  }
  paintProgress();
  if (markBtn) {
    markBtn.addEventListener('click', function () {
      var days = store.get(PROGRESS_KEY, []);
      if (!Array.isArray(days)) days = [];
      var t = todayKey();
      if (days.indexOf(t) === -1) { days.push(t); store.set(PROGRESS_KEY, days); }
      paintProgress();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      store.del(PROGRESS_KEY);
      paintProgress();
    });
  }

  /* ---------- 7. Heart note ---------- */
  var REFLECT_KEY = 'yw.reflection.level1';
  var ta = document.getElementById('reflection');
  if (ta) {
    ta.value = store.get(REFLECT_KEY, '');
    var tId = null;
    ta.addEventListener('input', function () {
      clearTimeout(tId);
      tId = setTimeout(function () { store.set(REFLECT_KEY, ta.value); }, 350);
    });
    var clearBtn = document.getElementById('reflection-clear');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      ta.value = '';
      store.del(REFLECT_KEY);
      ta.focus();
    });
  }

  /* ---------- 8. Vocabulary search + filter ---------- */
  var vSearch = document.getElementById('vocab-search');
  var vSection = document.getElementById('vocab-section');
  var vCount = document.getElementById('vocab-count');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.vocab tbody tr'));

  function strip(s) { return s.replace(HARAKAT, '').toLowerCase(); }

  function filterVocab() {
    var q = vSearch ? strip(vSearch.value.trim()) : '';
    var sec = vSection ? vSection.value : '';
    var shown = 0;
    rows.forEach(function (r) {
      var okQ = !q || strip(r.textContent).indexOf(q) !== -1;
      var okS = !sec || r.dataset.s === sec;
      var show = okQ && okS;
      r.hidden = !show;
      if (show) shown++;
    });
    if (vCount) vCount.textContent = shown + ' of ' + rows.length + ' words';
  }
  if (rows.length) {
    filterVocab();
    if (vSearch) vSearch.addEventListener('input', filterVocab);
    if (vSection) vSection.addEventListener('change', filterVocab);
  }

  /* ---------- 9. Print ---------- */
  var printBtn = document.getElementById('print-btn');
  var hint = document.getElementById('print-hint');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      if (hint) {
        hint.hidden = false;
        setTimeout(function () { hint.hidden = true; }, 5000);
      }
      setTimeout(function () { window.print(); }, 60);
    });
  }
  var pfBtn = document.getElementById('printfriendly-btn');
  if (pfBtn) {
    pfBtn.addEventListener('click', function () {
      var on = html.dataset.printfriendly === 'on';
      html.dataset.printfriendly = on ? 'off' : 'on';
      pfBtn.setAttribute('aria-pressed', String(!on));
    });
  }

  /* ---------- 10. Timeline active state ---------- */
  var stories = Array.prototype.slice.call(document.querySelectorAll('.story'));
  if (stories.length && 'IntersectionObserver' in window) {
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id.replace(/^[ab]-/, '');
        dots.forEach(function (d) { d.classList.toggle('is-active', d.dataset.section === id); });
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    stories.forEach(function (s) { tio.observe(s); });
  }

  /* ---------- 11. Service worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }

      /* ---------- 12. Tap-a-word + word discovery ---------- */
  /* Reads window.YW_GLOSSES (loaded before this file) for the primary
     lookup, and falls back to the vocab table already on the page.
     Never alters stored text: harakat are stripped for comparison only.
     Never touches the Quranic verse (it lives outside .story).
     Everything the reader collects lives in localStorage under
     yw.words.level1.* — nothing is sent anywhere. */
  (function () {
    var HARAKAT_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
    var WORD_CHAR_RE = /[\u0621-\u064A\u0660-\u0669\u0670\u06D6-\u06ED\u0610-\u061A\u064B-\u065F]/;

    function strip(s) { return s.replace(HARAKAT_RE, ''); }
    function isWordChar(c) { return WORD_CHAR_RE.test(c); }

    /* ----- vocabulary fallback ----- */
    var vocabMap = new Map();
    var rows = document.querySelectorAll('.vocab tbody tr');
    rows.forEach(function (r) {
      var td = r.querySelectorAll('td');
      if (td.length < 4) return;
      var ar = td[0].textContent.trim();
      if (!ar) return;
      vocabMap.set(strip(ar), {
        ar: ar,
        tr: td[1].textContent.trim(),
        en: td[2].textContent.trim()
      });
    });

    function lookupEntry(key) {
      var g = window.YW_GLOSSES && window.YW_GLOSSES[key];
      if (g) return { ar: g.ar, tr: g.tr, en: g.en };
      if (vocabMap.has(key)) return vocabMap.get(key);
      return null;
    }

    var stories = document.querySelectorAll('.story p[lang="ar"]');
    if (!stories.length) return; // not a level page

    /* ----- collection state ----- */
    var STORE_KEY = 'yw.words.level1';
    var MS_KEY    = STORE_KEY + '.ms';
    var collected = new Set(store.get(STORE_KEY, []));
    var shownMs   = new Set(store.get(MS_KEY, []));

    /* ----- total unique discoverable words in the story ----- */
    var totalSet = new Set();
    document.querySelectorAll('#version-a .story p[lang="ar"]').forEach(function (p) {
      strip(p.textContent).split(/[^\u0621-\u064A]+/).forEach(function (w) {
        if (w && lookupEntry(w)) totalSet.add(w);
      });
    });
    var total = totalSet.size || 1;

    /* ----- toolbar counter (injected, not in HTML) ----- */
    var counter = document.createElement('button');
    counter.type = 'button';
    counter.className = 'toolbar__words js-only';
    counter.setAttribute('aria-label', 'Words you have discovered');
    counter.setAttribute('aria-expanded', 'false');
    counter.setAttribute('aria-controls', 'wordbook');
    var counterControls = document.querySelector('.toolbar__inner .controls');
    if (counterControls && counterControls.parentNode) {
      counterControls.parentNode.insertBefore(counter, counterControls);
    } else {
      var inner = document.querySelector('.toolbar__inner');
      if (inner) inner.appendChild(counter);
    }

    function paintCounter(bump) {
      counter.innerHTML =
        '<span class="toolbar__words__count">' + collected.size + '</span>' +
        '<span class="toolbar__words__sep">/</span>' +
        '<span class="toolbar__words__total">' + total + '</span>';
      counter.setAttribute('title', collected.size + ' of ' + total + ' words found');
      if (bump) {
        counter.classList.remove('is-bump');
        void counter.offsetWidth;
        counter.classList.add('is-bump');
      }
    }
    paintCounter(false);

    /* ----- popover (unchanged shape, plus "new" badge slot) ----- */
    var pop = document.createElement('div');
    pop.className = 'wordpop';
    pop.setAttribute('role', 'status');
    pop.setAttribute('aria-live', 'polite');
    pop.hidden = true;
    pop.innerHTML =
      '<button type="button" class="wordpop__close" aria-label="Close">×</button>' +
      '<p class="wordpop__ar" lang="ar" dir="rtl"></p>' +
      '<p class="wordpop__tr"></p>' +
      '<p class="wordpop__en"></p>';
    document.body.appendChild(pop);

    var popAr = pop.querySelector('.wordpop__ar');
    var popTr = pop.querySelector('.wordpop__tr');
    var popEn = pop.querySelector('.wordpop__en');

    function hidePop() { pop.hidden = true; }
    function showPop(entry, isNew) {
      killHint();
      popAr.textContent = entry.ar;
      popTr.textContent = entry.tr;
      popEn.textContent = entry.en;
      pop.classList.remove('is-new');
      if (isNew) {
        var badge = document.createElement('span');
        badge.className = 'wordpop__badge';
        badge.textContent = 'new';
        popTr.appendChild(document.createTextNode(' '));
        popTr.appendChild(badge);
        void pop.offsetWidth;
        pop.classList.add('is-new');
      }
      pop.hidden = false;
    }
    pop.querySelector('.wordpop__close').addEventListener('click', hidePop);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!pop.hidden) hidePop();
        if (drawer.classList.contains('is-open')) closeDrawer();
      }
    });

    /* ----- one-time hint ----- */
    var HINT_KEY = 'yw.wordtap.hint';
    var hintEl = null;
    function killHint() {
      if (!hintEl) return;
      var h = hintEl; hintEl = null;
      h.classList.add('is-out');
      setTimeout(function () { h.remove(); }, 320);
      try { localStorage.setItem(HINT_KEY, '1'); } catch (e) {}
    }
    var hintSeen = false;
    try { hintSeen = !!localStorage.getItem(HINT_KEY); } catch (e) {}
    if (!hintSeen) {
      hintEl = document.createElement('div');
      hintEl.className = 'wordpop-hint';
      hintEl.setAttribute('role', 'status');
      hintEl.innerHTML =
        '<span>Tap or click any Arabic word to see its meaning.</span>' +
        '<button type="button" aria-label="Dismiss">×</button>';
      document.body.appendChild(hintEl);
      hintEl.querySelector('button').addEventListener('click', killHint);
      setTimeout(killHint, 8000);
    }

    /* ----- milestones ----- */
    var MILESTONES = [
      { pct: 0,   ar: 'بِسْمِ اللَّهِ',        en: 'you begin.' },
      { pct: 25,  ar: 'رُبْعُ الطَّرِيقِ',      en: 'a quarter of the way.' },
      { pct: 50,  ar: 'نِصْفُ الطَّرِيقِ',       en: 'halfway.' },
      { pct: 75,  ar: 'ثَلَاثَةُ أَرْبَاعٍ',      en: 'three quarters.' },
      { pct: 100, ar: 'تَمَّ يَوْمُكَ',          en: 'your day is complete.' }
    ];

    var toastEl = null;
    var toastTimer = null;
    function toastMilestone(m) {
      if (toastEl) { toastEl.remove(); toastEl = null; }
      clearTimeout(toastTimer);
      toastEl = document.createElement('div');
      toastEl.className = 'milestone is-on';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.innerHTML =
        '<div class="milestone__card">' +
          '<p class="milestone__ar" lang="ar" dir="rtl"></p>' +
          '<p class="milestone__en"></p>' +
        '</div>';
      toastEl.querySelector('.milestone__ar').textContent = m.ar;
      toastEl.querySelector('.milestone__en').textContent = m.en;
      document.body.appendChild(toastEl);
      toastTimer = setTimeout(function () {
        if (toastEl) { toastEl.classList.remove('is-on'); }
        setTimeout(function () { if (toastEl) { toastEl.remove(); toastEl = null; } }, 400);
      }, 3200);
    }

    function checkMilestone() {
      var count = collected.size;
      var first = null;
      for (var i = 0; i < MILESTONES.length; i++) {
        var m = MILESTONES[i];
        var threshold = m.pct === 0 ? 1 : Math.ceil(total * m.pct / 100);
        if (count >= threshold && !shownMs.has(m.pct)) {
          if (!first) first = m;
          shownMs.add(m.pct);
        }
      }
      if (first) {
        store.set(MS_KEY, Array.from(shownMs));
        toastMilestone(first);
      }
    }

    /* ----- words drawer ----- */
    var drawer = document.createElement('div');
    drawer.id = 'wordbook';
    drawer.className = 'wordbook';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML =
      '<div class="wordbook__panel" role="dialog" aria-labelledby="wordbook-h">' +
        '<div class="wordbook__head">' +
          '<h2 class="wordbook__title" id="wordbook-h">Your words</h2>' +
          '<span class="wordbook__count"></span>' +
          '<button type="button" class="wordbook__close" aria-label="Close">×</button>' +
        '</div>' +
        '<ul class="wordbook__list"></ul>' +
        '<p class="wordbook__clear-wrap">' +
          '<button type="button" class="linkbtn wordbook__clear">clear my words</button>' +
        '</p>' +
      '</div>';
    document.body.appendChild(drawer);

    function renderDrawer() {
      var list = drawer.querySelector('.wordbook__list');
      list.innerHTML = '';
      if (!collected.size) {
        var empty = document.createElement('li');
        empty.className = 'wordbook__empty';
        empty.textContent = 'Tap any Arabic word to begin. Every word you find will appear here.';
        list.appendChild(empty);
      } else {
        Array.from(collected).sort().forEach(function (key) {
          var entry = lookupEntry(key);
          if (!entry) return;
          var li = document.createElement('li');
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'wordbook__item';
          btn.innerHTML =
            '<span class="wordbook__ar" lang="ar" dir="rtl"></span>' +
            '<span class="wordbook__en"><span class="en"></span><small class="tr"></small></span>';
          btn.querySelector('.wordbook__ar').textContent = entry.ar;
          btn.querySelector('.en').textContent = entry.en;
          btn.querySelector('.tr').textContent = entry.tr;
          btn.addEventListener('click', function () {
            closeDrawer();
            showPop(entry, false);
          });
          li.appendChild(btn);
          list.appendChild(li);
        });
      }
      drawer.querySelector('.wordbook__count').textContent = collected.size + ' of ' + total;
    }

    function openDrawer() {
      renderDrawer();
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      counter.setAttribute('aria-expanded', 'true');
    }
    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      counter.setAttribute('aria-expanded', 'false');
    }

    counter.addEventListener('click', openDrawer);
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeDrawer();
    });
    drawer.querySelector('.wordbook__close').addEventListener('click', closeDrawer);
    drawer.querySelector('.wordbook__clear').addEventListener('click', function () {
      if (!window.confirm('Clear all collected words? This does not affect your days-read progress.')) return;
      collected = new Set();
      shownMs = new Set();
      store.del(STORE_KEY);
      store.del(MS_KEY);
      paintCounter(false);
      renderDrawer();
    });

    /* ----- tokenizer + multi-word resolution ----- */
    function tokenize(text) {
      var out = [], i = 0;
      while (i < text.length) {
        while (i < text.length && !isWordChar(text[i])) i++;
        var s = i;
        while (i < text.length && isWordChar(text[i])) i++;
        if (i > s) out.push({ start: s, end: i, word: text.slice(s, i) });
      }
      return out;
    }

    function findByOffset(text, offset) {
      var toks = tokenize(text);
      if (!toks.length) return null;

      var idx = -1;
      for (var i = 0; i < toks.length; i++) {
        if (offset >= toks[i].start && offset < toks[i].end) { idx = i; break; }
      }
      if (idx === -1) {
        for (var j = 0; j < toks.length; j++) {
          if (offset < toks[j].start) { idx = j; break; }
        }
        if (idx === -1) idx = toks.length - 1;
      }

      var tries = [toks[idx].word];
      if (idx + 1 < toks.length) tries.push(toks[idx].word + ' ' + toks[idx + 1].word);
      if (idx - 1 >= 0) tries.push(toks[idx - 1].word + ' ' + toks[idx].word);
      if (idx - 1 >= 0 && idx + 1 < toks.length) {
        tries.push(toks[idx - 1].word + ' ' + toks[idx].word + ' ' + toks[idx + 1].word);
      }
      for (var k = 0; k < tries.length; k++) {
        var key = strip(tries[k]);
        var entry = lookupEntry(key);
        if (entry) return { entry: entry, key: key };
      }
      return null;
    }

    function nearestTextNode(node, offset) {
      if (!node) return null;
      if (node.nodeType === 3) return { node: node, offset: offset || 0 };
      var children = node.childNodes;
      if (!children || !children.length) return null;
      var start = Math.min(offset || 0, children.length - 1);
      for (var i = start; i < children.length; i++) {
        var t = nearestTextNode(children[i], 0);
        if (t) return t;
      }
      for (var j = start - 1; j >= 0; j--) {
        var t2 = nearestTextNode(children[j], 0);
        if (t2) return t2;
      }
      return null;
    }

    function wordAtPoint(p, x, y) {
      var node = null, offset = 0;
      if (document.caretPositionFromPoint) {
        try {
          var pos = document.caretPositionFromPoint(x, y);
          if (pos && pos.offsetNode) { node = pos.offsetNode; offset = pos.offset || 0; }
        } catch (e) {}
      }
      if (!node && document.caretRangeFromPoint) {
        try {
          var r = document.caretRangeFromPoint(x, y);
          if (r) { node = r.startContainer; offset = r.startOffset || 0; }
        } catch (e) {}
      }
      if (!node) return null;
      var t = nearestTextNode(node, offset);
      if (!t) return null;
      if (!t.node.parentElement ||
          !t.node.parentElement.closest('.story p[lang="ar"]')) return null;
      return findByOffset(t.node.textContent, t.offset);
    }

    document.addEventListener('click', function (e) {
      if (pop.contains(e.target)) return;
      if (drawer.contains(e.target)) return;
      if (!e.target || !e.target.closest) return;

      var p = e.target.closest('.story p[lang="ar"]');
      if (!p) { hidePop(); return; }

      var sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim().length > 1) return;

      var x = e.clientX, y = e.clientY;
      if (typeof x !== 'number' || typeof y !== 'number' || isNaN(x) || isNaN(y)) {
        var r = p.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }

      var found = wordAtPoint(p, x, y);
      if (!found) { hidePop(); return; }

      var isNew = !collected.has(found.key);
      if (isNew) {
        collected.add(found.key);
        store.set(STORE_KEY, Array.from(collected));
        paintCounter(true);
      }
      showPop(found.entry, isNew);
      if (isNew) checkMilestone();
    });
  })();

  /* ---------- 13. Audio player ---------- */
(function () {
  var cfg = window.YW_AUDIO_LEVEL1;
  if (!cfg || !cfg.files) return;

  var AUDIO = cfg.files, ORDER = cfg.order, FULL = cfg.full;
  var ICON_PLAY  = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/></svg>';

  var audio = new Audio();
  audio.preload = 'none';

  var mode = null;         // 'section' | 'full' | null
  var currentKey = null;
  var loadedSrc = null;
  var btnByKey = {};
  var dayBtn = document.getElementById('play-day-btn');

  function fmt(t) {
    t = Math.max(0, Math.floor(t || 0));
    var m = Math.floor(t / 60), s = t % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function load(src) {
    if (loadedSrc === src) return;
    audio.src = src;
    loadedSrc = src;
    try { audio.currentTime = 0; } catch (e) {}
  }
  function setBtnState(key, playing) {
    (btnByKey[key] || []).forEach(function (b) {
      b.setAttribute('aria-pressed', String(playing));
      b.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    });
  }
  function idleAll() {
    Object.keys(btnByKey).forEach(function (k) { setBtnState(k, false); });
  }
  function updateDayBtn() {
    if (!dayBtn) return;
    var playing = mode === 'full' && !audio.paused;
    dayBtn.setAttribute('aria-pressed', String(playing));
    var icon  = dayBtn.querySelector('.play-day-btn__icon');
    var label = dayBtn.querySelector('.play-day-btn__label');
    if (icon) icon.textContent = playing ? '❚❚' : '▶';
    if (label) {
      if (mode === 'full' && isFinite(audio.duration) && audio.duration > 0) {
        label.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
      } else {
        label.textContent = 'Listen';
      }
    }
  }
  function stopAll() {
    audio.pause();
    try { audio.currentTime = 0; } catch (e) {}
    mode = null; currentKey = null;
    idleAll(); updateDayBtn();
  }

  /* Inject per-section buttons. */
  document.querySelectorAll('.story').forEach(function (story) {
    var key = story.id.replace(/^[ab]-/, '');
    if (!AUDIO[key]) return;
    var head = story.querySelector('.sec-head');
    if (!head) return;
    var sub = head.querySelector('.sec-sub');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'play-btn';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Play audio: ' + (sub ? sub.textContent : key));
    btn.innerHTML = ICON_PLAY;
    head.appendChild(btn);
    (btnByKey[key] = btnByKey[key] || []).push(btn);

    btn.addEventListener('click', function () {
      if (mode === 'section' && currentKey === key && !audio.paused) {
        audio.pause(); return;
      }
      idleAll();
      mode = 'section'; currentKey = key;
      load(AUDIO[key]);
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
      setBtnState(key, true);
      updateDayBtn();
    });
  });

  audio.addEventListener('pause', function () {
    if (currentKey) setBtnState(currentKey, false);
    updateDayBtn();
  });
  audio.addEventListener('timeupdate', updateDayBtn);

  audio.addEventListener('ended', function () {
    if (mode === 'full') { stopAll(); return; }
    if (currentKey) setBtnState(currentKey, false);
    mode = null; currentKey = null;
    updateDayBtn();
  });

  if (dayBtn) {
    dayBtn.addEventListener('click', function () {
      if (mode === 'full' && !audio.paused) { audio.pause(); return; }
      if (!FULL) return;
      mode = 'full'; currentKey = null;
      idleAll();
      load(FULL);
      var p = audio.play();
      if (p && p.catch) p.catch(function () {
        /* autoplay blocked — button stays idle, user can tap again */
      });
      updateDayBtn();
    });
  }
})();
})();
