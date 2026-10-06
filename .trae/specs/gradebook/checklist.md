# checklist.md: Class GradeBook

Tick an item only after the named test has actually run and passed.

- [ ] AC1 duplicate ID rejected: `GradeBookTest.rejectsDuplicateStudentId`
- [ ] AC2 out-of-range scores rejected and not recorded: `GradeBookTest.rejectsOutOfRangeScore`
- [ ] AC3 0 and 100 accepted: `GradeBookTest.acceptsBoundaryScores`
- [ ] AC4 unknown student rejected: `GradeBookTest.rejectsScoreForUnknownStudent`
- [ ] AC5 59 / 60 / 61 pass check: `GradeBookTest.passMarkBoundary`
- [ ] AC6 average 85.5: `GradeBookTest.averageIsNotRounded`
- [ ] AC7 no scores gives empty average: `GradeBookTest.averageIsEmptyWithoutScores`
- [ ] AC8 failing list sorted by ID: `GradeBookTest.failingStudentsSortedById`
- [ ] AC9 failing list is read-only: `GradeBookTest.failingStudentsIsUnmodifiable`
- [ ] Whole suite: `./mvnw test` reports 0 failures and 0 errors
