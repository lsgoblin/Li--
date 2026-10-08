package edu.example.gradebook.ai;

import edu.example.gradebook.GradeBook;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * The capabilities Java offers to the model: two reads, no writes.
 * There is deliberately no tool that changes a score.
 */
public class Tools {

    public static final String GET_SCORES = "getScores";
    public static final String GET_CLASS_AVERAGE = "getClassAverage";
    private static final Set<String> ALLOWED = Set.of(GET_SCORES, GET_CLASS_AVERAGE);

    private final GradeBook gradeBook;

    public Tools(GradeBook gradeBook) {
        this.gradeBook = gradeBook;
    }

    public List<ToolDefinition> definitions() {
        return List.of(
                new ToolDefinition(GET_SCORES, "Read one student's scores and average", List.of("studentId")),
                new ToolDefinition(GET_CLASS_AVERAGE, "Read the average score of the whole class", List.of()));
    }

    public boolean isAllowed(String name) {
        return ALLOWED.contains(name);
    }

    /** Runs one approved tool call and returns its result as data. */
    public String execute(String name, String studentId) {
        if (!isAllowed(name)) {
            throw new ToolScopeException("unknown tool: " + name);
        }
        return switch (name) {
            case GET_SCORES -> {
                if (studentId == null || studentId.isBlank()) {
                    throw new ToolScopeException(GET_SCORES + " needs a studentId");
                }
                List<Integer> scores = gradeBook.scoresOf(studentId);
                yield json(Map.of("studentId", studentId, "scores", scores, "average",
                        gradeBook.average(studentId).orElseThrow()));
            }
            case GET_CLASS_AVERAGE -> json(Map.of("classAverage",
                    gradeBook.classAverage().isPresent() ? gradeBook.classAverage().getAsDouble() : "no scores"));
            default -> throw new ToolScopeException("unknown tool: " + name);
        };
    }

    private static String json(Map<String, Object> values) {
        try {
            return new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(values);
        } catch (Exception e) {
            throw new IllegalStateException("could not write the tool result", e);
        }
    }

    /** The model asked for something outside the allowlist. */
    public static class ToolScopeException extends RuntimeException {
        public ToolScopeException(String message) {
            super(message);
        }
    }
}
