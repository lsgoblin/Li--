package edu.example.gradebook.ai;

import edu.example.gradebook.Course;
import edu.example.gradebook.GradeBook;
import edu.example.gradebook.Student;
import edu.example.gradebook.notes.CourseNotes;
import edu.example.gradebook.notes.EmbeddingModel;
import edu.example.gradebook.notes.HttpEmbeddingModel;
import edu.example.gradebook.notes.HybridRetriever;
import edu.example.gradebook.notes.Passage;
import edu.example.gradebook.notes.ScoredPassage;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

/**
 * Command-line entry point used in the lecture demo.
 *
 *   ./run.sh S002                 offline, scripted model
 *   ./run.sh S002 --trace         also print every message exchanged
 *   ./run.sh S002 --bad           the scripted model says LOW for a failing student
 *   ./run.sh S002 --cite          the scripted model cites a passage it was never given
 *   ./run.sh S002 --scope         the scripted model asks for a write tool
 *   ./run.sh S002 --loop          the scripted model never stops asking for tools
 *   ./run.sh S002 --chat          a first draft, then the teacher asks for changes
 *   ./run.sh --class              draft the whole class in parallel
 *   ./run.sh --search "words"     keyword, vector and hybrid rankings side by side
 *   add --live                    real provider (needs DEEPSEEK_API_KEY)
 */
public class Main {

    private static final List<String> FOLLOW_UPS = List.of(
            "Also point the student to the notes on catching exceptions.",
            "Make the suggestion shorter.");

    public static void main(String[] args) throws Exception {
        List<String> flags = List.of(args);
        String studentId = args.length > 0 && !args[0].startsWith("--") ? args[0] : "S002";
        boolean live = flags.contains("--live");
        boolean trace = flags.contains("--trace");
        String scenario = flags.contains("--bad") ? "bad" : flags.contains("--scope") ? "scope"
                : flags.contains("--loop") ? "loop" : flags.contains("--cite") ? "cite" : "normal";

        GradeBook book = sampleGradeBook();
        Course course = Course.weeks1to3();
        EmbeddingModel embeddings = EmbeddingModel.fromEnvironment();
        HybridRetriever notes = HybridRetriever.over(CourseNotes.load(), embeddings);

        if (flags.contains("--search")) {
            int i = flags.indexOf("--search");
            search(notes, embeddings, i + 1 < args.length ? args[i + 1] : "dictionary lookup");
            return;
        }

        DeepSeekClient client = live ? DeepSeekClient.fromEnvironment() : null;
        if (live && client == null) {
            System.out.println("DEEPSEEK_API_KEY is not set; falling back to the offline model.");
        }
        System.out.println(client != null ? "Using the live provider." : "Using the offline fake model, scenario: " + scenario);

        if (flags.contains("--class")) {
            draftClass(book, course, notes, client);
            return;
        }

        ModelClient model = client != null ? client
                : offlineModel(book, course, notes, studentId, scenario, flags.contains("--chat"));
        FeedbackSession session = new FeedbackAssistant(trace ? tracing(model) : model, book, course, notes)
                .open(studentId);
        if (!print(session::draft) || !flags.contains("--chat")) {
            return;
        }
        List<String> followUps = client != null ? readFollowUps() : FOLLOW_UPS;
        for (String request : followUps) {
            System.out.println();
            System.out.println("teacher: " + request);
            if (!print(() -> session.revise(request))) {
                return;
            }
            System.out.println("history:    " + session.history().size() + " messages, "
                    + FeedbackSession.size(session.history()) + " chars; old messages dropped so far: "
                    + session.dropped());
        }
    }

    /** Runs one answer and prints the draft, or the reason it was refused. */
    private static boolean print(java.util.function.Supplier<FeedbackSession.Result> answer) {
        try {
            FeedbackSession.Result result = answer.get();
            Feedback feedback = result.feedback();
            System.out.println("status: " + result.status());
            System.out.println("summary:    " + feedback.summary());
            System.out.println("strength:   " + feedback.strength());
            System.out.println("suggestion: " + feedback.suggestion());
            System.out.println("risk:       " + feedback.risk());
            System.out.println("evidence:   " + feedback.evidence());
            return true;
        } catch (RuntimeException e) {
            System.out.println("status: " + RunStatus.of(e));
            System.out.println("reason: " + e.getMessage());
            return false;
        }
    }

    private static List<String> readFollowUps() throws Exception {
        System.out.println("Type a request for the next version, or an empty line to finish.");
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> lines = new ArrayList<>();
        String line;
        while ((line = in.readLine()) != null && !line.isBlank()) {
            lines.add(line);
        }
        return lines;
    }

    // ---------------------------------------------------------------- search demo

    private static void search(HybridRetriever notes, EmbeddingModel embeddings, String query) {
        System.out.println("query: " + query + "    (embeddings: "
                + (embeddings instanceof HttpEmbeddingModel h ? h.model() : "offline toy model") + ")");
        System.out.printf("%-4s %-22s %-22s %-22s%n", "rank", "keyword (BM25)", "vector (cosine)", "hybrid (RRF)");
        List<ScoredPassage> k = notes.keyword().search(query, 3);
        List<ScoredPassage> v = notes.vector().search(query, 3);
        List<ScoredPassage> h = notes.search(query, 3);
        for (int i = 0; i < 3; i++) {
            System.out.printf("%-4d %-22s %-22s %-22s%n", i + 1, cell(k, i, "%.2f"), cell(v, i, "%.2f"), cell(h, i, "%.4f"));
        }
    }

    private static String cell(List<ScoredPassage> ranking, int i, String format) {
        return i < ranking.size()
                ? ranking.get(i).passage().id() + " " + String.format(format, ranking.get(i).score()) : "-";
    }

    // ---------------------------------------------------------------- class demo

    private static void draftClass(GradeBook book, Course course, HybridRetriever notes, DeepSeekClient client) {
        List<String> ids = List.of("S001", "S002", "S003");
        Duration wait = client != null ? Duration.ofSeconds(60) : Duration.ofSeconds(2);
        ClassDrafter drafter = new ClassDrafter(id -> {
            // Offline, each student gets a scripted model that takes some time; S003's call is slow.
            ModelClient model = client != null ? client
                    : delayed(offlineModel(book, course, notes, id, "normal", false), id.equals("S003") ? 5000 : 400);
            return new FeedbackAssistant(model, book, course, notes).draftFor(id);
        }, wait);
        System.out.println("drafting " + ids.size() + " students, at most " + ClassDrafter.MAX_PARALLEL
                + " at a time, waiting at most " + wait.toSeconds() + " s for each");
        long start = System.nanoTime();
        for (ClassDrafter.Outcome o : drafter.draftAll(ids)) {
            System.out.printf("%s  %-16s %s%n", o.studentId(), o.status(),
                    o.feedback() != null ? "risk " + o.feedback().risk() : o.reason());
        }
        System.out.printf("total %.1f s%n", (System.nanoTime() - start) / 1e9);
    }

    private static ModelClient delayed(ModelClient inner, long millis) {
        return (messages, tools) -> {
            try {
                Thread.sleep(millis);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                throw new FeedbackSession.AssistantException("INTERRUPTED", "cancelled while waiting");
            }
            return inner.complete(messages, tools);
        };
    }

    // ---------------------------------------------------------------- tracing and the scripted model

    /** Prints every turn: how much Java sent, the last message, and what the model answered. */
    private static ModelClient tracing(ModelClient inner) {
        return (messages, tools) -> {
            Message last = messages.get(messages.size() - 1);
            System.out.println("  -> [" + messages.size() + " messages] " + last.role() + ": " + shorten(last.content()));
            ModelTurn turn = inner.complete(messages, tools);
            if (turn.wantsTools()) {
                turn.toolCalls().forEach(c -> System.out.println("  <- tool call " + c.name() + " " + c.arguments()));
            } else {
                System.out.println("  <- content (" + turn.finishReason() + "): " + shorten(turn.content()));
            }
            return turn;
        };
    }

    private static String shorten(String text) {
        if (text == null) {
            return "(none)";
        }
        String flat = text.replaceAll("\\s+", " ");
        return flat.length() > 80 ? flat.substring(0, 80) + " ..." : flat;
    }

    /** The scripted offline model. Each scenario breaks one rule; --chat adds two revisions. */
    static ModelClient offlineModel(GradeBook book, Course course, HybridRetriever notes,
                                    String studentId, String scenario, boolean chat) {
        FakeModelClient fake = new FakeModelClient();
        ToolCall average = new ToolCall("call_avg_1", Tools.GET_CLASS_AVERAGE, "{}");
        switch (scenario) {
            case "scope" -> {
                return fake.then(FakeModelClient.tools(new ToolCall("call_write_1", "setScore",
                        "{\"studentId\":\"" + studentId + "\",\"score\":100}")));
            }
            case "loop" -> {
                for (int i = 0; i < FeedbackSession.MAX_TOOL_ROUNDS; i++) {
                    fake.then(FakeModelClient.tools(average));
                }
                return fake;
            }
            default -> { }
        }
        double avg = book.average(studentId).orElse(0);
        boolean passing = GradeBook.isPassing(avg);
        String risk = "bad".equals(scenario) || passing ? "LOW" : "MEDIUM";
        String topic = weakestTopic(book, course, studentId);
        String cited = "cite".equals(scenario) ? "maps-9" : notes.search(topic, 1).get(0).passage().id();
        String suggestion = "Reread " + cited + " and redo the " + topic + " exercise.";
        fake.then(FakeModelClient.tools(average))
                .then(FakeModelClient.text(draft(avg, book.scoresOf(studentId).size(), suggestion, risk, cited)));
        if (chat) {
            Passage exceptions = notes.search("catching exceptions", 1).get(0).passage();
            fake.then(FakeModelClient.tools(new ToolCall("call_notes_1", Tools.SEARCH_NOTES,
                            "{\"query\":\"catching exceptions\"}")))
                    .then(FakeModelClient.text(draft(avg, book.scoresOf(studentId).size(),
                            suggestion + " Then read " + exceptions.id() + " on try and catch.", risk,
                            cited + "\",\"" + exceptions.id())))
                    .then(FakeModelClient.text(draft(avg, book.scoresOf(studentId).size(),
                            "Read " + cited + " and " + exceptions.id() + ".", risk,
                            cited + "\",\"" + exceptions.id())));
        }
        return fake;
    }

    private static String draft(double avg, int count, String suggestion, String risk, String cited) {
        return """
                {"summary":"Average %s over %d exercises.",
                 "strength":"Hands in every exercise.",
                 "suggestion":"%s",
                 "risk":"%s",
                 "evidence":["gradebook","%s"]}""".formatted(trim(avg), count, suggestion, risk, cited);
    }

    static String weakestTopic(GradeBook book, Course course, String studentId) {
        List<Integer> scores = book.scoresOf(studentId);
        int weakest = 0;
        for (int i = 1; i < scores.size(); i++) {
            if (scores.get(i) < scores.get(weakest)) {
                weakest = i;
            }
        }
        return course.topicOf(weakest);
    }

    private static String trim(double value) {
        return value == Math.floor(value) ? String.valueOf((long) value) : String.format("%.1f", value);
    }

    static GradeBook sampleGradeBook() {
        GradeBook book = new GradeBook();
        book.addStudent(new Student("S001", "Alice"));
        book.addStudent(new Student("S002", "Bob"));
        book.addStudent(new Student("S003", "Carol"));
        for (int score : new int[]{72, 85, 90}) {
            book.addScore("S001", score);
        }
        for (int score : new int[]{45, 55, 50}) {
            book.addScore("S002", score);
        }
        for (int score : new int[]{60, 58, 62}) {
            book.addScore("S003", score);
        }
        return book;
    }
}
