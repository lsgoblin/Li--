package edu.example.gradebook.ai;

/** Names the outcome of a failed run in words the teacher sees. */
public final class RunStatus {

    private RunStatus() { }

    public static String of(Throwable error) {
        if (error instanceof FeedbackValidator.InvalidFeedbackException) {
            return "INVALID_DRAFT";
        }
        if (error instanceof Tools.ToolScopeException) {
            return "TOOL_SCOPE";
        }
        if (error instanceof DeepSeekClient.ProviderException) {
            return "PROVIDER_ERROR";
        }
        if (error instanceof FeedbackSession.AssistantException e) {
            return e.status();
        }
        return "ERROR";
    }
}
