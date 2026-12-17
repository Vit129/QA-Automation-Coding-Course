# Product

> Companion to [README.md](README.md) (overview & run), [DESIGN.md](DESIGN.md) (visual system), [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) (layout & tests), and [ARCHITECTURE.md](ARCHITECTURE.md) (system design, technical domain language & ADRs).

## Vision
Browser-based, no-backend, no-build-step interactive code sandbox for learning QA automation, software engineering fundamentals, and application security (AppSec / Cyber Defense) — theory, interactive code in-browser, and instant client-side validation.

## Target Users
- Self-learners and QA Engineers expanding into test automation, performance engineering, and CI/CD pipelines.
- Software Developers and QA Engineers career-switching into Cybersecurity and Application Security (AppSec), preparing for industry certifications such as **CompTIA Security+ (SY0-701)**, **ISTQB Security (CT-SEC, CT-STA, CT-STE)**, **eJPT**, and **PortSwigger Certified Web Security Practitioner (BSCP)**, as well as manual QA engineers learning non-coding security testing.
- Engineers mastering command-line mastery (CLI essentials & modern fast rust-based tools) and system architecture.

## Core Problems
- QA automation & security tutorials are usually video/text-only with no hands-on coding checkpoint.
- Setting up authentic environments per topic (Playwright, k6, Robot Framework, security scanners, SQL databases) creates friction just to practice a single concept.
- Fragmented resources: rarely does a single platform bridge test automation, database design, computer science paradigms, and deep application security defense in one cohesive curriculum.

## Core Features
- **17 Tracks (393 Interactive Lessons):**
  1. **Playwright** — TypeScript E2E automation, locators, fixtures, network mocking (33 lessons)
  2. **Robot Framework** — Keyword-driven automation & Appium patterns (18 lessons)
  3. **API Testing** — REST endpoints, assertions, auth, payload schemas (15 lessons)
  4. **Performance Testing (k6)** — Virtual users, thresholds, load/stress scenarios (12 lessons)
  5. **Database Design & SQL** — Relational algebra, normal forms (1NF-BCNF), runs real in-browser AlaSQL (18 lessons)
  6. **CLI Essentials** — Git, Vim, Unix shell pipelines & stream processing (66 lessons)
  7. **Modern CLI Tools** — Fast modern tools (`zoxide`, `fd`, `ripgrep`, `bat`, `eza`, `fzf`, `jq`) (18 lessons)
  8. **Security Testing (AppSec & Cyber Defense)** — CompTIA Security+ (SY0-701) core, STRIDE threat modeling, Cryptography, PKI, OWASP Top 10 (SQLi, XSS, IDOR, SSRF, JWT), WAF rules, DevSecOps SAST/Secret scanning, NIST incident response, plus 10 non-coding QA security lessons in Module 10 (53 lessons)
  9. **Accessibility Testing (a11y)** — `axe-core`, WCAG 2.2, ARIA attributes, keyboard navigation (13 lessons)
  10. **Visual Regression Testing** — Playwright screenshot diffing, dynamic masking, and viewport thresholds (12 lessons)
  11. **CI/CD Pipeline** — GitHub Actions YAML workflows, caching, test matrix (13 lessons)
  12. **Framework Design** — Test automation project structure, fixtures, DRY, and reporting (13 lessons)
  13. **OOP Fundamentals** — OOP principles, SOLID, design patterns (Factory, Builder, Strategy), POM, test data management, and parallel worker isolation (38 lessons)
  14. **Programming Paradigms** — Functional, imperative, declarative, and reactive programming for automation (12 lessons)
  15. **Data Structures & Algorithms** — Big-O, arrays, hash maps, queues, stacks, trees/graphs for automation (22 lessons)
  16. **Tech Builder (Agentic & Concurrency Engineering)** — Agentic engineering, resilient backends, AST dependency analysis, offline-first sync, functional architecture, and concurrency management (28 lessons)
  17. **Final Project Capstone** — Multi-phase integration project (9 lessons)
- **Per-lesson flow:** Theory block → interactive code template (`WRITE YOUR CODE HERE`) → client-side validation runner → hint → reference solution.
- **Progress saved to `localStorage`** + JSON import/export for cross-device state portability (ADR 0001).
- **Mixed Exam Mode (`exam/`)** for comprehensive assessment: defaults to MCQ mode with ISTQB CT-SEC (135 questions), ISTQB CT-STA (120 questions, K2/K3/K4 sample-exam mix), ISTQB CT-STE (120 questions, K2/K3/K4 exam mix), and CompTIA Security+ SY0-701 (270 questions), plus optional code-mode practice.
- **Zero operational overhead:** 100% static client-side app hosted on GitHub Pages.

## Out of Scope
- Remote backend runners / virtual machines / cloud user databases.
- Manual grading or proctoring services.

## Domain Terms

Product and curriculum vocabulary used across the course (see [ARCHITECTURE.md](ARCHITECTURE.md#domain-language) for technical/sandbox terms):

- **Track**: A dedicated learning syllabus covering a specific automation or QA discipline (e.g. Playwright, Robot Framework, API Testing, Performance Testing, DB Design/SQL, Security).
  _Avoid_: Course, Topic, Subject
- **Lesson**: A discrete learning unit within a track containing theory, an editable code template, in-browser validation, hints, and a reference solution.
  _Avoid_: Chapter, Lecture, Assignment

## Success Metrics
- Learner completes tracks and passes in-browser validation for each exercise with zero setup friction.
