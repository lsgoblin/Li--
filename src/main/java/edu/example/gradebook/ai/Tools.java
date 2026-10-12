package edu.example.gradebook.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import edu.example.gradebook.GradeBook;
import edu.example.gradebook.notes.HybridRetriever;
import edu.example.gradebook.notes.ScoredPassage;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * The tools Java offers to the model. A tool is an ordinary Java method;
 * the model only picks which one to run and with which arguments.
 * Both tools only read. There is deliberately no tool that changes a score.
 */
public class Tools {

    public static final String SEARCH_NOTES = "searchNotes";
    public static final String GET_CLASS_AVERAGE = "getClassAverage";
    public static final int MAX_QUERY = 100;
    public static final int RESULTS = 3;
    private static final Set<String> ALLOWED = Set.of(SEARCH_NOTES, GET_CLASS_AVERAGE);
    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final GradeBook gradeBook;
    private final HybridRetriever notes;

    public Tools(GradeBook gradeBook, HybridRetriever notes) {
        this.gradeBook = gradeBook;
        this.notes = notes;
    }

    public List<ToolDefinition> definitions() {
        return List.of(
                new ToolDefinition(SEARCH_NOTES, "Search the course notes. Returns up to 3 passages, each with an id",
                        Map.of("query", "what to look for, in a few words")),
                new ToolDefinition(GET_CLASS_AVERAGE, "Read the average score of the whole class", Map.of()));
    }

    public boolean isAllowed(String name) {
        return ALLOWED.contains(name);
    }

    /** Runs one tool call that the dispatcher has already approved. The model chose the case. */
    public String execute(String name, JsonNode args) {
        return switch (name) {
            case SEARCH_NOTES -> searchNotes(query(args));
            case GET_CLASS_AVERAGE -> classAverage();
            default -> throw new ToolScopeException("unknown tool: " + name);
        };
    }

    private String searchNotes(String query) {
        List<Map<String, String>> passages = new ArrayList<>();
        for (ScoredPassage hit : notes.search(query, RESULTS)) {
            Map<String, String> passage = new LinkedHashMap<>();
            passage.put("id", hit.passage().id());
            passage.put("title", hit.passage().title());
            passage.put("text", hit.passage().text());
            passages.add(passage);
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("query", query);
        result.put("passages", passages);
        return json(result);
    }

    private String classAverage() {
        return json(Map.of("classAverage",
                gradeBook.classAverage().isPresent()
                        ? Math.round(gradeBook.classAverage().getAsDouble() * 10) / 10.0 : "no scores"));
    }

    private static String query(JsonNode args) {
        String query = args.path("query").asText("").strip();
        if (query.isEmpty() || query.length() > MAX_QUERY) {
            throw new ToolScopeException(SEARCH_NOTES + " needs a query of 1-" + MAX_QUERY + " characters");
        }
        return query;
    }

    private static String json(Object value) {
        try {
            return MAPPER.writeValueAsString(value);
        } catch (Exception e) {
            throw new IllegalStateException("could not write the tool result", e);
        }
    }

    /** The model asked for a tool or an argument that Java does not allow. */
    public static class ToolScopeException extends RuntimeException {
        public ToolScopeException(String message) {
            super(message);
        }
    }
}
