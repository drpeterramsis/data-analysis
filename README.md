# Dr. Peter Ramsis — Learning Hub

Static GitHub Pages website.

- `index.html`: bilingual landing page (Arabic default)
- `tableau/index.html`: complete Tableau study guide, Arabic explanations with English Tableau terminology, English chapter labels, and actual Tableau screenshots from the lecture slides

## Deploy
Upload the **contents** of this directory to the repository root. Then GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

Landing: `https://drpeterramsis.github.io/data-anlysis/`
Tableau: `https://drpeterramsis.github.io/data-anlysis/tableau/`

## Important
The Tableau guide is not a fully translated English textbook: the original detailed lessons are Arabic; English mode adds English navigation and labels. Some educational drawings are recreations, not screenshots; actual Tableau screenshots are explicitly labeled.

---

## Update History

### v1.0.001 (2026-12-02)
- **Added Python Interactive Guide (`python/index.html`)**: Integrated the Python Data Analysis Interactive Step-by-Step Guide (13 modules covering Anaconda/Jupyter, Python basics, conditionals, data structures, Pandas Series/DataFrame, Get Data & Inspection, Filtering, Cleaning, Dates, GroupBy & Pivot Tables, `pd.merge`, Charts & Combo Charts, and the End-to-End Pipeline) with live variable synchronization, one-click code copy (with iframe fallback), interactive sandboxes, and hub navigation links (`Home` & `Tableau`).
- **Updated Landing Hub (`index.html`)**: Added the **Python** guide card alongside **Tableau** (while preserving the existing layout, bilingual AR/EN toggle, font-size controls, and Coming Soon placeholder), added quick top-bar tool links, and added the version badge (`v1.0.002`) in the footer.
- **Preserved Tableau Guide (`tableau/index.html`)**: Kept all existing structure, lessons, and formatting unchanged, and added `v1.0.002` to the footer.
- **Server & Documentation**: Added descriptive comments across `index.html`, `python/index.html`, and `server.js` for future maintenance.

**Current Version:** `1.0.002`

### v1.0.002 (2026-12-02)
- **Unified Theme System (in progress):** Added the shared light/dark theme controller and stylesheet to the Landing Hub and Python guide. Tableau integration remains to be completed because its single HTML file exceeds the current GitHub editing connection's payload limit.
- **Python File Type Sync:** Fixed Excel/CSV selection so changing format updates the file extension and generated `pd.read_excel` / `pd.read_csv` examples. Editing a recognized extension updates the selector.
- **UI Controls:** Added accessible theme toggles to the Landing Hub and Python guide.
