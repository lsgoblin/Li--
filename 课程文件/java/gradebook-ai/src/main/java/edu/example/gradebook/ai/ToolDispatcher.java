package edu.example.gradebook.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Reads what the model asked for, checks it, and only then calls Java code.
 * The model proposes; the dispatcher decides.
 */
public class ToolDispatcher {

    private static final ObjectMapper MAPPER = new ObjectMapper();
    private final Tools tools;

    public ToolDispatcher(Tools tools) {
        this.tools = tools;
    }

    /** Validates one tool request and returns the tool result as a data message. */
    public Message dispatch(ToolCall call) {
        if (!tools.isAllowed(call.name())) {
            throw new Tools.ToolScopeException("unknown tool: " + call.name());
        }
        JsonNode args = parseArguments(call.arguments());
        String result = tools.execute(call.name(), args);
        return new Message(Message.TOOL, result, Map.of(
                "tool_call_id", call.id(),
                "name", call.name()));
    }

    /** The assistant message that carries the request, so the provider can match the tool result to it. */
    public static Message assistantRequest(List<ToolCall> calls, String reasoningContent) {
        List<Map<String, Object>> encoded = new ArrayList<>();
        for (ToolCall call : calls) {
            encoded.add(Map.of("id", call.id(),
                    "type", "function",
                    "function", Map.of("name", call.name(), "arguments", call.arguments())));
        }
        Map<String, Object> extra = new LinkedHashMap<>();
        extra.put("tool_calls", encoded);
        if (reasoningContent != null) {
            extra.put("reasoning_content", reasoningContent);
        }
        return new Message(Message.ASSISTANT, null, extra);
    }

    private static JsonNode parseArguments(String arguments) {
        if (arguments == null || arguments.isBlank()) {
            return MAPPER.createObjectNode();
        }
        try {
            JsonNode node = MAPPER.readTree(arguments);
            if (!node.isObject()) {
                throw new Tools.ToolScopeException("the tool arguments must be a JSON object: " + arguments);
            }
            return node;
        } catch (Tools.ToolScopeException e) {
            throw e;
        } catch (Exception e) {
            throw new Tools.ToolScopeException("the tool arguments are not valid JSON: " + arguments);
        }
    }
}
