# QA Automation Coding Course

Browser-based code sandbox course for learning QA automation. No backend; the static build copies the course into `dist/` for isolated preview and Pages packaging.

## Tracks

- **Playwright** — TypeScript end-to-end testing
- **Robot-Framework** — keyword-driven automation
- **API-Testing** — API test scenarios
- **Performance-Testing** — k6 load testing
- **DB-Design-SQL** — SQL + database design, Normal Forms (1NF-BCNF), runs real queries in-browser via AlaSQL
- **CLI-Essentials** — Git, Vim & Unix cheat sheet
- **Modern-CLI-Tools** — zoxide, fd, ripgrep, bat, eza, fzf, jq (Modern fast CLI productivity)
- **Security-Testing** — AppSec & Cyber Defense: CompTIA Security+ (SY0-701) core, STRIDE, cryptography, PKI, OWASP Top 10 (SQLi, XSS, IDOR, SSRF, JWT), WAF, DevSecOps, Incident Response, plus 10 non-coding QA security lessons (Module 10)
- **Accessibility-Testing** — axe-core, ARIA, keyboard navigation
- **Visual-Regression-Testing** — Playwright screenshot diffing
- **CI-CD-Pipeline** — GitHub Actions YAML
- **Framework-Design** — test automation project structure (fixtures, DRY, reporting)
- **OOP-Fundamentals** — OOP concepts & design patterns in TypeScript/JavaScript
- **Programming-Paradigms** — functional, imperative, declarative & reactive programming for automation
- **Data-Structures-Algorithms** — Big-O, hash tables, stacks/queues, trees/graphs, sorting, DP — intro CS fundamentals framed around QA scenarios
- **Tech-Builder** — Become a Tech Builder (Agentic Engineering): System architecture, resilient backends, AST dependency analysis, offline-first sync, and shift-left security
- **Final-Project** — Capstone project integrating full-cycle automation and engineering practices

Each track is a static HTML/CSS/JS page: theory → code template (`WRITE YOUR CODE HERE`) → validation → hint → solution. Progress saves to `localStorage`.

A **Mixed Mock Exam** (`exam/`) is also included: MCQ mode (default) with practice banks for ISTQB CT-SEC (135 questions), ISTQB CT-STA (120 questions), ISTQB CT-STE (120 questions), and CompTIA Security+ SY0-701 (270 questions), plus optional code-mode practice.

## Run

`npm start` / `make start` serves the source on loopback at port 8000. `npm run preview` builds and serves the production copy on loopback at port 4173. Run `npm run release:check` before publishing; it verifies semver/build parity, runs every lesson test, and builds the static site. There is no CI: the release script runs this gate on your machine. `npm run ship -- "<message>" <patch|minor|major|skip>` runs the delivery cycle, including a PR merge and deployment; stage only the intended files first. The release script synchronizes `package.json`, `version.json`, the update-check build number, and the changelog, then runs the gate on the committed candidate before tag/push.

Two ways to use this course:

- **Always up to date, no git needed:** open **https://vit129.github.io/QA-Automation-Coding-Course/** — the release script deploys it from this machine to the `gh-pages` branch; `npm run deploy` publishes the current `main` without a release.
- **Offline / local copy:** `git clone` the repo and open `index.html` directly. This is read-only for learning — no need to push anything back. The landing page checks `version.json` against this repo on load and shows a banner if your clone is behind; run `git pull origin main` to catch up.

## Documentation

This repository uses the 4+1 living documentation model:
- **[PRODUCT.md](PRODUCT.md)** — Vision, target users, 17 tracks, core features, and learning terms (`Track`, `Lesson`)
- **[DESIGN.md](DESIGN.md)** — Dark-theme design tokens, typography, and component conventions
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** — Repository tree, role-to-path map, entry points, deviations, and test commands
- **[ARCHITECTURE.md](ARCHITECTURE.md)** — Technical constraints, stack, domain language (`Sandbox`, `Validator`, `Progress Sync`, `Code Template`), testing invariants, and [ADRs](docs/adr/)

## License

MIT — see [LICENSE](./LICENSE).
