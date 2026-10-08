package edu.example.gradebook.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.List;

/**
 * Reads what the model asked for, checks it, and only then calls Java code.
 * The model proposes; the dispatcher decides.
 */
public class ToolDispatcher {

    private static final ObjectMapper MAPPER = new ObjectMapper();
    private final Tools tools;
    private final String selectedStudentId;

    public ToolDispatcher(Tools tools, String selectedStudentId) {
        this.tools = tools;
        this.selectedStudentId = selectedStudentId;
    }

    /** Validates one tool request and returns the tool result as a data message. */
    public Message dispatch(ToolCall call) {
        if (!tools.isAllowed(call.name())) {
            throw new Tools.ToolScopeException("unknown tool: " + call.name());
        }
        String requested = readStudentId(call.arguments());
        // The model may only ask about the student this run is about.
        if (requested != null && !requested.equals(selectedStudentId)) {
            throw new Tools.ToolScopeException(
                    "cross-student request: asked for " + requested + " during a run about " + selectedStudentId);
        }
        String result = tools.execute(call.name(), selectedStudentId);
        return new Message(Message.TOOL, result, java.util.Map.of(
                "tool_call_id", call.id(),
                "name", call.name()));
    }

    /** The assistant message that carries the request, so the provider can match the tool result to it. */
    public static Message assistantRequest(List<ToolCall> calls) {
        return assistantRequest(calls, null);
    }

    /** Same, keeping the model's reasoning_content when the provider returned one. */
    public static Message assistantRequest(List<ToolCall> calls, String reasoningContent) {
        List<java.util.Map<String, Object>> encoded = new ArrayList<>();
        for (ToolCall call : calls) {
            encoded.add(java.util.Map.of("id", call.id(),
                    "type", "function",
                    "function", java.util.Map.of("name", call.name(), "arguments", call.arguments())));
        }
        java.util.Map<String, Object> extra = new java.util.LinkedHashMap<>();
        extra.put("tool_calls", encoded);
        if (reasoningContent != null) {
            extra.put("reasoning_content", reasoningContent);
        }
        return new Message(Message.ASSISTANT, null, extra);
    }

    private static String readStudentId(String arguments) {
        if (arguments == null || arguments.isBlank()) {
            return null;
        }
        try {
            JsonNode node = MAPPER.readTree(arguments);
            JsonNode id = node.path("studentId");
            return id.isMissingNode() || id.isNull() ? null : id.asText();
        } catch (Exception e) {
            throw new Tools.ToolScopeException("the tool arguments are not valid JSON: " + arguments);
        }
    }
}
