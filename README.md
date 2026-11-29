# Java: Basics to DSA

An interactive study site built from [docs/java-learning-plan.md](docs/java-learning-plan.md), a 26-week plan that goes from Java basics to data structures and algorithms, based on *Java: The Complete Reference, 13th Ed.*

## Run it locally

```sh
npm install
npm run dev      # http://localhost:5173
npm test         # validates all content files
npm run build    # static build in dist/
```

The site is static and deploys to GitHub Pages on every push to `main` (see [.github/workflows/deploy.yml](.github/workflows/deploy.yml)).

## Project layout

```
content/
  meta.yaml        # book, pace, weekly routine, problem targets, tutoring
  phases/          # phase-N.yaml: goal, week range, checkpoint project
  weeks/           # week-NN.yaml: chapters, concepts, exercises, problems
src/
  lib/             # content loader + validator, progress store (localStorage)
  components/      # shared UI
  pages/           # Roadmap, Phase, Week, How it works, Progress
docs/              # the source learning plan
```

### Editing content

Every concept, exercise and problem has a kebab-case `id` that must be unique across all weeks. Later stages attach lessons, resources and graders to these ids, so don't rename them once progress depends on them. Run `npm test` after editing; it reports duplicate ids, missing weeks and phase-range mistakes.

Text fields support `` `code` `` and `**bold**`.

## Stages

- [x] **Stage 1: Roadmap site.** All 26 weeks as structured content, with phase and week pages and progress tracking (export/import as JSON).
- [ ] **Stage 2: Curated resources.** Links for each concept, GeeksforGeeks first, plus a link checker in CI.
- [ ] **Stage 3: Lessons and quizzes.** Short lessons, plus "predict the output", multiple-choice and spot-the-bug quizzes graded in the browser.
- [ ] **Stage 4: Code runner.** Write and run Java in the browser. GitHub Pages is static, so this needs an in-browser JVM or an external execution service. Decided at the start of this stage.
- [ ] **Stage 5: Graded exercises.** Exercises checked against I/O tests and JUnit-style tests.
- [ ] **Stage 6: DSA practice.** Implement-it exercises with performance tests, plus problem sets.
- [ ] **Stage 7: Review loop.** Spaced re-solving, a weekly journal, a stats dashboard and checkpoint project pages.
- [ ] **Stage 8 (optional): AI code review.**
