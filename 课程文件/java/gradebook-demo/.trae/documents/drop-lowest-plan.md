# Plan: drop the lowest score before averaging

Status: reviewed and approved by the instructor (reference version)

## Request

With three or more scores, drop one lowest score before averaging.
With fewer than three scores, use the normal average. Do not change `average`.

## Changes

1. `spec.md`: add rule R6 and AC10-AC12.
2. `GradeBook.java`: add `public OptionalDouble averageWithoutLowest(String studentId)`.
   - Unknown ID throws `IllegalArgumentException` (same as `average`).
   - Fewer than three scores: return `average(studentId)`.
   - Otherwise: (sum - one lowest score) / (count - 1).
3. `GradeBookTest.java`: add tests for AC10-AC12. Existing tests stay unchanged.

## Checks

- `./mvnw -Dtest=GradeBookTest test`
- `./mvnw test`: all earlier tests still pass.
