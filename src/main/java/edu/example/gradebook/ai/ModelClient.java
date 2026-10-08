package edu.example.gradebook.ai;

import java.util.List;

/**
 * The one thing the application needs from a model provider.
 * Lecture 2 point: the application depends on this interface, not on a vendor.
 * {@link FakeModelClient} implements it offline for tests; {@link DeepSeekClient} talks to a real API.
 */
public interface ModelClient {

    ModelTurn complete(List<Message> messages, List<ToolDefinition> tools);
}
