# AGENTS.md

This is a teaching project for a Java course. It is a plain local Java program:
a class grade book that stores students and their scores.

## Build and test

- Run all tests: `./mvnw test` (Windows: `mvnw.cmd test`)
- Run one test class: `./mvnw -Dtest=GradeBookTest test`

## Java constraints

- JDK 17, Maven, JUnit 5 only. Do not add other dependencies.
- Plain local Java: no Spring, database, network, file I/O, or GUI.
- Package: `edu.example.gradebook`. One public class per file.
- Use records for immutable data. Declare fields as `List`/`Map`, never raw types.
- Never return internal mutable collections; return `List.copyOf(...)`.
- Invalid arguments throw `IllegalArgumentException` with a clear message.

## Working rules for agents

- Read `.trae/specs/gradebook/spec.md` before changing behavior.
- Change only the files listed in the current task.
- Never delete tests or weaken existing assertions to make a build pass.
- After changes run `./mvnw test` and report the actual output.
  If you could not run a check, say so.
