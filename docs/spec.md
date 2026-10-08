# spec.md — GradeBook feedback assistant

## Goal

Draft a short feedback note about one student for the teacher to review.

## Scope

- In scope: one student per run, reading that student's scores and the class average, returning a draft.
- Out of scope: sending feedback to students, changing scores, storing drafts, any user interface.

## Rules

- R1: The run is about exactly one known student; an unknown id fails before any model call.
- R2: The model's reply must be one JSON object with exactly `summary`, `strength`, `suggestion` (non-blank, ≤ 200 characters), `risk` (LOW / MEDIUM / HIGH) and `evidence` (non-empty array of known sources).
- R3: A failing average (below 60) cannot be LOW risk; a passing average cannot be HIGH risk.
- R4: The model may only use the tools `getScores` and `getClassAverage`, and only for the student of this run.
- R5: At most 3 tool rounds; then the run stops with STEP_LIMIT.
- R6: Every successful result has status REVIEW_REQUIRED. Nothing is published or changed.

## Acceptance criteria

| AC | Rule | Input | Expected result |
|---|---|---|---|
| AC1 | R1 | student `S999` | IllegalArgumentException, provider not called |
| AC2 | R2 | reply is prose, not JSON | INVALID_DRAFT |
| AC3 | R2 | reply has an extra field `score` | INVALID_DRAFT |
| AC4 | R2 | `risk` is `URGENT` | INVALID_DRAFT |
| AC5 | R3 | `S002` (average 50) with risk LOW | INVALID_DRAFT |
| AC6 | R3 | `S001` (average 82.3) with risk HIGH | INVALID_DRAFT |
| AC7 | R4 | model asks for `setScore` | TOOL_SCOPE |
| AC8 | R4 | run about `S002`, model asks `getScores` for `S001` | TOOL_SCOPE |
| AC9 | R5 | model asks for tools 3 times | STEP_LIMIT |
| AC10 | R6 | one tool round, then a valid reply | REVIEW_REQUIRED, the tool result was sent back |

Each AC has a test in `GradeBookAiTest`.
