package edu.example.gradebook.ai;

import java.util.Map;

/** One message in the conversation sent to the model. */
public record Message(String role, String content, Map<String, Object> extra) {

    public static final String SYSTEM = "system";
    public static final String USER = "user";
    public static final String ASSISTANT = "assistant";
    public static final String TOOL = "tool";

    public Message(String role, String content) {
        this(role, content, Map.of());
    }

    public static Message system(String content) {
        return new Message(SYSTEM, content);
    }

    public static Message user(String content) {
        return new Message(USER, content);
    }
}
