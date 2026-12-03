/* ==========================================================================
   Dr. Peter Ramsis — Learning Hub | Centralized Controller & Shared Utilities
   Manages:
   1. Unified Light/Dark theme persistence & cross-tab sync
   2. Unified Font Scale across all pages (peterHubFontScale)
   3. Unified Language preference sync (peterHubLanguage)
   4. Main Menu switcher dropdowns (Home / Tableau / Python)
   5. Safe Find-in-Page controller (highlight, count, prev/next)
   6. Deterministic Scroll Headline Indicator & Reading Progress
   Version: 1.0.004
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'peterHubTheme';
  var LANG_KEY = 'peterHubLanguage';
  var SCALE_KEY = 'peterHubFontScale';
  var LEGACY_FONT_KEY = 'peterHubFont';
  var LEGACY_TABLEAU_SCALE_KEY = 'tableauReaderScaleV2';

  var VALID_THEMES = { light: true, dark: true };
  var MIN_SCALE = 0.8;
  var MAX_SCALE = 1.3;
  var DEFAULT_SCALE = 1.0;

  var mediaQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  /* ------------------------------------------------------------------------
     1. Theme Management
     ------------------------------------------------------------------------ */
  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved && VALID_THEMES[saved] ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function resolveTheme() {
    var saved = getSavedTheme();
    if (saved) return saved;
    if (mediaQuery && mediaQuery.matches) return 'dark';
    return 'light';
  }

  function getLang() {
    var docLang = document.documentElement.lang;
    if (docLang === 'en' || docLang === 'ar') return docLang;
    try {
      return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar';
    } catch (e) {
      return 'ar';
    }
  }

  function applyTheme(theme) {
    var safeTheme = VALID_THEMES[theme] ? theme : 'light';
    var root = document.documentElement;
    root.setAttribute('data-theme', safeTheme);
    root.style.colorScheme = safeTheme;

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', safeTheme === 'dark' ? '#0b1220' : '#f7faff');
    }

    updateToggleButtons(safeTheme);
    updateThemeStatusNotes(safeTheme);
    return safeTheme;
  }

  function updateToggleButtons(theme) {
    var active = theme || document.documentElement.getAttribute('data-theme') || 'light';
    var isDark = active === 'dark';
    var lang = getLang();

    var text = isDark
      ? (lang === 'en' ? '☀️ Light' : '☀️ فاتح')
      : (lang === 'en' ? '🌙 Dark' : '🌙 داكن');

    var ariaLabel = isDark
      ? (lang === 'en' ? 'Switch to light theme' : 'التبديل إلى الوضع الفاتح')
      : (lang === 'en' ? 'Switch to dark theme' : 'التبديل إلى الوضع الداكن');

    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      btn.textContent = text;
      btn.setAttribute('aria-label', ariaLabel);
      btn.setAttribute('title', ariaLabel);
      btn.setAttribute('aria-pressed', String(isDark));
    }
  }

  function updateThemeStatusNotes(theme) {
    var active = theme || document.documentElement.getAttribute('data-theme') || 'light';
    var isDark = active === 'dark';
    var lang = getLang();

    var label = isDark
      ? (lang === 'en' ? '🌙 Dark mode active' : '🌙 الوضع الداكن مفعّل')
      : (lang === 'en' ? '☀️ Light mode active' : '☀️ الوضع الفاتح مفعّل');

    var notes = document.querySelectorAll('[data-theme-status]');
    for (var i = 0; i < notes.length; i++) {
      notes[i].textContent = label;
    }
  }

  function setTheme(theme) {
    var safeTheme = VALID_THEMES[theme] ? theme : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, safeTheme);
    } catch (e) {
      // Ignore storage restriction errors
    }
    return applyTheme(safeTheme);
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || resolveTheme();
    return setTheme(current === 'dark' ? 'light' : 'dark');
  }

  /* ------------------------------------------------------------------------
     2. Unified Font Scale Management (Shared across Home / Python / Tableau)
     ------------------------------------------------------------------------ */
  function clampScale(val) {
    var n = Number(val);
    if (!Number.isFinite(n)) return DEFAULT_SCALE;
    return Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(n * 20) / 20));
  }

  function getFontScale() {
    try {
      var saved = localStorage.getItem(SCALE_KEY);
      if (saved !== null) return clampScale(saved);

      var legacyFont = localStorage.getItem(LEGACY_FONT_KEY);
      if (legacyFont !== null) {
        var px = Number(legacyFont);
        if (Number.isFinite(px) && px >= 12 && px <= 26) {
          return clampScale(px / 17);
        }
      }

      var legacyTab = localStorage.getItem(LEGACY_TABLEAU_SCALE_KEY);
      if (legacyTab !== null) {
        return clampScale(legacyTab);
      }
    } catch (e) {
      // Ignore storage restriction errors
    }
    return DEFAULT_SCALE;
  }

  function applyFontScale(scale) {
    var safe = clampScale(scale);
    var root = document.documentElement;
    root.style.setProperty('--hub-font-scale', String(safe));
    root.style.setProperty('--reader-scale', String(safe));

    var basePx = Math.round(17 * safe);
    root.style.setProperty('--base', basePx + 'px');

    var pctText = Math.round(safe * 100) + '%';
    var displays = document.querySelectorAll('[data-font-value], #fontValue');
    for (var i = 0; i < displays.length; i++) {
      displays[i].textContent = pctText;
    }
    return safe;
  }

  function setFontScale(scale) {
    var safe = applyFontScale(scale);
    try {
      localStorage.setItem(SCALE_KEY, String(safe));
      localStorage.setItem(LEGACY_FONT_KEY, String(Math.round(17 * safe)));
      localStorage.setItem(LEGACY_TABLEAU_SCALE_KEY, String(safe));
    } catch (e) {
      // Ignore storage restriction errors
    }
    return safe;
  }

  function stepFontScale(delta) {
    return setFontScale(getFontScale() + delta);
  }

  function resetFontScale() {
    return setFontScale(DEFAULT_SCALE);
  }

  /* ------------------------------------------------------------------------
     3. Unified Language Helpers
     ------------------------------------------------------------------------ */
  function setLanguage(lang) {
    var safe = lang === 'en' ? 'en' : 'ar';
    try {
      localStorage.setItem(LANG_KEY, safe);
    } catch (e) {
      // Ignore storage restriction errors
    }
    updateLanguageButtons(safe);
    updateToggleButtons();
    updateThemeStatusNotes();
    return safe;
  }

  function updateLanguageButtons(lang) {
    var active = lang || getLang();
    var btns = document.querySelectorAll('[data-lang-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].textContent = active === 'ar' ? 'English' : 'العربية';
      btns[i].setAttribute('aria-label', active === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
  }

  /* ------------------------------------------------------------------------
     4. Safe Clipboard Utility (with iframe fallback)
     ------------------------------------------------------------------------ */
  function copyText(text) {
    if (!text) return Promise.reject(new Error('Empty text'));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error('Copy command failed'));
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Main Menu Switcher Dropdown Controller
     ------------------------------------------------------------------------ */
  function initMainMenus() {
    var menus = document.querySelectorAll('[data-main-menu]');
    for (var i = 0; i < menus.length; i++) {
      (function (menu) {
        var trigger = menu.querySelector('[data-menu-trigger]');
        var dropdown = menu.querySelector('.hub-menu-dropdown');
        if (!trigger || !dropdown) return;

        function closeMenu() {
          dropdown.hidden = true;
          trigger.setAttribute('aria-expanded', 'false');
        }

        trigger.addEventListener('click', function (e) {
          e.stopPropagation();
          var willOpen = dropdown.hidden;
          closeAllMenus();
          dropdown.hidden = !willOpen;
          trigger.setAttribute('aria-expanded', String(willOpen));
        });

        document.addEventListener('click', function (e) {
          if (!menu.contains(e.target)) closeMenu();
        });

        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') closeMenu();
        });
      })(menus[i]);
    }
  }

  function closeAllMenus() {
    var menus = document.querySelectorAll('[data-main-menu]');
    for (var i = 0; i < menus.length; i++) {
      var trigger = menus[i].querySelector('[data-menu-trigger]');
      var dropdown = menus[i].querySelector('.hub-menu-dropdown');
      if (dropdown) dropdown.hidden = true;
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  }

  /* ------------------------------------------------------------------------
     6. Safe Find-in-Page Controller (Highlight, Match Count, Prev/Next)
     ------------------------------------------------------------------------ */
  function createFindController(opts) {
    var root = opts.root;
    var input = opts.input;
    var countEl = opts.countEl;
    var prevBtn = opts.prevBtn;
    var nextBtn = opts.nextBtn;
    var clearBtn = opts.clearBtn;
    var onQueryChange = typeof opts.onQueryChange === 'function' ? opts.onQueryChange : null;

    var marks = [];
    var currentIndex = -1;
    var MAX_HIGHLIGHTS = 400;

    function clearHighlights() {
      for (var i = 0; i < marks.length; i++) {
        var mark = marks[i];
        var parent = mark.parentNode;
        if (parent) {
          parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
          parent.normalize();
        }
      }
      marks = [];
      currentIndex = -1;
      updateCounter();
    }

    function updateCounter() {
      if (!countEl) return;
      if (!marks.length) {
        countEl.textContent = (input && input.value.trim()) ? '0 / 0' : '';
      } else {
        countEl.textContent = (currentIndex + 1) + ' / ' + marks.length;
      }
    }

    function jumpTo(idx) {
      if (!marks.length) return;
      if (currentIndex >= 0 && marks[currentIndex]) {
        marks[currentIndex].classList.remove('is-current');
      }
      currentIndex = ((idx % marks.length) + marks.length) % marks.length;
      var active = marks[currentIndex];
      active.classList.add('is-current');

      // Auto-open any collapsed <details> ancestor so match is visible
      var details = active.closest ? active.closest('details') : null;
      while (details) {
        details.open = true;
        details = details.parentElement ? details.parentElement.closest('details') : null;
      }

      if (typeof active.scrollIntoView === 'function') {
        active.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      updateCounter();
    }

    function runFind(scrollFirst) {
      clearHighlights();
      var query = input ? input.value.trim() : '';
      if (onQueryChange) onQueryChange(query);
      if (!query || query.length < 1 || !root) return;

      var lowerQuery = query.toLocaleLowerCase();
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          if (p.closest('script, style, noscript, svg, input, textarea, select, option, mark.hub-find-hit, .no-print')) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!node.nodeValue || node.nodeValue.trim().length === 0) {
            return NodeFilter.FILTER_REJECT;
          }
          if (node.nodeValue.toLocaleLowerCase().indexOf(lowerQuery) === -1) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      var textNodes = [];
      while (walker.nextNode()) {
        textNodes.push(walker.currentNode);
      }

      for (var n = 0; n < textNodes.length && marks.length < MAX_HIGHLIGHTS; n++) {
        var textNode = textNodes[n];
        var val = textNode.nodeValue;
        var lowerVal = val.toLocaleLowerCase();
        var frag = document.createDocumentFragment();
        var lastIdx = 0;
        var matchIdx = lowerVal.indexOf(lowerQuery, lastIdx);

        while (matchIdx !== -1 && marks.length < MAX_HIGHLIGHTS) {
          if (matchIdx > lastIdx) {
            frag.appendChild(document.createTextNode(val.slice(lastIdx, matchIdx)));
          }
          var m = document.createElement('mark');
          m.className = 'hub-find-hit';
          m.textContent = val.slice(matchIdx, matchIdx + query.length);
          frag.appendChild(m);
          marks.push(m);
          lastIdx = matchIdx + query.length;
          matchIdx = lowerVal.indexOf(lowerQuery, lastIdx);
        }

        if (lastIdx < val.length) {
          frag.appendChild(document.createTextNode(val.slice(lastIdx)));
        }
        if (textNode.parentNode) {
          textNode.parentNode.replaceChild(frag, textNode);
        }
      }

      if (marks.length > 0) {
        if (scrollFirst) {
          jumpTo(0);
        } else {
          currentIndex = 0;
          marks[0].classList.add('is-current');
          updateCounter();
        }
      } else {
        updateCounter();
      }
    }

    if (input) {
      input.addEventListener('input', function () {
        runFind(false);
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!marks.length) runFind(true);
          else jumpTo(e.shiftKey ? currentIndex - 1 : currentIndex + 1);
        }
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        jumpTo(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        jumpTo(currentIndex + 1);
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (input) {
          input.value = '';
          input.focus();
        }
        clearHighlights();
        if (onQueryChange) onQueryChange('');
      });
    }

    return {
      run: runFind,
      clear: clearHighlights,
      next: function () { jumpTo(currentIndex + 1); },
      prev: function () { jumpTo(currentIndex - 1); },
      getCount: function () { return marks.length; }
    };
  }

  /* ------------------------------------------------------------------------
     7. Deterministic Scroll Headline Indicator & Scrollspy
     ------------------------------------------------------------------------ */
  function initScrollSpy(opts) {
    var sections = Array.prototype.slice.call(opts.sections || []);
    var getLinks = typeof opts.getLinks === 'function' ? opts.getLinks : function () { return opts.links || []; };
    var headlineEl = opts.headlineEl;
    var pctEl = opts.pctEl;
    var progressEl = opts.progressEl;
    var sidebarScrollEl = opts.sidebarScrollEl;
    var offset = Number(opts.offset) || 140;
    var onSectionChange = typeof opts.onSectionChange === 'function' ? opts.onSectionChange : null;

    if (!sections.length) return null;

    var lastActiveId = '';
    var ticking = false;

    function getTitleFor(sec) {
      if (typeof opts.getTitle === 'function') return opts.getTitle(sec);
      var h = sec.querySelector('h1, h2, h3');
      return (h ? h.textContent : sec.id || '').replace(/\s+/g, ' ').trim();
    }

    function update() {
      ticking = false;
      var doc = document.documentElement;
      var scrollTop = window.scrollY || doc.scrollTop || 0;
      var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      var pct = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));

      if (pctEl) pctEl.textContent = pct + '%';
      if (progressEl) progressEl.style.width = pct + '%';

      var activeSec = null;
      var visible = [];
      for (var i = 0; i < sections.length; i++) {
        var sec = sections[i];
        if (sec.offsetParent !== null && !sec.classList.contains('chapter-hidden')) {
          visible.push(sec);
        }
      }
      if (!visible.length) visible = sections;

      // Near bottom of page -> activate last visible section
      if (scrollTop + window.innerHeight >= doc.scrollHeight - 24) {
        activeSec = visible[visible.length - 1];
      } else {
        for (var j = 0; j < visible.length; j++) {
          var rect = visible[j].getBoundingClientRect();
          if (rect.top <= offset) {
            activeSec = visible[j];
          } else {
            break;
          }
        }
        if (!activeSec) activeSec = visible[0];
      }

      if (!activeSec) return;
      var activeId = activeSec.id;

      if (headlineEl) {
        headlineEl.textContent = '📍 ' + getTitleFor(activeSec);
      }

      if (activeId !== lastActiveId) {
        lastActiveId = activeId;
        var links = getLinks();
        var activeLink = null;
        for (var k = 0; k < links.length; k++) {
          var link = links[k];
          var href = link.getAttribute('href') || '';
          var isMatch = href === '#' + activeId;
          link.classList.toggle('active', isMatch);
          if (isMatch) activeLink = link;
        }

        if (activeLink) {
          var group = activeLink.closest ? activeLink.closest('details.nav-group') : null;
          if (group && !group.open) {
            group.open = true;
            var arrow = group.querySelector('.nav-group-arrow');
            if (arrow) arrow.setAttribute('aria-expanded', 'true');
          }
          if (sidebarScrollEl && sidebarScrollEl.clientHeight > 0) {
            var linkRect = activeLink.getBoundingClientRect();
            var boxRect = sidebarScrollEl.getBoundingClientRect();
            if (linkRect.top < boxRect.top + 8 || linkRect.bottom > boxRect.bottom - 8) {
              sidebarScrollEl.scrollTop += (linkRect.top - boxRect.top) - Math.round(boxRect.height * 0.35);
            }
          }
        }

        if (onSectionChange) onSectionChange(activeId, activeSec);
      }
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        if (typeof window.requestAnimationFrame === 'function') {
          window.requestAnimationFrame(update);
        } else {
          update();
        }
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    update();

    return { refresh: update };
  }

  /* ------------------------------------------------------------------------
     8. Initialize Before First Paint & Wire Event Delegation
     ------------------------------------------------------------------------ */
  applyTheme(resolveTheme());
  applyFontScale(getFontScale());

  function initBindings() {
    updateToggleButtons();
    updateThemeStatusNotes();
    applyFontScale(getFontScale());
    updateLanguageButtons();
    initMainMenus();

    document.addEventListener('click', function (e) {
      var themeBtn = e.target && e.target.closest ? e.target.closest('[data-theme-toggle]') : null;
      if (themeBtn) {
        toggleTheme();
        return;
      }

      var incBtn = e.target && e.target.closest ? e.target.closest('[data-font-inc]') : null;
      if (incBtn) {
        stepFontScale(0.05);
        return;
      }

      var decBtn = e.target && e.target.closest ? e.target.closest('[data-font-dec]') : null;
      if (decBtn) {
        stepFontScale(-0.05);
        return;
      }

      var resetBtn = e.target && e.target.closest ? e.target.closest('[data-font-reset]') : null;
      if (resetBtn) {
        resetFontScale();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBindings);
  } else {
    initBindings();
  }

  // Sync theme, font scale, and language across tabs/pages
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) {
      applyTheme(resolveTheme());
    } else if (e.key === SCALE_KEY || e.key === LEGACY_FONT_KEY || e.key === LEGACY_TABLEAU_SCALE_KEY) {
      applyFontScale(getFontScale());
    } else if (e.key === LANG_KEY) {
      updateLanguageButtons();
      updateToggleButtons();
      updateThemeStatusNotes();
    }
  });

  // React to OS theme change if user has not saved a preference
  if (mediaQuery) {
    var onMediaChange = function (e) {
      if (!getSavedTheme()) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    };
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onMediaChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(onMediaChange);
    }
  }

  window.HubTheme = {
    getTheme: function () {
      return document.documentElement.getAttribute('data-theme') || resolveTheme();
    },
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    getFontScale: getFontScale,
    setFontScale: setFontScale,
    stepFontScale: stepFontScale,
    resetFontScale: resetFontScale,
    setLanguage: setLanguage,
    getLanguage: getLang,
    updateToggleButtons: updateToggleButtons,
    updateThemeStatusNotes: updateThemeStatusNotes,
    copyText: copyText,
    createFindController: createFindController,
    initScrollSpy: initScrollSpy
  };
})();
