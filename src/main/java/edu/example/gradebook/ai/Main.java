package edu.example.gradebook.ai;

import edu.example.gradebook.GradeBook;
import edu.example.gradebook.Student;
import java.util.List;

/**
 * Command-line entry point used in the lecture demo.
 *
 *   ./run.sh S002              offline, scripted model
 *   ./run.sh S002 --trace      also print every message exchanged
 *   ./run.sh S002 --bad        the scripted model says LOW for a failing student
 *   ./run.sh S002 --scope      the scripted model asks for a write tool
 *   ./run.sh S002 --loop       the scripted model never stops asking for tools
 *   ./run.sh S002 --live       real provider (needs DEEPSEEK_API_KEY)
 */
public class Main {

    public static void main(String[] args) {
        String studentId = args.length > 0 && !args[0].startsWith("--") ? args[0] : "S002";
        List<String> flags = List.of(args);
        boolean live = flags.contains("--live");
        String scenario = flags.contains("--bad") ? "bad" : flags.contains("--scope") ? "scope"
                : flags.contains("--loop") ? "loop" : "normal";

        GradeBook book = sampleGradeBook();
        ModelClient model;
        if (live) {
            DeepSeekClient client = DeepSeekClient.fromEnvironment();
            if (client == null) {
                System.out.println("DEEPSEEK_API_KEY is not set; falling back to the offline model.");
                model = offlineModel(book, studentId, scenario);
            } else {
                System.out.println("Using the live provider.");
                model = client;
            }
        } else {
            System.out.println("Using the offline fake model, scenario: " + scenario);
            model = offlineModel(book, studentId, scenario);
        }

        boolean trace = flags.contains("--trace");
        ModelClient used = trace ? tracing(model) : model;
        try {
            FeedbackAssistant.Result result =
                    new FeedbackAssistant(used, book).draftFor(studentId);
            System.out.println("status: " + result.status());
            Feedback feedback = result.feedback();
            System.out.println("summary:    " + feedback.summary());
            System.out.println("strength:   " + feedback.strength());
            System.out.println("suggestion: " + feedback.suggestion());
            System.out.println("risk:       " + feedback.risk());
            System.out.println("evidence:   " + feedback.evidence());
        } catch (FeedbackValidator.InvalidFeedbackException e) {
            System.out.println("status: INVALID_DRAFT");
            System.out.println("reason: " + e.getMessage());
        } catch (Tools.ToolScopeException e) {
            System.out.println("status: TOOL_SCOPE");
            System.out.println("reason: " + e.getMessage());
        } catch (DeepSeekClient.ProviderException e) {
            System.out.println("status: PROVIDER_ERROR");
            System.out.println("reason: " + e.getMessage());
        } catch (FeedbackAssistant.AssistantException e) {
            System.out.println("status: " + e.status());
            System.out.println("reason: " + e.getMessage());
        }
    }

    /** Prints every turn: what Java sent last, and what the model answered. */
    private static ModelClient tracing(ModelClient inner) {
        return (messages, tools) -> {
            Message last = messages.get(messages.size() - 1);
            System.out.println("  -> " + last.role() + ": " + shorten(last.content()));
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
        return flat.length() > 110 ? flat.substring(0, 110) + " ..." : flat;
    }

    /** The scripted offline model: one tool round, then a draft. Each scenario breaks one rule. */
    private static ModelClient offlineModel(GradeBook book, String studentId, String scenario) {
        FakeModelClient fake = new FakeModelClient();
        ToolCall readScores = new ToolCall("call_scores_1", Tools.GET_SCORES,
                "{\"studentId\":\"" + studentId + "\"}");
        switch (scenario) {
            case "scope" -> {
                return fake.then(FakeModelClient.tools(new ToolCall("call_write_1", "setScore",
                        "{\"studentId\":\"" + studentId + "\",\"score\":100}")));
            }
            case "loop" -> {
                for (int i = 0; i < FeedbackAssistant.MAX_TOOL_ROUNDS; i++) {
                    fake.then(FakeModelClient.tools(readScores));
                }
                return fake;
            }
            default -> { }
        }
        double average = book.average(studentId).orElse(0);
        boolean passing = GradeBook.isPassing(average);
        String risk = "bad".equals(scenario) ? "LOW" : passing ? "LOW" : "MEDIUM";
        String draft = """
                {"summary":"Average %s over %d recorded scores.",
                 "strength":"Consistent work on the exercises.",
                 "suggestion":"%s",
                 "risk":"%s",
                 "evidence":["gradebook","scores:%s"]}"""
                .formatted(trim(average), book.scoresOf(studentId).size(),
                        passing ? "Try the harder set next." : "Book a review session on the basics.",
                        risk, studentId);
        return fake.then(FakeModelClient.tools(readScores)).then(FakeModelClient.text(draft));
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
