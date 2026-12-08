package edu.example.gradebook.ai;

import static edu.example.gradebook.ai.Fixtures.draft;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** The API has no memory: these tests check how Java keeps, resends and trims the conversation. */
class SessionTest {

    private FakeModelClient model;
    private FeedbackAssistant assistant;

    @BeforeEach
    void setUp() {
        model = new FakeModelClient();
        assistant = Fixtures.assistant(model, Fixtures.gradeBook());
    }

    @Test
    void aFollowUpResendsTheWholeConversation() {
        model.then(FakeModelClient.text(draft("LOW"))).then(FakeModelClient.text(draft("MEDIUM")));
        FeedbackSession session = assistant.open("S001");
        session.draft();
        session.revise("Make the suggestion shorter.");

        List<Message> secondCall = model.transcripts().get(1);
        assertEquals(Message.SYSTEM, secondCall.get(0).role());
        assertTrue(secondCall.get(1).content().contains("E1 Maps 72"), "the context is sent again");
        assertTrue(secondCall.stream().anyMatch(m -> Message.ASSISTANT.equals(m.role())
                && m.content() != null && m.content().contains("\"risk\":\"LOW\"")), "so is the first draft");
        assertEquals("Make the suggestion shorter.", secondCall.get(secondCall.size() - 1).content());
    }

    @Test
    void aRevisedDraftIsCheckedAgain() {
        model.then(FakeModelClient.text(draft("MEDIUM"))).then(FakeModelClient.text(draft("LOW")));
        FeedbackSession session = assistant.open("S002");
        session.draft();
        assertThrows(FeedbackValidator.InvalidFeedbackException.class, () -> session.revise("Make it sound positive."));
    }

    @Test
    void aLongHistoryIsTrimmedButKeepsTheRulesAndTheContext() {
        FeedbackSession session = assistant.open("S001");
        String padding = "x".repeat(150);
        for (int i = 0; i < 25; i++) {
            model.then(FakeModelClient.text(draft("LOW").replace("Hands in every exercise.", padding)));
        }
        session.draft();
        for (int i = 0; i < 24; i++) {
            session.revise("Version " + i + ", please.");
        }
        List<Message> lastCall = model.transcripts().get(model.transcripts().size() - 1);
        assertTrue(FeedbackSession.size(lastCall) <= FeedbackSession.MAX_HISTORY_CHARS, "what is sent fits the limit");
        List<Message> history = session.history();
        assertTrue(session.dropped() > 0);
        assertEquals(Message.SYSTEM, history.get(0).role());
        assertTrue(history.get(1).content().startsWith("Student S001"), "the context is never dropped");
        assertEquals("Version 23, please.", history.get(history.size() - 2).content(), "the newest exchange stays");
    }

    @Test
    void trimmingNeverSeparatesAToolResultFromItsRequest() {
        FeedbackSession session = assistant.open("S001");
        String padding = "x".repeat(150);
        for (int i = 0; i < 12; i++) {
            model.then(FakeModelClient.tools(new ToolCall("call_" + i, Tools.SEARCH_NOTES, "{\"query\":\"maps\"}")))
                    .then(FakeModelClient.text(draft("LOW").replace("Hands in every exercise.", padding)));
        }
        session.draft();
        for (int i = 0; i < 11; i++) {
            session.revise("Again " + i + ".");
        }
        List<Message> history = session.history();
        for (int i = 0; i < history.size(); i++) {
            if (Message.TOOL.equals(history.get(i).role())) {
                Message before = history.get(i - 1);
                assertEquals(Message.ASSISTANT, before.role());
                assertTrue(before.extra().containsKey("tool_calls"), "a tool result follows its request");
            }
        }
    }

    @Test
    void aNewSessionStartsWithNoEarlierMessages() {
        model.then(FakeModelClient.text(draft("LOW"))).then(FakeModelClient.text(draft("MEDIUM")));
        assistant.open("S001").draft();
        assistant.open("S002").draft();

        List<Message> bobsCall = model.transcripts().get(1);
        assertEquals(2, bobsCall.size(), "system rules and Bob's context only");
        assertFalse(bobsCall.stream().anyMatch(m -> m.content() != null && m.content().contains("Alice")),
                "nothing about Alice reaches Bob's conversation");
    }
}
