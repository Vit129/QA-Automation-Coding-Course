# QA Automation Coding Course — System Architecture

> Status: **active**. Companion to [README.md](README.md) (overview & run), [PRODUCT.md](PRODUCT.md) (vision, features & learning terms), [DESIGN.md](DESIGN.md) (UI styles), and [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) (folder layout, role-to-path map, entry points & test commands).

## Constraints

- **No backend, no database:** Completely static client-side application. Zero operational cost.
- **Zero build step:** Pure HTML, CSS, and Vanilla JavaScript. Works immediately when opening [index.html](index.html) locally or on GitHub Pages.
- **Offline compatibility:** Runs standalone in the browser without active internet connection once loaded.
- **Privacy by default:** User progress never leaves the learner's browser unless explicitly exported to a local JSON file.

## Stack & Components

| Component | Technology | Rationale |
|---|---|---|
| **Frontend Core** | Vanilla HTML5 / CSS3 / ES Modules | Eliminates build tooling, bundler churn, and dependency vulnerabilities. |
| **In-Browser Database** | AlaSQL | Executes genuine relational SQL and normalization challenges directly in browser memory without a SQLite/PostgreSQL server. |
| **Code Validation** | Client-side assertion runner | Evaluates learner output in real time against challenge expectations with zero latency. |
| **State Persistence** | `localStorage` + File System Access API | Automatic local save per lesson; manual JSON export/import for multi-device sync (see [ADR 0001](docs/adr/0001-cross-device-progress-sync.md)). |
| **Hosting & CI/CD** | GitHub Pages | GitHub Pages deploys on published releases or explicit `workflow_dispatch`; pushes to `main` run tests without publishing the site. |

## Repository Structure

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for the complete folder tree, role-to-path mapping, structural deviations (including per-track copies synced via `shared/sync-engine.sh`), entry points, and test run commands.

## Track Structure Pattern

Each track adheres to a consistent tripartite structure:
1. **Theory Block:** Explains the testing pattern, common failure modes, and best practices.
2. **Interactive Workspace:** Pre-populated code editor with `WRITE YOUR CODE HERE` checkpoints.
3. **Execution & Feedback:** Immediate validation against unit test assertions with progressive hint and reference solution disclosure.

## Domain Language

Technical and sandbox vocabulary used across the codebase (see [PRODUCT.md](PRODUCT.md#domain-terms) for `Track` and `Lesson`):

- **Sandbox**: The client-side in-browser editor and execution environment validating code without a remote server or container.
  _Avoid_: Remote runner, Virtual machine, Docker container
- **Validator**: In-browser JavaScript assertion engine that evaluates the learner's code output or state against pass/fail criteria.
  _Avoid_: Backend grader, CI runner
- **Progress Sync**: Exporting and importing learner progress as a JSON file via browser file APIs to move state across devices.
  _Avoid_: Cloud account, Remote sync, User profile
- **Code Template**: Pre-populated starter code containing a `WRITE YOUR CODE HERE` marker that the learner edits to solve the challenge.
  _Avoid_: Boilerplate, Starter repo

## Testing & Invariants

Node.js unit/guard checks (`npm test` / `npm run release:check`) run without a browser, and browser E2E smoke tests run via Playwright (`npm run e2e` against `dist/`; see [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md#test-locations--run-commands) for paths and commands):

- **Lesson validation invariant (`tests/selftest.mjs`):** For every lesson across all 17 tracks, `lesson.validate(lesson.solution, ...)` must pass without throwing, and `lesson.validate(lesson.template, ...)` must throw so unfilled `WRITE YOUR CODE HERE` templates never pass silently.
- **Browser E2E smoke (`tests/web-testing/`):** Verifies live DOM flow in headless Chromium across `index.html`, track sandbox validation (template fail then solution pass), and `exam/index.html` MCQ submission.
- **Anti-gameable validator guards (`tests/test-normal-forms.mjs`, `tests/test-complexity-lessons.mjs`, `tests/test-case-sensitivity-guard.mjs`):** Targeted regression suites assert that plausible-looking wrong or shortcut answers are rejected by track validators.
- **Editor & exam integration (`tests/test-editor-*.mjs`, `tests/test-exam-editor-wiring.mjs`, `tests/test-mcq-exam.mjs`):** Verifies script load order, highlight overlay sync after programmatic textarea mutations, auto-close pairs, autocomplete, and structural integrity of the 4 MCQ question banks.
- **Legacy migration & release parity (`tests/test-security-legacy-migration.mjs`, `scripts/check-version.mjs`, `tests/release-version.test.mjs`, `tests/ship-main-guard.test.mjs`):** Guards one-time `localStorage` starter-code resets and ensures `package.json`, `version.json`, `index.html`, and `CHANGELOG.md` stay synchronized before release.

## Decisions & ADRs

Architectural decisions are recorded under [`docs/adr/`](docs/adr/):
- [ADR 0001: Cross-Device Progress Sync via File Export/Import Instead of CloudKit/OAuth](docs/adr/0001-cross-device-progress-sync.md)
