---
alwaysApply: true
---
# Java constraints for this project

- JDK 17, Maven, JUnit 5 only. Do not add other dependencies.
- Plain local Java: no Spring, database, network, file I/O, or GUI.
- Package: edu.example.gradebook. One public class per file.
- Use records for immutable data. Declare fields as List/Map, never raw types.
- Never return internal mutable collections; return List.copyOf(...).
- Invalid arguments throw IllegalArgumentException with a clear message.
- Change only the files listed in the current task.
- Never delete tests or weaken existing assertions.
- After changes run `./mvnw test` and report the actual output.
