# QA Automation Coding Course — Project Structure

> Companion to [README.md](README.md) (overview & run), [PRODUCT.md](PRODUCT.md) (vision, tracks & product terms), [DESIGN.md](DESIGN.md) (visual system), and [ARCHITECTURE.md](ARCHITECTURE.md) (system design, domain language, testing invariants & ADRs).

## Repository Tree

```text
/
├── index.html                  # Course portal landing page (main entry point)
├── certificate_preview.html    # Printable completion certificate preview
├── version.json                # Release tag & integer build number for update-check banner
├── package.json                # Dev-only scripts (test, dev, build, preview, release:check, ship)
├── Makefile                    # Convenience wrappers (start, dev, preview, test, build, release-check)
├── AGENTS.md                   # Agent workspace, test & release instructions
├── README.md                   # Overview, track summary, and quick start
├── PRODUCT.md                  # Product vision, 17 tracks, core features, and learning terms
├── DESIGN.md                   # Dark-theme design system and visual conventions
├── PROJECT_STRUCTURE.md        # Folder layout, role-to-path map, entry points, and tests (this file)
├── ARCHITECTURE.md             # Technical constraints, stack, domain language, invariants, ADRs
├── assets/                     # Track logos and shared SVG assets
├── shared/                     # Canonical client-side engine, exam engine, highlight, autocomplete, sync script
│   ├── engine.js
│   ├── exam-engine.js
│   ├── editor-autocomplete.js
│   ├── editor-enhancements.js
│   ├── editor-highlight.js
│   ├── gamification.js
│   └── sync-engine.sh          # Copies 5 shared JS files into every track directory
├── exam/                       # Mixed Mock Exam mode (MCQ default + optional code practice)
│   ├── index.html
│   ├── mcq-logic.js
│   ├── istqb-ctsec-mcq.js      # 135 questions
│   ├── istqb-ctsta-mcq.js      # 120 questions
│   ├── istqb-ctste-mcq.js      # 120 questions
│   └── security-plus-mcq.js    # 270 questions
├── docs/
│   ├── adr/                    # Architectural Decision Records (e.g. 0001-cross-device-progress-sync.md)
│   ├── agents/                 # Agent skill references (domain.md, issue-tracker.md, triage-labels.md)
│   └── plans/                  # Historical roadmap & feature plans
├── scripts/                    # Build, version parity check, release & GitHub Pages verification scripts
│   ├── build.mjs               # Copies static site assets and all 17 tracks into dist/
│   ├── check-version.mjs       # Verifies package.json, version.json, index.html, CHANGELOG.md parity
│   ├── set-release-version.mjs
│   ├── release.sh
│   ├── release-cycle.sh
│   └── verify-pages-deploy.sh
├── playwright.config.mjs       # Playwright headless Chromium config (serves dist/ via webServer)
├── tests/                      # Node.js test suites & Playwright web E2E
│   ├── selftest.mjs            # Lesson solution-pass / template-fail harness (17/17 tracks)
│   ├── test-*.mjs / *.test.mjs # Editor, exam, SQL normal forms, DSA, migration, release & ship guards
│   └── web-testing/            # Playwright smoke suite (pages/, fixtures/, helpers/, tests-web/)
└── <Track>/                    # 17 self-contained track directories (e.g. Playwright/, DB-Design-SQL/, ...)
    ├── index.html              # Track entry page
    ├── course.js               # Lesson definitions, templates, hints, solutions, validators (LESSONS)
    ├── style.css               # Track stylesheet (dark theme + per-track accent variables)
    ├── engine.js               # Synced copy from shared/engine.js
    ├── editor-autocomplete.js  # Synced copy from shared/editor-autocomplete.js
    ├── editor-enhancements.js  # Synced copy from shared/editor-enhancements.js
    ├── editor-highlight.js     # Synced copy from shared/editor-highlight.js
    └── gamification.js         # Synced copy from shared/gamification.js
```

Track directories (17): `Playwright/`, `Robot-Framework/`, `API-Testing/`, `Performance-Testing/`, `DB-Design-SQL/`, `CLI-Essentials/`, `Modern-CLI-Tools/`, `Security-Testing/`, `Accessibility-Testing/`, `Visual-Regression-Testing/`, `CI-CD-Pipeline/`, `Framework-Design/`, `OOP-Fundamentals/`, `Programming-Paradigms/`, `Data-Structures-Algorithms/`, `Tech-Builder/`, `Final-Project/`.

## Role to path

| Role | Path(s) | Notes |
|---|---|---|
| Portal & certificate UI | `index.html`, `certificate_preview.html`, `assets/` | Root landing page links all 17 tracks and `exam/`; checks `version.json`. |
| Track curriculum & sandbox | `<Track>/index.html`, `<Track>/course.js`, `<Track>/style.css` | Each track defines `LESSONS` in `course.js` and its own accent palette in `style.css`. |
| Shared sandbox & editor core | `shared/engine.js`, `shared/editor-*.js`, `shared/gamification.js`, `shared/sync-engine.sh` | Canonical source; edit here and run `bash shared/sync-engine.sh` to propagate to tracks. |
| Mixed Mock Exam | `exam/index.html`, `exam/mcq-logic.js`, `exam/*-mcq.js`, `shared/exam-engine.js` | Defaults to MCQ mode across 4 banks; also supports code-mode practice. |
| Living docs & ADRs | `README.md`, `PRODUCT.md`, `DESIGN.md`, `PROJECT_STRUCTURE.md`, `ARCHITECTURE.md`, `docs/adr/` | 4+1 living documentation model plus numbered ADRs. |
| Static build & release tooling | `scripts/build.mjs`, `scripts/check-version.mjs`, `scripts/release*.sh`, `package.json`, `Makefile`, `version.json` | Dev-only tooling; outputs production static bundle to `dist/`. |
| Automated tests | `tests/selftest.mjs`, `tests/test-*.mjs`, `tests/*.test.mjs`, `tests/web-testing/` | Node `vm` + `node:test` suites (17/17 tracks) and Playwright E2E smoke suite |

## Structure deviations

- **Synced script copies inside every track (`<Track>/{engine,editor-*,gamification}.js`):** WebKit `file://` sandboxing blocks parent-directory `<script src="../shared/...">` imports when learners open HTML files directly from disk. Each track keeps same-directory copies generated by `shared/sync-engine.sh`. Always edit `shared/` and re-run `bash shared/sync-engine.sh`.
- **Track-specific extra docs (`Security-Testing/README.md`):** `Security-Testing/` includes a track-level `README.md`, whereas the other 16 track directories contain only the core HTML/CSS/JS files.
- **Build & dependency directories (`dist/`, `node_modules/`):** Created locally by `npm run build` and `npm ci` (needed by `DB-Design-SQL` `alasql` tests and Playwright). Not required by learners opening the static site.

## Entry Points

- **Main course portal:** [`index.html`](index.html) (open directly via `file://` or serve at `http://127.0.0.1:8000` via `npm start` / `make start`).
- **Track sandbox:** `<Track>/index.html` (e.g., [`Playwright/index.html`](Playwright/index.html)).
- **Mixed Mock Exam:** [`exam/index.html`](exam/index.html).
- **Certificate preview:** [`certificate_preview.html`](certificate_preview.html).
- **Production preview server:** `npm run preview` (builds into `dist/` and serves on `http://127.0.0.1:4173`).

## Test Locations & Run Commands

Unit tests live in `tests/*.mjs` and browser E2E smoke tests live in `tests/web-testing/` (`pages/`, `fixtures/`, `helpers/`, `tests-web/`):

| Scope | Location | Command |
|---|---|---|
| Full unit test suite (all `tests/*.mjs`) | `tests/` | `npm test` (or `make test`) |
| Lesson solution/template harness (17/17 tracks) | `tests/selftest.mjs` | `node tests/selftest.mjs` |
| Editor, highlight, wiring & MCQ tests | `tests/test-*.mjs` | `node tests/test-mcq-exam.mjs` (or any individual `tests/*.mjs`) |
| Release metadata & ship guard tests | `tests/release-version.test.mjs`, `tests/ship-main-guard.test.mjs` | `node tests/release-version.test.mjs` |
| Playwright E2E smoke suite | `tests/web-testing/`, `playwright.config.mjs` | `npm run e2e` |
| Release gate (version parity + tests + static build) | `scripts/check-version.mjs`, `tests/`, `scripts/build.mjs` | `npm run release:check` (or `make release-check`) |
