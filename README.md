# GradeBook AI

Lecture 2 of *AI-Assisted Java Development*: the grade book from lecture 1 now **calls a model at runtime**.

> For a student in the grade book, draft a short feedback note for the teacher to review:
> a summary, one strength, one suggestion, and a risk level.

Plain Java 17. The only dependencies are Jackson (JSON) and JUnit 5. No Spring, no web server, no database.

## Run

Needs JDK 17 or newer.

```bash
./mvnw test                 # 22 offline tests (Windows: mvnw.cmd test)
./run.sh S002               # offline, scripted model   (Windows: run.cmd S002)
./run.sh S002 --trace       # also print every message exchanged
```

Sample students: `S001` (average 82.3), `S002` (average 50, failing), `S003` (average 60, just passing).

### Scenarios that break one rule each

| Command | What the scripted model does | Expected status |
|---|---|---|
| `./run.sh S002 --bad` | reports LOW risk for a failing student | `INVALID_DRAFT` |
| `./run.sh S002 --scope` | asks for a `setScore` tool that does not exist | `TOOL_SCOPE` |
| `./run.sh S002 --loop` | keeps asking for tools | `STEP_LIMIT` |

### A real model

```bash
export DEEPSEEK_API_KEY=sk-...        # never commit this
./run.sh S002 --live --trace
```

Optional: `DEEPSEEK_MODEL` (default `deepseek-flash`), `DEEPSEEK_BASE_URL` (default `https://api.deepseek.com`).
A wrong key prints `PROVIDER_ERROR ... (check DEEPSEEK_API_KEY)`.

## How it fits together

```
Main ──> FeedbackAssistant ──> ModelClient (interface)
              │                    ├── FakeModelClient   offline, scripted; used by every test
              │                    └── DeepSeekClient    JDK HttpClient + Jackson
              ├── ToolDispatcher ──> Tools               getScores, getClassAverage (read-only)
              └── FeedbackValidator ──> Feedback, RiskLevel
GradeBook, Student                                       unchanged from lecture 1
```

| Capability | Class | What Java checks |
|---|---|---|
| Call | `DeepSeekClient` | HTTP status, the envelope has a choice, timeout |
| Structure | `FeedbackValidator`, `Feedback`, `RiskLevel` | JSON object, exact fields, types, `risk` is a known enum value, text length |
| Context | `FeedbackValidator` | `risk` agrees with `GradeBook.isPassing`; evidence names a known source |
| Tools | `Tools`, `ToolDispatcher` | tool name is on the allowlist; the model may only ask about the student of this run |
| Loop | `FeedbackAssistant` | at most 3 tool rounds; every result is `REVIEW_REQUIRED`, nothing is published |

## Notes for the live provider

DeepSeek enables *thinking mode* by default. When a request carries `tools`, thinking mode
requires every earlier `reasoning_content` to be sent back, otherwise the API answers HTTP 400.
`DeepSeekClient` sends `"thinking": {"type": "disabled"}` to keep the protocol small, and
`FeedbackAssistant` still passes `reasoning_content` back if a provider returns it.

## Limitations

The grade book lives in memory and the sample students are fixtures. Feedback is a draft for a
teacher; nothing here sends it to a student or changes a score.
