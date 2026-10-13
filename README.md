# GradeBook AI

Lecture 2 of the Java EE course, *Building AI-Powered Java Applications*: the grade book from lecture 1
now **calls a model at runtime**, and finds the right part of the course notes with **hybrid search**.

> For a student in the grade book, draft a short feedback note for me to review:
> a summary, one strength, one suggestion pointing to the course notes, and a risk level.

Plain Java 17. The only dependencies are Jackson (JSON) and JUnit 5. No Spring, no web server, no database.
The code for the v2.0 slides is kept under the git tag `v2.0`.

## Run

Studying on your own? Follow the step-by-step [demo walkthrough](docs/demo-walkthrough.md): offline, live model, failures.

Needs JDK 17 or newer.

```bash
./mvnw test                              # 42 offline tests (Windows: mvnw.cmd test)
./run.sh S002                            # offline, scripted model   (Windows: run.cmd S002)
./run.sh S002 --trace                    # also print every message exchanged
./run.sh --search "dictionary lookup"    # keyword, vector and hybrid rankings side by side
./run.sh S002 --chat --trace             # a draft, then two follow-up requests from the teacher
./run.sh --class                         # the whole class in parallel, with a per-student time limit
```

Sample students: `S001` Alice (72, 85, 90), `S002` Bob (45, 55, 50, failing), `S003` Carol (60, 58, 62).
Exercises: E1 Maps, E2 Lists, E3 Exceptions.

### Scenarios that break one rule each

| Command | What the scripted model does | Expected status |
|---|---|---|
| `./run.sh S002 --bad` | reports LOW risk for a failing student | `INVALID_DRAFT` |
| `./run.sh S002 --cite` | cites a passage `maps-9` it was never given | `INVALID_DRAFT` |
| `./run.sh S002 --scope` | asks for a `setScore` tool that does not exist | `TOOL_SCOPE` |
| `./run.sh S002 --loop` | keeps asking for tools | `STEP_LIMIT` |

### A real model

```bash
export DEEPSEEK_API_KEY=sk-...           # never commit this
./run.sh S002 --live --trace
./run.sh S002 --live --chat              # type follow-up requests; an empty line ends
./run.sh --live --class
```

Optional: `DEEPSEEK_MODEL` (default `deepseek-flash`), `DEEPSEEK_BASE_URL` (default `https://api.deepseek.com`).
A wrong key prints `PROVIDER_ERROR ... (check DEEPSEEK_API_KEY)`.

### A real embedding model

Without a key, vector search uses `ToyEmbeddingModel`: nine hand-written concept dimensions, so the lesson
runs offline and gives the same ranking every time. It is a stand-in; real embeddings are learned.

```bash
export EMBEDDING_API_KEY=...             # SiliconFlow by default
./run.sh --search "dictionary lookup"
```

Optional: `EMBEDDING_BASE_URL` (default `https://api.siliconflow.cn/v1`), `EMBEDDING_MODEL` (default `BAAI/bge-m3`).
Any OpenAI-compatible `/embeddings` endpoint works.

## How it fits together

```
edu.example.gradebook          Student, GradeBook (lecture 1, unchanged), Course (exercise topics)
edu.example.gradebook.notes    retrieval, plain Java
    CourseNotes                chunking: one passage per heading of course-notes.md
    KeywordIndex               inverted index + BM25
    EmbeddingModel             ToyEmbeddingModel (offline) | HttpEmbeddingModel (real)
    VectorIndex                cosine similarity
    HybridRetriever            Reciprocal Rank Fusion of the two rankings
edu.example.gradebook.ai       the model integration
    ModelClient                FakeModelClient (offline) | DeepSeekClient (JDK HttpClient)
    FeedbackAssistant          opens one FeedbackSession per student
    FeedbackSession            context, history and trimming, the bounded tool loop
    Tools, ToolDispatcher      searchNotes, getClassAverage (read-only); checks before running
    FeedbackValidator          shape, risk against the GradeBook, cited ids
    ClassDrafter               thread pool and time limit for a whole class
```

| Capability | Class | What Java checks |
|---|---|---|
| Call | `DeepSeekClient` | HTTP status, the response has a choice, timeout |
| Structure | `FeedbackValidator`, `Feedback`, `RiskLevel` | JSON object, exactly the agreed fields, types, enum value, length |
| Context | `FeedbackSession`, `HybridRetriever`, `FeedbackValidator` | risk agrees with the GradeBook; every cited id was sent |
| Tools | `Tools`, `ToolDispatcher` | tool name is allowed; arguments are valid |
| Loop | `FeedbackSession` | at most 3 tool rounds; history trimmed by whole exchanges; every result is `REVIEW_REQUIRED` |

## Notes for the live provider

DeepSeek enables *thinking mode* by default. When a request carries `tools`, thinking mode
requires every earlier `reasoning_content` to be sent back, otherwise the API answers HTTP 400.
`DeepSeekClient` sends `"thinking": {"type": "disabled"}` to keep the protocol small, and
`FeedbackSession` still passes `reasoning_content` back if a provider returns it.

## Limitations

The grade book and the course notes live in memory; the sample students are fixtures. The history limit
(3,000 characters) is deliberately small so that trimming shows in the demo. Feedback is a draft for a
teacher; nothing here sends it to a student or changes a score.
