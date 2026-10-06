# GradeBook Demo

Companion project for the lecture *AI-Assisted Java Development* v3.0 (used in the live demo).

A small, plain-Java class grade book. It uses only what the first three weeks covered — classes and objects,
`Map`/`List` and generics, `record`, exceptions and JUnit 5. No Spring, no database, no network, no user interface.

## Running it

Needs JDK 17 or newer. The first run downloads Maven and JUnit; after that it works offline.

```bash
./mvnw test                      # all tests (Windows: mvnw.cmd test)
./mvnw -Dtest=GradeBookTest test # one test class only
```

## Layout

```
gradebook-demo/
├── AGENTS.md                      # project instructions for an AI agent (enable in TRAE: Settings > Rules)
├── .trae/
│   ├── rules/java-rules.md        # project rules: Java constraints, always applied
│   ├── specs/gradebook/           # reference output of the /Spec workflow (reviewed by a person)
│   │   ├── spec.md                #   scope, rules R1-R6, acceptance criteria AC1-AC12
│   │   ├── tasks.md               #   tasks T1-T4, each with a check command
│   │   └── checklist.md           #   every AC mapped to a test method
│   └── documents/drop-lowest-plan.md  # reference output of /Plan (demo 2)
├── src/main/java/edu/example/gradebook/{Student.java, GradeBook.java}
├── src/test/java/edu/example/gradebook/{StudentTest.java, GradeBookTest.java}
└── docs/
    ├── demo-script.md             # instructor's demo script
    └── exercise-letter-grades.md  # classroom exercise
```

## Git checkpoints

| Tag / branch | Contents | Use |
|---|---|---|
| `00-start` | Only the pom, the rules file, AGENTS.md and the docs | Starting point for demo 1 |
| `01-spec-approved` | The reviewed spec / tasks / checklist | Reference answer for the Spec stage |
| `02-gradebook-done` | T1-T4 done, 16 tests passing | Switch here if demo 1 gets stuck |
| `03-drop-lowest-done` | Adds "drop the lowest score before averaging", 20 tests passing | Reference result of demo 2; `main` points here |
| `bug-boundary` (branch) | `>=` changed to `>` on top of 02 | Run the red test on the "Boundary Defect" slide |

```bash
git switch -c live-demo 00-start   # start the demo from a clean state
git switch --detach 02-gradebook-done
git switch bug-boundary && ./mvnw test   # expected: 1 failure, a score of 60 is reported as failing
```

## Notes

The files in `.trae/specs/` and `.trae/documents/` are reference versions edited by hand. What TRAE generates
live will differ in file names, wording and formatting; that is expected. What matters in class is whether the
content meets the quantitative requirements from the lecture.
