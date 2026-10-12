package edu.example.gradebook.ai;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.function.Function;

/**
 * Drafts feedback for many students at once. A model call can take many seconds, so the calls run
 * on a small thread pool: at most MAX_PARALLEL at a time (providers limit the request rate), and
 * Java waits a bounded time for each result. A slow student is reported as TIMEOUT; the others still finish.
 */
public class ClassDrafter {

    public static final int MAX_PARALLEL = 4;

    private final Function<String, FeedbackSession.Result> drafter;
    private final Duration waitPerStudent;

    public ClassDrafter(Function<String, FeedbackSession.Result> drafter, Duration waitPerStudent) {
        this.drafter = drafter;
        this.waitPerStudent = waitPerStudent;
    }

    public record Outcome(String studentId, String status, Feedback feedback, String reason) { }

    public List<Outcome> draftAll(List<String> studentIds) {
        ExecutorService pool = Executors.newFixedThreadPool(MAX_PARALLEL);
        try {
            List<Future<FeedbackSession.Result>> running = new ArrayList<>();
            for (String id : studentIds) {
                running.add(pool.submit(() -> drafter.apply(id)));   // returns at once; the call runs on the pool
            }
            List<Outcome> outcomes = new ArrayList<>();
            for (int i = 0; i < studentIds.size(); i++) {
                outcomes.add(waitFor(studentIds.get(i), running.get(i)));
            }
            return outcomes;
        } finally {
            pool.shutdownNow();
        }
    }

    private Outcome waitFor(String id, Future<FeedbackSession.Result> future) {
        try {
            FeedbackSession.Result result = future.get(waitPerStudent.toMillis(), TimeUnit.MILLISECONDS);
            return new Outcome(id, result.status(), result.feedback(), null);
        } catch (TimeoutException e) {
            future.cancel(true);   // stop waiting; do not block the whole class on one call
            return new Outcome(id, "TIMEOUT", null, "no answer within " + waitPerStudent.toSeconds() + " s");
        } catch (ExecutionException e) {
            return new Outcome(id, RunStatus.of(e.getCause()), null, e.getCause().getMessage());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return new Outcome(id, "INTERRUPTED", null, "interrupted");
        }
    }
}
