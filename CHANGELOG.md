# Changelog

All notable changes to **Dr. Peter Ramsis — Data Analysis Learning Hub** are documented in this file.

## [1.0.004] - 2026-12-02

### Added
- **Unified Reading Settings Across All Pages (`assets/theme.js`, `assets/theme.css`)**:
  - Synchronized Font Scale (`peterHubFontScale`), Theme (`peterHubTheme`), and Language (`peterHubLanguage`) globally across `index.html`, `python/index.html`, and `tableau/index.html`.
  - Added unified `⚙` Settings popovers to both `python/index.html` and `tableau/index.html` containing Font Size (`A− / % / A+ / Reset`), Theme toggle, and Language toggle in one panel.
- **Collapsible & Expandable Side Menu (`python/index.html`, `tableau/index.html`)**:
  - Added desktop collapse/expand and mobile drawer support (`#pyMenuToggle`, `#pySidebarClose`, `#pyBackdrop`) in `python/index.html`, persisted in `localStorage`.
  - Fixed mobile `@media(max-width:760px)` CSS in `tableau/index.html` that previously hid `#menuToggle` and `.reader-sidebar`, and added **Expand All / Collapse All** (`#tbExpandAll` / `#tbCollapseAll`) group controls in Tableau's sidebar.
- **Live Scroll Headline Indicator (`HubTheme.initScrollSpy`)**:
  - Added sticky current-headline badge and scroll progress bar in both `python/index.html` and `tableau/index.html`.
  - Replaced partial `IntersectionObserver` tracking with deterministic scrollspy that highlights the active link in both directions, auto-expands parent `<details class="nav-group">` groups in Tableau, and keeps the active link visible inside the sidebar.
- **Main Menu Switcher (`data-main-menu`)**:
  - Removed cross-tool switching buttons from toolbars/footers and moved `Home / Tableau / Python` switching into the unified Main Menu dropdown (`⌂ القائمة الرئيسية ▾`) and the Side Menu top navigation block.
- **In-Page Find Tool (`HubTheme.createFindController`)**:
  - Added full Find bar (`🔍` / `Ctrl+K`) to `python/index.html` and upgraded `#readerSearch` in `tableau/index.html` with live text highlighting, match counter, `↑` / `↓` Previous/Next navigation, auto-expanding `<details>`, and `Esc` cleanup.

### Changed
- Synchronized version `1.0.004` across `index.html`, `python/index.html`, `tableau/index.html`, `package.json`, `README.md`, `CHANGELOG.md`, `assets/theme.css`, and `assets/theme.js`.

---

## [1.0.003] - 2026-12-02

### Added
- **Centralized Design System (`assets/theme.css`)**: Added shared Light and Dark theme CSS variables (`--hub-bg`, `--hub-surface`, `--hub-surface-2`, `--hub-text`, `--hub-muted`, `--hub-primary`, `--hub-accent`, `--hub-border`, typography, and radius tokens), shared `.hub-nav-pill`, `.hub-theme-toggle`, and `.hub-version-badge` styles, plus a scoped dark-mode compatibility layer for `tableau/index.html`.
- **Unified Theme Controller (`assets/theme.js`)**: Implemented pre-paint theme initialization (`peterHubTheme` in `localStorage` with OS `prefers-color-scheme` fallback), synchronized toggle button rendering (`[data-theme-toggle]`), live status notes (`[data-theme-status]`), cross-tab `storage` synchronization, OS theme change listener, and shared `HubTheme.copyText` clipboard utility.
- **Theme Toggles Across All Pages**: Added visible Light/Dark toggle controls to `index.html`, `python/index.html`, and `tableau/index.html` (both top bar and reading settings drawer).

### Fixed
- **Python File Type & Path Bidirectional Sync (`python/index.html`)**:
  - Changing the file type selector (`Excel` ↔ `CSV`) updates the filename extension (`.xlsx` ↔ `.csv` / `.xls` → `.csv`) while preserving the full directory path and base filename.
  - Editing the file path manually detects `.csv`, `.xlsx`, and `.xls` extensions and keeps `#fileTypeSelect`, `#dfVarInput`, and all generated `pd.read_excel` / `pd.read_csv` code blocks strictly synchronized.
- **Tableau Forced-Light Overrides (`tableau/index.html`)**: Removed hardcoded `data-theme="light"`, `color-scheme: light !important`, and forced light background/surface rules while preserving authentic Tableau `.tb-window` UI illustrations, screenshots, and SVG diagrams.
- **Python Interactive Simulator Safety & Mobile Layout (`python/index.html`)**:
  - Replaced dynamic `new Function(...)` execution in `runVarsLab()` with a custom safe Python-subset recursive-descent parser (`evalSafeExpr`) supporting arithmetic, comparisons, boolean operators, `print()`, `len()`, and `type()`.
  - Added `escapeHtml()` for dynamic table and bar chart rendering, `#searchEmpty` feedback when sidebar search returns zero modules, and mobile-safe non-sticky `.live-controls` below `760px`.
- **Responsive Header & Contrast Fixes**: Improved mobile top-bar spacing on `360px–640px` viewports and dark-mode contrast for cards, tables, modals, sidebars, inputs, tooltips, and footers across all pages.

### Changed
- Synchronized version `1.0.003` across `index.html`, `python/index.html`, `tableau/index.html`, `package.json`, `README.md`, and `CHANGELOG.md`.

---

## [1.0.002] - 2026-12-02

### Changed
- Internal branch synchronization (`fix/ui-theme-and-file-type-sync`) preceding the unified theme system and full UI audit.

---

## [1.0.001] - 2026-12-02

### Added
- **Python Interactive Study Guide (`python/index.html`)**: Added 13-module Python & Pandas interactive guide with live DataFrame variable sync, code copying, interactive labs, and live search.
- **Landing Hub Update (`index.html`)**: Added Python guide card alongside Tableau, top navigation links, and footer version badge (`v1.0.001`).
- **Node/Express Static Server (`server.js`)**: Configured static serving for all hub routes on port `3000`.
