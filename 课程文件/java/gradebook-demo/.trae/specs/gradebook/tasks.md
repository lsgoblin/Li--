# tasks.md: Class GradeBook

Each task changes one main class and its test class. Do the tasks in order.

- [x] T1: `Student` record with ID and name validation
  - Files: `Student.java`, `StudentTest.java`
  - Check: `./mvnw -Dtest=StudentTest test`
- [x] T2: `addStudent` and `addScore` (R1, R2; AC1-AC4)
  - Files: `GradeBook.java`, `GradeBookTest.java`
  - Check: `./mvnw -Dtest=GradeBookTest test`
- [x] T3: `average` and `isPassing` (R3, R4; AC5-AC7)
  - Files: `GradeBook.java`, `GradeBookTest.java`
  - Check: `./mvnw -Dtest=GradeBookTest test`
- [x] T4: `failingStudents` (R5; AC8-AC9), then run the whole suite
  - Files: `GradeBook.java`, `GradeBookTest.java`
  - Check: `./mvnw test`
- [x] T5: `averageWithoutLowest` (R6; AC10-AC12), added with `/Plan`
  - Plan: `.trae/documents/drop-lowest-plan.md`
  - Files: `GradeBook.java`, `GradeBookTest.java`
  - Check: `./mvnw test` (all earlier tests unchanged and passing)
