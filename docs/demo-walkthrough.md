# Demo walkthrough: run it yourself

This guide replaces the live demo from lecture 2 (*Building AI-Powered Java Applications*, slide 38).
Work through the three parts in order. Parts 1 and 3 run fully offline; Part 2 is optional and needs an API key.

| Part | What you do | Time | Needs |
|---|---|---|---|
| 1 · Offline | run the tests, compare search methods, read one run message by message, try a conversation | ~25 min | JDK 17 |
| 2 · Live model (optional) | the same runs against a real model | ~15 min | a DeepSeek API key |
| 3 · Failures | break one rule at a time and see which Java check stops it | ~20 min | JDK 17 |

Each step shows the command, what you should see, and what to look for. Your own output should match the
offline examples exactly; live output will differ from run to run.

## Before you start

You need **JDK 17 or newer**. Maven is not needed: the project brings its own wrapper.

```bash
java -version                 # must say 17 or higher
cd gradebook-ai
```

On Windows, use `mvnw.cmd` instead of `./mvnw` and `run.cmd` instead of `./run.sh`; everything else is the same.
The first run downloads dependencies and takes a minute.

The sample data used in every step:

| Student | Name | E1 Maps | E2 Lists | E3 Exceptions | Average |
|---|---|---|---|---|---|
| S001 | Alice | 72 | 85 | 90 | 82.3 (passing) |
| S002 | Bob | 45 | 55 | 50 | 50.0 (failing) |
| S003 | Carol | 60 | 58 | 62 | 60.0 (passing) |

The pass mark is 60. The course notes are in `src/main/resources/course-notes.md`, 13 passages, each with an id such as `maps-1`.

---

## Part 1 · Offline

Offline runs use `FakeModelClient`, a scripted stand-in for the model. No network, no key, and the same output every time.

### 1.1 Run the tests

```bash
./mvnw test
```

You should see:

```
Tests run: 42, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

**Look for:** the tests never call a real model. They check what *Java* does: the checks on the reply,
the tool rules, the loop limit, trimming the history, the time limit, and the search rankings.
Open `src/test/java/edu/example/gradebook/ai/GradeBookAiTest.java` and find the test for
"a failing student cannot be LOW risk".

### 1.2 Compare keyword, vector and hybrid search

```bash
./run.sh --search "dictionary lookup"
```

```
rank keyword (BM25)         vector (cosine)        hybrid (RRF)
1    -                      maps-1 1.00            maps-1 0.0164
2    -                      maps-3 0.91            maps-3 0.0161
3    -                      maps-2 0.77            maps-2 0.0159
```

```bash
./run.sh --search "ConcurrentModificationException"
```

```
rank keyword (BM25)         vector (cosine)        hybrid (RRF)
1    lists-2 2.15           exceptions-2 1.00      lists-2 0.0318
2    -                      exceptions-1 0.99      exceptions-2 0.0164
3    -                      exceptions-3 0.95      exceptions-1 0.0161
```

**Look for:**

- Query 1: the word "dictionary" never appears in the notes, so keyword search finds nothing. Vector search still
  finds the Maps passages because the meaning is close.
- Query 2: only `lists-2` contains that exact class name. Keyword search finds it; vector search only sees
  "something about exceptions" and ranks the wrong passage first.
- Hybrid search gets both right. Check the fused score of `lists-2`: keyword rank 1 gives 1/61 = 0.0164,
  vector rank 5 gives 1/65 = 0.0154, total 0.0318.

**Try:** two queries of your own, for example `"remove duplicates"` or `"assertThrows"`. Predict which column wins before you run them.

> Offline, vector search uses `ToyEmbeddingModel`: nine hand-written concept dimensions so the results are
> repeatable. Real embeddings are learned by a model. See Part 2 if you want to try one.

### 1.3 Read one run, message by message

```bash
./run.sh S002 --trace
```

```
  -> [2 messages] user: Student S002 (Bob). Pass mark 60. Scores by exercise: E1 Maps 45, E2 Lists 55, E ...
  <- tool call getClassAverage {}
  -> [4 messages] tool: {"classAverage":64.1}
  <- content (stop): {"summary":"Average 50 over 3 exercises.", "strength":"Hands in every exercise." ...
status: REVIEW_REQUIRED
summary:    Average 50 over 3 exercises.
strength:   Hands in every exercise.
suggestion: Reread maps-1 and redo the Maps exercise.
risk:       MEDIUM
evidence:   [gradebook, maps-1]
```

`->` is what Java sends; `<-` is what the model answers. Match each line to a step on slide 12 ("One Run, Step by Step"):

1. Java builds the **context before any call**: Bob's scores by topic, and the two passages that hybrid search found
   for his weakest topic (Maps). Find this in `FeedbackSession.context()`.
2. The model asks for a **tool** (`getClassAverage`). It cannot run it; Java does, in `Tools.execute`.
3. Java sends the result back as a `tool` message and calls again. Note the count: 2 messages, then 4.
4. The model answers with JSON. Java checks it in `FeedbackValidator` and marks it `REVIEW_REQUIRED`: a draft for the teacher, not a result.

**Try:** `./run.sh S001 --trace`. Alice passes, so the risk is LOW and a different passage is cited.

### 1.4 A conversation with follow-ups

```bash
./run.sh S002 --chat --trace
```

The teacher asks for two changes after the first draft. Look at three things in the output:

- **The API has no memory.** The first follow-up is sent with `[6 messages]`: the rules, the context, the first draft
  and the new request. Java resends the whole conversation every time.
- **The model uses a tool by itself.** For "Also point the student to the notes on catching exceptions." it calls
  `searchNotes {"query":"catching exceptions"}` and then cites `exceptions-2`.
- **The history is trimmed.** After the second follow-up you should see
  `history: 8 messages, 2850 chars; old messages dropped so far: 3`. The limit is 3,000 characters (deliberately small
  for the demo). The rules and the student context are always kept; the oldest whole exchange is dropped.
  Read `FeedbackSession.trimHistory()`.

---

## Part 2 · Live model (optional)

Skip this part if you do not have a key. You can read real offline runs in `docs/demo-output/` instead.

### 2.1 Set the key

Create a key on the DeepSeek open platform and add a small balance (one run costs about 1–2 fen).
Put the key in an environment variable. **Never write it into code, commit it, or paste it into a chat.**

```bash
export DEEPSEEK_API_KEY=sk-...          # Windows cmd: set DEEPSEEK_API_KEY=sk-...
```

If the variable is missing, the program says so and falls back to the offline model:

```
DEEPSEEK_API_KEY is not set; falling back to the offline model.
```

### 2.2 The same run, with a real model

```bash
./run.sh S002 --live --trace
```

Run it **twice**. Compare the two runs with each other and with the offline run from 1.3.

**Look for:**

- The wording changes every time. The model may or may not call a tool, and it may call `searchNotes` instead of `getClassAverage`.
- The checks do not change. Every draft still goes through the same `FeedbackValidator`.
- A live run may end in `INVALID_DRAFT`. That is a correct outcome: Java refused an answer that broke a rule.
  Read the `reason` line and find the rule in `docs/spec.md`.

### 2.3 A live conversation

```bash
./run.sh S002 --live --chat --trace
```

After the first draft, type a request and press Enter. Try:

```
Also point the student to the notes on catching exceptions.
Make the suggestion shorter.
```

An empty line ends the conversation. Watch the message count grow, and check whether the model searched the notes
and which passage ids it cited.

### 2.4 If something goes wrong

| Output | Meaning | What to do |
|---|---|---|
| `PROVIDER_ERROR ... HTTP 401 (check DEEPSEEK_API_KEY)` | wrong key | check the variable in this terminal |
| `HTTP 402` | balance too low | top up |
| `HTTP 429` | rate limited | wait a little and retry |
| a long wait, then `PROVIDER_ERROR` | network or timeout (45 s) | check your connection |

### 2.5 Optional: real embeddings

Vector search can use a real embedding model (default: BAAI/bge-m3 on SiliconFlow, any OpenAI-compatible `/embeddings` endpoint works):

```bash
export EMBEDDING_API_KEY=...
./run.sh --search "dictionary lookup"
```

The header line then names the model instead of `offline toy model`. Compare the rankings with 1.2.

---

## Part 3 · Failures

Each command below uses a scripted model that **breaks exactly one rule**. For each one, read the `reason`,
then find the Java code that stopped it. All of these run offline.

### 3.1 Wrong risk level: `--bad`

```bash
./run.sh S002 --bad
```

```
status: INVALID_DRAFT
reason: a failing average cannot be reported as LOW risk (average 50.0)
```

The reply is valid JSON with all the right fields, yet it is rejected. The ground truth is the GradeBook:
an average below 60 must be MEDIUM or HIGH. **Code:** `FeedbackValidator.checkAgainstGradeBook`. **Level:** Context.

### 3.2 A made-up citation: `--cite`

```bash
./run.sh S002 --cite
```

```
status: INVALID_DRAFT
reason: cites a source that was never supplied: maps-9
```

A draft may only cite `gradebook` or a passage id that Java actually sent in this conversation. `maps-9` does not exist.
**Code:** `FeedbackValidator.checkEvidence`. **Level:** Context (RAG).

### 3.3 A tool that does not exist: `--scope`

```bash
./run.sh S002 --scope
```

```
status: TOOL_SCOPE
reason: unknown tool: setScore
```

The model asked to change a score. There is no such tool, so nothing runs. **Code:** `ToolDispatcher.dispatch`. **Level:** Tools.

### 3.4 A model that never stops: `--loop`

```bash
./run.sh S002 --loop
```

```
status: STEP_LIMIT
reason: the model asked for tools in 3 rounds without producing a draft
```

Every round is another API call: more time and more tokens. Java stops after 3 tool rounds.
**Code:** the `for` loop in `FeedbackSession.answer`. **Level:** Loop.

### 3.5 A slow answer: `--class`

```bash
./run.sh --class
```

```
drafting 3 students, at most 4 at a time, waiting at most 2 s for each
S001  REVIEW_REQUIRED  risk LOW
S002  REVIEW_REQUIRED  risk MEDIUM
S003  TIMEOUT          no answer within 2 s
total 2.9 s
```

The whole class is drafted on a small thread pool. Offline, S003's call is made deliberately slow (5 s). Java stops
waiting after 2 s and reports `TIMEOUT`; the other students still finish. **Code:** `ClassDrafter`.

### 3.6 Check yourself

For each failure, answer in one sentence:

1. Which status did you get, and which level of the capability ladder (slide 11) does the check belong to?
2. Would a better prompt alone have prevented it? Why is the Java check still needed?
3. Which test in `src/test/java` proves this check works?

---

## When you are done

You have seen the whole path of slide 12: Java prepares the context, the model drafts or asks for a tool,
Java checks and runs tools, Java checks the draft, and the teacher reviews it. Continue with the practice task
on slide 43 ("Practice: Improve the Search").

Reference outputs for every offline command are in [`docs/demo-output/`](demo-output/).
The rules and acceptance criteria are in [`docs/spec.md`](spec.md).
