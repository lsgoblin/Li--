package edu.example.gradebook.ai;

import java.util.List;

/**
 * One turn of the model: either a request for tools, or text content.
 * reasoningContent is only set by providers that return a separate chain of thought;
 * it must be sent back with the tool results (see DeepSeekClient).
 */
public record ModelTurn(String content, List<ToolCall> toolCalls, String finishReason, String reasoningContent) {

    public ModelTurn {
        toolCalls = List.copyOf(toolCalls == null ? List.of() : toolCalls);
    }

    public ModelTurn(String content, List<ToolCall> toolCalls, String finishReason) {
        this(content, toolCalls, finishReason, null);
    }

    public boolean wantsTools() {
        return !toolCalls.isEmpty();
    }
}
