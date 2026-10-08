package edu.example.gradebook.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import edu.example.gradebook.GradeBook;
import java.util.ArrayList;
import java.util.List;
import java.util.OptionalDouble;
import java.util.Set;

/**
 * Turns the model's text into a Feedback value, or refuses it.
 *
 * Three layers, and they are different questions:
 *   1. is it JSON at all?            (syntax)
 *   2. are the fields there and the right type? (structure)
 *   3. does it agree with the grade book?       (business rules)
 * A value can pass 1 and 2 and still be rejected here.
 */
public class FeedbackValidator {

    public static final int MAX_TEXT = 200;
    private static final Set<String> ALLOWED = Set.of("summary", "strength", "suggestion", "risk", "evidence");
    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final GradeBook gradeBook;

    public FeedbackValidator(GradeBook gradeBook) {
        this.gradeBook = gradeBook;
    }

    /** Thrown when the model's output cannot be used. The caller shows no draft. */
    public static class InvalidFeedbackException extends RuntimeException {
        public InvalidFeedbackException(String message) {
            super(message);
        }
    }

    public Feedback validate(String studentId, String modelContent) {
        JsonNode root = parse(modelContent);
        checkShape(root);
        List<String> evidence = readEvidence(root);

        Feedback draft = new Feedback(studentId, text(root, "summary"), text(root, "strength"),
                text(root, "suggestion"), readRisk(root), evidence);

        checkAgainstGradeBook(draft);
        return draft;
    }

    private JsonNode parse(String content) {
        if (content == null || content.isBlank()) {
            throw new InvalidFeedbackException("the model returned no content");
        }
        String trimmed = content.strip();
        // Models sometimes wrap JSON in a Markdown fence. Removing one fence is normalisation;
        // anything else that is not JSON is still rejected below.
        if (trimmed.startsWith("```") && trimmed.endsWith("```")) {
            trimmed = trimmed.replaceFirst("^```(?:json)?\\s*", "").replaceFirst("\\s*```$", "");
        }
        try {
            return MAPPER.readTree(trimmed);
        } catch (Exception e) {
            throw new InvalidFeedbackException("the content is not valid JSON: " + e.getMessage());
        }
    }

    private void checkShape(JsonNode root) {
        if (!root.isObject()) {
            throw new InvalidFeedbackException("the content must be a JSON object");
        }
        List<String> unknown = new ArrayList<>();
        root.fieldNames().forEachRemaining(name -> {
            if (!ALLOWED.contains(name)) {
                unknown.add(name);
            }
        });
        if (!unknown.isEmpty()) {
            throw new InvalidFeedbackException("unexpected field(s): " + unknown);
        }
        for (String field : List.of("summary", "strength", "suggestion", "risk")) {
            if (!root.path(field).isTextual()) {
                throw new InvalidFeedbackException(field + " must be a string");
            }
        }
        if (!root.path("evidence").isArray()) {
            throw new InvalidFeedbackException("evidence must be an array");
        }
    }

    private String text(JsonNode root, String field) {
        String value = root.path(field).asText().trim();
        if (value.isEmpty()) {
            throw new InvalidFeedbackException(field + " must not be blank");
        }
        if (value.length() > MAX_TEXT) {
            throw new InvalidFeedbackException(field + " is longer than " + MAX_TEXT + " characters");
        }
        return value;
    }

    private RiskLevel readRisk(JsonNode root) {
        String raw = root.path("risk").asText();
        try {
            return RiskLevel.valueOf(raw.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new InvalidFeedbackException("risk must be LOW, MEDIUM or HIGH but was: " + raw);
        }
    }

    private List<String> readEvidence(JsonNode root) {
        List<String> evidence = new ArrayList<>();
        for (JsonNode node : root.path("evidence")) {
            if (!node.isTextual() || node.asText().isBlank()) {
                throw new InvalidFeedbackException("every evidence entry must be a non-blank string");
            }
            evidence.add(node.asText());
        }
        if (evidence.isEmpty()) {
            throw new InvalidFeedbackException("evidence must name at least one source");
        }
        return evidence;
    }

    /** The checks that make this application, and not the model, the authority on the student. */
    private void checkAgainstGradeBook(Feedback draft) {
        OptionalDouble average = gradeBook.average(draft.studentId());
        if (average.isEmpty()) {
            throw new InvalidFeedbackException("no scores recorded for " + draft.studentId());
        }
        boolean passing = GradeBook.isPassing(average.getAsDouble());
        if (!passing && draft.risk() == RiskLevel.LOW) {
            throw new InvalidFeedbackException(
                    "a failing average cannot be reported as LOW risk (average " + average.getAsDouble() + ")");
        }
        if (passing && draft.risk() == RiskLevel.HIGH) {
            throw new InvalidFeedbackException(
                    "a passing average cannot be reported as HIGH risk (average " + average.getAsDouble() + ")");
        }
        for (String source : draft.evidence()) {
            if (!source.equals("gradebook") && !source.startsWith("scores:")) {
                throw new InvalidFeedbackException("unknown evidence source: " + source);
            }
        }
    }
}
