# Dr. Peter Ramsis — Learning Hub

Static GitHub Pages website.

- `index.html`: bilingual landing page (Arabic default)
- `python/index.html`: interactive step-by-step Python & Pandas data analysis guide (13 modules + live labs)
- `tableau/index.html`: complete Tableau study guide, Arabic explanations with English Tableau terminology, English chapter labels, and actual Tableau screenshots from the lecture slides
- `assets/theme.css` & `assets/theme.js`: centralized Light/Dark design system, shared UI components, and theme persistence controller

## Deploy
Upload the **contents** of this directory to the repository root. Then GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

Landing: `https://drpeterramsis.github.io/data-anlysis/`
Tableau: `https://drpeterramsis.github.io/data-anlysis/tableau/`
Python: `https://drpeterramsis.github.io/data-anlysis/python/`

## Important
The Tableau guide is not a fully translated English textbook: the original detailed lessons are Arabic; English mode adds English navigation and labels. Some educational drawings are recreations, not screenshots; actual Tableau screenshots are explicitly labeled.

---

## Update History

### v1.0.004 (2026-12-02)
- **Unified Settings Across All Pages (`assets/theme.js`, `assets/theme.css`)**: Synchronized Font Size (`peterHubFontScale`), Theme (`peterHubTheme`), and Language (`peterHubLanguage`) across `index.html`, `python/index.html`, and `tableau/index.html`. Both guides now group Font Size (`A− / % / A+ / Reset`), Theme, and Language inside a shared `⚙` Settings popover.
- **Collapsible & Expandable Side Menu (`python/index.html`, `tableau/index.html`)**: Added a collapsible/expandable sidebar drawer (`☰` / `✕`) with persisted state on desktop and mobile slide-in support across all viewports (fixed mobile CSS that previously hid `#menuToggle` and `.reader-sidebar` in Tableau), plus **Expand All / Collapse All** group buttons in Tableau's sidebar.
- **Scroll Headline Indicator & Reading Progress (`assets/theme.js`)**: Implemented deterministic `requestAnimationFrame` scrollspy (`HubTheme.initScrollSpy`) highlighting the active section in the sidebar, auto-opening parent lesson groups, and displaying a live sticky current-headline indicator bar + reading progress percentage on both guides.
- **Main Menu Tool Switching**: Removed extra cross-tool buttons from toolbars/footers and placed `Home / Tableau / Python` switching cleanly inside the unified **Main Menu** dropdown (`⌂ القائمة الرئيسية ▾`) and the Side Menu navigation block.
- **Find-in-Page Tool (`HubTheme.createFindController`)**: Added a full in-page Find bar (`🔍` / `Ctrl+K`) in both `python/index.html` and `tableau/index.html` with match highlighting, match counter (`1 / N`), `↑` / `↓` Previous/Next navigation (`Enter` / `Shift+Enter`), auto-opening `<details>`, and `Esc` cleanup.

### v1.0.003 (2026-12-02)
- **Unified Light/Dark Theme System (`assets/theme.css`, `assets/theme.js`)**: Implemented a shared design system and theme controller across `index.html`, `python/index.html`, and `tableau/index.html`. Theme preference is stored in `localStorage` (`peterHubTheme`), falls back to OS `prefers-color-scheme`, synchronizes across pages/tabs without flash, and preserves authentic Tableau `.tb-window` UI illustrations, screenshots, and dark code blocks.
- **Python File Type Synchronization Fix (`python/index.html`)**: Fixed bidirectional synchronization between the file path input, file type selector (`Excel` / `CSV`), and generated Pandas code (`pd.read_excel` / `pd.read_csv`). Changing Excel → CSV or CSV → Excel updates `.xlsx`/`.xls`/`.csv` extensions while preserving directory and filename; manual path edits auto-detect `.csv`, `.xlsx`, and `.xls` and update the selector and all code blocks.
- **Python Safe Interactive Simulator & Security Audit (`python/index.html`)**: Replaced dynamic `new Function(...)` execution in `runVarsLab()` with a custom safe Python-subset expression evaluator (`evalSafeExpr`), added HTML entity escaping (`escapeHtml`) for rendered preview tables and charts, and added a mobile-friendly non-occluding control bar plus search empty-state feedback.
- **Tableau Theme Integration (`tableau/index.html`)**: Removed forced-light CSS overrides, integrated the shared theme toggle in the top bar and settings popover, added a quick link to the Python guide, and preserved all existing lessons, screenshots, diagrams, Roadmap, Mindmap checklist, and Topic Picker modal.
- **Version Sync & Changelog**: Synchronized version `1.0.003` across all page footers, `package.json`, `README.md`, and `CHANGELOG.md`.

### v1.0.001 (2026-12-02)
- **Added Python Interactive Guide (`python/index.html`)**: Integrated the Python Data Analysis Interactive Step-by-Step Guide (13 modules covering Anaconda/Jupyter, Python basics, conditionals, data structures, Pandas Series/DataFrame, Get Data & Inspection, Filtering, Cleaning, Dates, GroupBy & Pivot Tables, `pd.merge`, Charts & Combo Charts, and the End-to-End Pipeline) with live variable synchronization, one-click code copy (with iframe fallback), interactive sandboxes, and hub navigation links (`Home` & `Tableau`).
- **Updated Landing Hub (`index.html`)**: Added the **Python** guide card alongside **Tableau** (while preserving the existing layout, bilingual AR/EN toggle, font-size controls, and Coming Soon placeholder), added quick top-bar tool links, and added the version badge (`v1.0.001`) in the footer.
- **Preserved Tableau Guide (`tableau/index.html`)**: Kept all existing structure, lessons, and formatting unchanged, and added `v1.0.001` to the footer.
- **Server & Documentation**: Added descriptive comments across `index.html`, `python/index.html`, and `server.js` for future maintenance.

**Current Version:** `1.0.004`
