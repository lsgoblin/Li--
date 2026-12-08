# spec.md — GradeBook feedback assistant (lecture 2, v3.0)

## Goal

Draft a short feedback note about one student for the teacher to review, pointing the student to
the right part of the course notes. The teacher may ask for changes.

## Scope

- In scope: one student per session; the student's scores by exercise; searching the course notes
  (keyword, vector and hybrid search); follow-up requests from the teacher; drafting a whole class in parallel.
- Out of scope: sending feedback to students, changing scores, storing drafts, any user interface, a vector database.

## Rules

- R1: A session is about exactly one known student; an unknown id fails before any model call.
- R2: Before the first call, Java sends the scores by exercise topic, the average, the pass mark, and the
  2 passages that hybrid search finds for the weakest topic, each with its id.
- R3: The model's reply must be one JSON object with exactly `summary`, `strength`, `suggestion`
  (non-blank, ≤ 200 characters), `risk` (LOW / MEDIUM / HIGH) and `evidence` (non-empty array of strings).
- R4: Ground truth is the GradeBook. Average below 60: risk MEDIUM or HIGH. Average 60 or more: LOW or MEDIUM.
- R5: Every evidence entry is `gradebook` or the id of a passage Java sent in this session.
- R6: The model may only use `searchNotes(query)` (query 1–100 characters) and `getClassAverage()`. Both only read.
- R7: At most 3 tool rounds per answer; then the run stops with STEP_LIMIT.
- R8: A follow-up resends the whole conversation. Above 3,000 characters, the oldest whole exchanges are
  dropped; the system rules and the student context are kept, and a tool result is never separated from
  its request. A new session starts with no earlier messages.
- R9: A class is drafted on a pool of at most 4 threads; Java waits a bounded time for each student,
  reports TIMEOUT for a slow one, and the others still finish.
- R10: Every successful result has status REVIEW_REQUIRED. Nothing is published or changed.

## Retrieval

| Step | Class | How |
|---|---|---|
| Chunk | `CourseNotes` | one passage per `## id | title` heading in `course-notes.md` |
| Keyword | `KeywordIndex` | inverted index, BM25 (k1 = 1.2, b = 0.75) |
| Vector | `EmbeddingModel`, `VectorIndex` | cosine similarity; offline `ToyEmbeddingModel`, or a real model via `EMBEDDING_API_KEY` |
| Fuse | `HybridRetriever` | Reciprocal Rank Fusion: Σ 1 / (60 + rank), top 10 from each search |

## Acceptance criteria

| AC | Rule | Input | Expected result |
|---|---|---|---|
| AC1 | R1 | student `S999` | IllegalArgumentException, provider not called |
| AC2 | R2 | Bob (45, 55, 50) | context contains `E1 Maps 45`, `(failing)` and `[maps-1]` |
| AC3 | R3 | reply is prose, not JSON | INVALID_DRAFT |
| AC4 | R3 | reply has an extra field `score` | INVALID_DRAFT |
| AC5 | R3 | `risk` is `URGENT` | INVALID_DRAFT |
| AC6 | R4 | Bob (average 50) with risk LOW | INVALID_DRAFT |
| AC7 | R4 | Alice (average 82.3) with risk HIGH | INVALID_DRAFT |
| AC8 | R5 | evidence `maps-9` (does not exist) or `junit-1` (never sent) | INVALID_DRAFT |
| AC9 | R6 | model asks for `setScore` | TOOL_SCOPE |
| AC10 | R6 | `searchNotes` with a blank query | TOOL_SCOPE |
| AC11 | R7 | model asks for tools 3 times | STEP_LIMIT |
| AC12 | R8 | a follow-up | the second call carries the rules, the context and the first draft |
| AC13 | R8 | 25 long revisions | what is sent stays ≤ 3,000 characters; rules and context kept |
| AC14 | R9 | one student's call never returns | that student TIMEOUT, the others REVIEW_REQUIRED |
| AC15 | R10 | `searchNotes`, then a valid reply citing the passage found | REVIEW_REQUIRED |
| AC16 | — | `dictionary lookup` / `ConcurrentModificationException` | keyword misses the first, vector misses the second, hybrid gets both |

Each AC has a test in `GradeBookAiTest`, `SessionTest`, `ClassDrafterTest` or `RetrievalTest`.
