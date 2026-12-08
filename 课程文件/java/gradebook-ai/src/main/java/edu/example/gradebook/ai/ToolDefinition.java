package edu.example.gradebook.ai;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * What Java tells the model about one tool: its name, what it does, and its string parameters.
 * The schema describes the arguments; Java still checks them before anything runs.
 */
public record ToolDefinition(String name, String description, Map<String, String> parameters) {

    public ToolDefinition {
        parameters = Map.copyOf(parameters);
    }

    public Map<String, Object> toProviderFormat() {
        Map<String, Object> properties = new LinkedHashMap<>();
        parameters.forEach((param, about) -> properties.put(param, Map.of("type", "string", "description", about)));
        return Map.of(
                "type", "function",
                "function", Map.of(
                        "name", name,
                        "description", description,
                        "parameters", Map.of(
                                "type", "object",
                                "properties", properties,
                                "required", List.copyOf(parameters.keySet()))));
    }
}
