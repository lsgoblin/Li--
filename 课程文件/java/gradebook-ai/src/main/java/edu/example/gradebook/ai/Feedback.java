package edu.example.gradebook.ai;

import java.util.List;

/**
 * A feedback draft for one student, waiting for the teacher's review.
 * Produced by the model, then checked by Java before anyone sees it.
 */
public record Feedback(String studentId, String summary, String strength,
                       String suggestion, RiskLevel risk, List<String> evidence) {

    public Feedback {
        requireText(studentId, "studentId");
        requireText(summary, "summary");
        requireText(strength, "strength");
        requireText(suggestion, "suggestion");
        if (risk == null) {
            throw new IllegalArgumentException("risk must not be null");
        }
        evidence = List.copyOf(evidence == null ? List.of() : evidence);
    }

    private static void requireText(String value, String field) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(field + " must not be blank");
        }
    }
}
