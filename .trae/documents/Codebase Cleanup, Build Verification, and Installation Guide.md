**Findings Summary**

* Debug output present across multiple files (README examples, `vite.config.ts`, `src/*`, `scripts/*`, backend examples, demos). No `debugger`, `TODO`, or `FIXME` markers found.

* Demo mock file `demo/mock-data.json` remains but is unused.

* Dist contains minified JS (`widget.min.js` / `meili-search-widget.min.js`) but CSS is not minified (only `*.css`).

* Documentation exists in `meili-search-widget/README.md`, but you requested a new root-level Installation Guide.

**Cleanup Plan**

1. Remove debug logs and temporary comments

* Source: `meili-search-widget/src/**` (widget.js, shared/search-service.ts, vanilla/react entry files): remove `console.log/warn` except necessary `error` logging; convert remaining diagnostics to a minimal internal logger disabled in production (tree‑shakable guard).

* Build config: `vite.config.ts` remove post‑build `console.log` lines.

* Scripts: `scripts/*.js` remove verbose logs or guard behind `--verbose` flag.

* Examples/demos: keep README code blocks but replace `console.log` with comments; purge logs from demo/example HTML/JS.

1. Remove unused files

* Delete `demo/mock-data.json` (unused) and any obsolete mock pages (`mock-demo.html`, `mock-meilisearch.js`, test-only HTML like `test-icon-position.html`) not part of deliverables.

* Keep example apps under `examples/` but sanitize logs.

1. Dependency hygiene

* Enable ESLint rule `no-console` for `src/` and `scripts/` with allow `console.error`.

* Run lints, fix unused variables imports.

**Build Verification & Improvements**
4\) Ensure distributables

* Confirm `dist/widget.min.js` and `dist/meili-search-widget.min.js` exist and are optimized (source map optional).

* Add CSS minification in build (Vite config + `csso`/`lightningcss` or `vite-plugin-cssnano`) to produce `dist/widget.min.css` and/or minify existing CSS outputs.

* Ensure both final files reside under `meili-search-widget/dist`.

**Installation Guide (root README.md)**
5\) Write a concise English Installation Guide including:

* System Requirements

* Installation Steps (CDN and local)

* Configuration (data attributes and programmatic options)

* Basic Usage Examples (Vanilla/React)

* FAQ with plain explanations of terms

**Validation**
6\) Rebuild and verify:

* Run `npm run build` in `meili-search-widget`.

* Check bundle sizes and presence of minified CSS/JS.

* Quick smoke test by opening demo.

If you approve, I will:

* Apply the code cleanup edits

* Add CSS minification to the build

* Remove unused mock files

* Create root‑level `README.md` Installation Guide

* Rebuild and verify `dist`

