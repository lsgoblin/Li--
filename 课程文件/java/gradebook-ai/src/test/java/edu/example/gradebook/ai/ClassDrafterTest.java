package edu.example.gradebook.ai;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;

/** Waiting for a slow model must not hold up the whole class. */
class ClassDrafterTest {

    private static FeedbackSession.Result answerAfter(long millis, String id) {
        try {
            Thread.sleep(millis);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new FeedbackSession.AssistantException("INTERRUPTED", "cancelled");
        }
        FakeModelClient model = new FakeModelClient().then(FakeModelClient.text(Fixtures.draft("LOW")));
        return Fixtures.assistant(model, Fixtures.gradeBook()).draftFor(id);
    }

    @Test
    void aSlowStudentTimesOutAndTheOthersFinish() {
        ClassDrafter drafter = new ClassDrafter(id -> answerAfter(id.equals("SLOW") ? 5_000 : 50, "S001"),
                Duration.ofMillis(500));
        List<ClassDrafter.Outcome> outcomes = drafter.draftAll(List.of("S001", "SLOW", "S001"));

        assertEquals("REVIEW_REQUIRED", outcomes.get(0).status());
        assertEquals("TIMEOUT", outcomes.get(1).status());
        assertEquals("REVIEW_REQUIRED", outcomes.get(2).status());
    }

    @Test
    void aFailedDraftIsReportedWithItsStatus() {
        ClassDrafter drafter = new ClassDrafter(id -> {
            FakeModelClient model = new FakeModelClient().then(FakeModelClient.text("not json"));
            return Fixtures.assistant(model, Fixtures.gradeBook()).draftFor(id);
        }, Duration.ofSeconds(2));
        assertEquals("INVALID_DRAFT", drafter.draftAll(List.of("S001")).get(0).status());
    }

    @Test
    void noMoreThanMaxParallelCallsRunAtOnce() {
        AtomicInteger running = new AtomicInteger();
        AtomicInteger peak = new AtomicInteger();
        ClassDrafter drafter = new ClassDrafter(id -> {
            peak.accumulateAndGet(running.incrementAndGet(), Math::max);
            try {
                return answerAfter(100, "S001");
            } finally {
                running.decrementAndGet();
            }
        }, Duration.ofSeconds(5));
        drafter.draftAll(List.of("S001", "S001", "S001", "S001", "S001", "S001", "S001", "S001"));
        assertTrue(peak.get() <= ClassDrafter.MAX_PARALLEL, "peak was " + peak.get());
    }
}
