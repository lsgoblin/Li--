package edu.example.gradebook.ai;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import org.junit.jupiter.api.Test;

/** Parsing the provider envelope is Java code, so it can be tested without calling the provider. */
class DeepSeekClientTest {

    private static final String ENVELOPE = """
            {
              "choices": [{
                "finish_reason": "stop",
                "message": {"role": "assistant", "content": "{\\"summary\\":\\"ok\\"}"}
              }]
            }""";

    private static final String TOOL_ENVELOPE = """
            {
              "choices": [{
                "finish_reason": "tool_calls",
                "message": {
                  "role": "assistant",
                  "content": null,
                  "tool_calls": [{
                    "id": "call_notes_1",
                    "function": {"name": "searchNotes", "arguments": "{\\"query\\":\\"maps\\"}"}
                  }]
                }
              }]
            }""";

    @Test
    void readsTheContentInsideTheEnvelope() {
        ModelTurn turn = DeepSeekClient.parseEnvelope(ENVELOPE);
        assertEquals("{\"summary\":\"ok\"}", turn.content());
        assertFalse(turn.wantsTools());
        assertEquals("stop", turn.finishReason());
    }

    @Test
    void readsToolCalls() {
        ModelTurn turn = DeepSeekClient.parseEnvelope(TOOL_ENVELOPE);
        assertTrue(turn.wantsTools());
        assertEquals(1, turn.toolCalls().size());
        assertEquals("searchNotes", turn.toolCalls().get(0).name());
        assertEquals("call_notes_1", turn.toolCalls().get(0).id());
    }

    @Test
    void anEnvelopeWithoutChoicesIsRejected() {
        assertThrows(DeepSeekClient.ProviderException.class, () -> DeepSeekClient.parseEnvelope("{\"error\":\"nope\"}"));
    }

    @Test
    void theRequestBodyNamesTheModelAndKeepsRoles() {
        DeepSeekClient client = new DeepSeekClient("https://example.invalid", "deepseek-chat", "test-key");
        String body = client.requestBody(List.of(Message.system("rules"), Message.user("draft it")),
                new Tools(new edu.example.gradebook.GradeBook(), Fixtures.notes()).definitions());
        assertTrue(body.contains("\"model\":\"deepseek-chat\""), body);
        assertTrue(body.contains("\"role\":\"system\""), body);
        assertTrue(body.contains("\"tools\""), body);
        assertFalse(body.contains("test-key"), "the key must never be part of the body");
        assertTrue(body.contains("\"thinking\":{\"type\":\"disabled\"}"), body);
    }
}
