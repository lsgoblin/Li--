# Classroom exercise: letter grades

New rule: turn an average into a letter grade.

| Average | Grade |
|---|---|
| 90-100 | A |
| 80-89.99… | B |
| 70-79.99… | C |
| 60-69.99… | D |
| 0-59.99… | F |

## What to write

1. One rule (R7) and at least 5 acceptance criteria. Give a concrete input and expected output for each,
   and include the boundary values, for example `89.9 → B`, `90 → A`, `59.9 → F`, `60 → D`.
2. One request to the AI, containing Goal / Context / Scope / Check:
   - Goal: the behaviour to implement;
   - Context: which files it should read (spec.md, GradeBook.java, the rules file);
   - Scope: which files may change and what must not (for example `average` and `isPassing` must keep their behaviour);
   - Check: which tests and which command prove it is done.

## One way to do it (read after class)

An `enum LetterGrade { A, B, C, D, F }` and a static method `LetterGrade.of(double average)`.
Input outside 0-100 should throw `IllegalArgumentException`.
