# spec.md: Class GradeBook

Status: reviewed and approved by the instructor (reference version)

## Goal

Record students and their scores for one class, compute averages,
and list the students who are failing.

## Scope

- In scope: add students, add scores, average per student, pass check, failing list.
- Out of scope: user interface, files, databases, network, letter grades, weighting.
- Technology: plain Java 17, JUnit 5 (see `.trae/rules/java-rules.md`).

## Rules

- R1: Student IDs are unique within a grade book.
- R2: A score is an integer from 0 to 100. Scores can only be added for known students.
- R3: A score or average of 60 or more is passing.
- R4: The average is an unrounded double. A student with no scores has no average.
- R5: The failing list contains students with at least one score whose average is below 60,
  sorted by ID, and cannot be modified by the caller.
- R6 (added for demo 2): With three or more scores, `averageWithoutLowest` drops one lowest
  score before averaging. With fewer than three scores it returns the normal average.
  `average` itself does not change.

## Acceptance criteria (input -> expected result)

| AC | Rule | Input | Expected result |
|----|------|-------|-----------------|
| AC1 | R1 | add `S001` twice | second call throws `IllegalArgumentException` |
| AC2 | R2 | scores `-1`, `101` | throws `IllegalArgumentException`; nothing recorded |
| AC3 | R2 | scores `0`, `100` | accepted |
| AC4 | R2 | score for unknown ID `S999` | throws `IllegalArgumentException` |
| AC5 | R3 | `59` / `60` / `61` | false / true / true |
| AC6 | R4 | scores `80`, `91` | average `85.5` |
| AC7 | R4 | no scores | `OptionalDouble.empty()` |
| AC8 | R5 | `S002` avg 50, `S001` avg 55, `S003` avg 90, `S004` no scores | `[S001, S002]` |
| AC9 | R5 | modify the returned list | throws `UnsupportedOperationException` |
| AC10 | R6 | scores `70`, `80`, `90` | `averageWithoutLowest` is `85.0`; `average` is still `80.0` |
| AC11 | R6 | scores `70`, `80` | `averageWithoutLowest` is `75.0` (nothing dropped) |
| AC12 | R6 | scores `60`, `60`, `90` | `averageWithoutLowest` is `75.0` (only one 60 dropped) |
