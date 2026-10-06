# Instructor demo script (about 30 minutes)

Companion to slide 26 of the v3.0 deck, "Live Demo in TRAE". Students watch; they do not take part.

TRAE's menus change between releases. The names below follow the official documentation as of October 2026 —
check them against the installed version during the rehearsal.

---

## Before class (do this at the rehearsal)

- [ ] TRAE is signed in, the agent works, and there is enough credit; the network is stable (keep a phone hotspot as a backup).
- [ ] `java -version` in the terminal shows 17 or newer.
- [ ] Run `./mvnw test` once in the project so Maven and JUnit are downloaded locally; the classroom then works offline.
- [ ] Settings > Rules > Import settings: turn on "Include AGENTS.md in the context".
- [ ] Editor font >= 20, terminal font >= 18; close unrelated panels, split the editor and terminal left/right.
- [ ] `git switch -c live-demo 00-start` for a clean starting point (only the pom, the rules file and the docs).
- [ ] Put the three prompts below in a text file and paste them during the demo, so no typing mistakes.
- [ ] During the rehearsal take 4 screenshots and replace the text backups in appendix A1-A4 of the deck.

---

## Demo 1: build from scratch (/Spec, about 18 minutes)

| Step | Time | Action | Talking point |
|---|---|---|---|
| 1 | 2 min | Open the project and expand the tree: `pom.xml`, `AGENTS.md`, `.trae/rules/java-rules.md` | The rules file holds long-lived Java constraints; slides 9 and 16 |
| 2 | 1 min | Open the chat panel, pick the agent (not Chat), type `/Spec` | The built-in Chat agent cannot use the Spec or Plan workflows |
| 3 | 1 min | Paste prompt 1 | One-sentence request plus "do not write code yet" |
| 4 | 4 min | Open `.trae/specs/<task name>/` and read `spec.md`, `tasks.md`, `checklist.md` in turn | Against slide 14: 3-7 rules? Every AC with concrete values? Does it settle whether 60 is passing? |
| 5 | 3 min | **Edit spec.md live**: if the boundary is missing, add "R3: 60 or more is passing" and "59 / 60 / 61 -> false / true / true" by hand | This is the Spec exit gate: a person approves before anything else happens |
| 6 | 5 min | Approve and run; watch the agent work through the tasks as `tasks.md` and `checklist.md` update | It may ask for confirmation before running a command; check that it only touches the files the task lists |
| 7 | 2 min | Run `./mvnw test` in the terminal; open source control and read the diff | "A command is a plan; its output is the evidence." Look for scope creep: a new dependency? Tests changed? |

**Prompt 1 (/Spec)**

```
Write a class grade book (GradeBook): add students, record scores, compute an average,
and list the students who are failing.
Plain Java 17 and JUnit 5, following the project rules.
First produce only spec, tasks and a checklist. Do not write code yet.
Give every acceptance criterion a concrete input value and expected result, including boundary values.
```

**Fallback**: if the agent stalls for more than 2 minutes, or the output is clearly off, do not retry in front of the class:

```bash
git stash -u
git switch --detach 02-gradebook-done
./mvnw test        # expected: Tests run: 16, Failures: 0
```

Then continue with the reference version in `.trae/specs/gradebook/`, or turn to appendix A1-A3.

---

## Demo 2: add to existing code (/Plan, about 10 minutes)

Starting point: whatever demo 1 produced, or `02-gradebook-done`.

| Step | Time | Action | Talking point |
|---|---|---|---|
| 1 | 1 min | Type `/Plan` and paste prompt 2 | A clear, small change goes through Plan; it does not need the full Spec workflow |
| 2 | 3 min | Open the plan document under `.trae/documents/` | Check: is it a new method rather than a change to `average`? Does it list 70/80/90, 70/80, 60/60/90? |
| 3 | 4 min | Approve, run it, then `./mvnw test` | The 16 earlier tests must still pass, and so must the new ones |
| 4 | 2 min | Read the diff | Only spec, GradeBook and GradeBookTest changed |

**Prompt 2 (/Plan)**

```
New rule: when a student has three or more scores, drop one lowest score before averaging;
with fewer than three, keep the normal average.
Add a method that does this. Do not change the behaviour of the existing average, and do not edit existing tests.
Give me the plan first, listing the files to change and the test cases to add (with concrete scores).
```

**Fallback**: `git switch --detach 03-drop-lowest-done` gives `Tests run: 20, Failures: 0`; the reference plan is in `.trae/documents/drop-lowest-plan.md`.

---

## Extra (about 2 minutes), to go with slide 28

```bash
git switch bug-boundary
./mvnw test
# expected: GradeBookTest.passMarkBoundary ... expected: <true> but was: <false>
```

Talking point: `score > 60` makes a score of exactly 60 fail, so the second parameterised case (60, true) fails.

**Prompt 3 (optional, the repair)**

```
GradeBookTest.passMarkBoundary fails at 60. The test output is above.
Rule R3 says 60 or more is passing. Make the smallest fix; do not change the test.
Then run ./mvnw test and report the actual result.
```

---

## After the demo

`git switch main`, then return to slide 27 of the deck.
