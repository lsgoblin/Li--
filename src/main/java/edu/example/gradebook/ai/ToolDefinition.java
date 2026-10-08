package edu.example.gradebook.ai;

import java.util.List;
import java.util.Map;

/** The contract Java offers to the model. The schema describes arguments; Java still checks them. */
public record ToolDefinition(String name, String description, List<String> requiredParameters) {

    public Map<String, Object> toProviderFormat() {
        return Map.of(
                "type", "function",
                "function", Map.of(
                        "name", name,
                        "description", description,
                        "parameters", Map.of(
                                "type", "object",
                                "properties", Map.of("studentId", Map.of("type", "string")),
                                "required", requiredParameters)));
    }
}
