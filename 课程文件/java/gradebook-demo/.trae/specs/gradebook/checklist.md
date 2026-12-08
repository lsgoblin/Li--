# checklist.md: Class GradeBook

Tick an item only after the named test has actually run and passed.

- [x] AC1 duplicate ID rejected: `GradeBookTest.rejectsDuplicateStudentId`
- [x] AC2 out-of-range scores rejected and not recorded: `GradeBookTest.rejectsOutOfRangeScore`
- [x] AC3 0 and 100 accepted: `GradeBookTest.acceptsBoundaryScores`
- [x] AC4 unknown student rejected: `GradeBookTest.rejectsScoreForUnknownStudent`
- [x] AC5 59 / 60 / 61 pass check: `GradeBookTest.passMarkBoundary`
- [x] AC6 average 85.5: `GradeBookTest.averageIsNotRounded`
- [x] AC7 no scores gives empty average: `GradeBookTest.averageIsEmptyWithoutScores`
- [x] AC8 failing list sorted by ID: `GradeBookTest.failingStudentsSortedById`
- [x] AC9 failing list is read-only: `GradeBookTest.failingStudentsIsUnmodifiable`
- [x] AC10 drop one lowest of three: `GradeBookTest.dropsLowestWithThreeScores`
- [x] AC11 fewer than three, nothing dropped: `GradeBookTest.keepsAllWithTwoScores`
- [x] AC12 only one lowest dropped: `GradeBookTest.dropsOnlyOneLowest`
- [x] Whole suite: `./mvnw test` reports 0 failures and 0 errors
