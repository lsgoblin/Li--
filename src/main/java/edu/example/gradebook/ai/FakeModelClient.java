package edu.example.gradebook.ai;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.List;

/**
 * An offline model with a scripted answer per turn.
 * The classroom default, and what the tests use: the Java side can be tested
 * without a network, a key, or a non-deterministic model.
 */
public class FakeModelClient implements ModelClient {

    private final Deque<ModelTurn> script = new ArrayDeque<>();
    private final List<List<Message>> transcripts = new java.util.ArrayList<>();

    public FakeModelClient then(ModelTurn turn) {
        script.addLast(turn);
        return this;
    }

    public static ModelTurn tools(ToolCall... calls) {
        return new ModelTurn(null, List.of(calls), "tool_calls");
    }

    public static ModelTurn text(String content) {
        return new ModelTurn(content, List.of(), "stop");
    }

    /** The messages the application sent, one entry per call. Inspect these in tests. */
    public synchronized List<List<Message>> transcripts() {
        return List.copyOf(transcripts);
    }

    @Override
    public synchronized ModelTurn complete(List<Message> messages, List<ToolDefinition> tools) {
        transcripts.add(List.copyOf(messages));
        ModelTurn turn = script.pollFirst();
        if (turn == null) {
            throw new IllegalStateException("the fake model ran out of scripted turns");
        }
        return turn;
    }
}
