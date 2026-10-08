package edu.example.gradebook.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * A real provider call. Two HTTP layers are visible here:
 * Java talks to the provider, and the provider answers with an envelope.
 *
 * The API key is read from the environment and never written into code, slides or git.
 */
public class DeepSeekClient implements ModelClient {

    private static final ObjectMapper MAPPER = new ObjectMapper();
    private static final Duration TIMEOUT = Duration.ofSeconds(45);

    private final String baseUrl;
    private final String model;
    private final String apiKey;
    private final HttpClient http = HttpClient.newHttpClient();

    public DeepSeekClient(String baseUrl, String model, String apiKey) {
        this.baseUrl = baseUrl;
        this.model = model;
        this.apiKey = apiKey;
    }

    /** Builds the client from environment variables, or returns null when no key is configured. */
    public static DeepSeekClient fromEnvironment() {
        String key = System.getenv("DEEPSEEK_API_KEY");
        if (key == null || key.isBlank()) {
            return null;
        }
        String base = System.getenv().getOrDefault("DEEPSEEK_BASE_URL", "https://api.deepseek.com");
        String model = System.getenv().getOrDefault("DEEPSEEK_MODEL", "deepseek-flash");
        return new DeepSeekClient(base, model, key);
    }

    /** The request body. Visible so the demo can print exactly what is sent. */
    public String requestBody(List<Message> messages, List<ToolDefinition> tools) {
        try {
            ObjectNode root = MAPPER.createObjectNode();
            root.put("model", model);
            // DeepSeek enables thinking mode by default. With tools, thinking mode requires every
            // earlier reasoning_content to be sent back, or the API answers 400. The lesson keeps
            // the protocol small, so thinking is switched off here.
            root.putObject("thinking").put("type", "disabled");
            ArrayNode array = root.putArray("messages");
            for (Message message : messages) {
                ObjectNode node = array.addObject();
                node.put("role", message.role());
                if (message.content() != null) {
                    node.put("content", message.content());
                }
                for (Map.Entry<String, Object> entry : message.extra().entrySet()) {
                    node.set(entry.getKey(), MAPPER.valueToTree(entry.getValue()));
                }
            }
            if (!tools.isEmpty()) {
                ArrayNode toolArray = root.putArray("tools");
                for (ToolDefinition tool : tools) {
                    toolArray.add(MAPPER.valueToTree(tool.toProviderFormat()));
                }
                root.put("stream", false);
            }
            return MAPPER.writeValueAsString(root);
        } catch (Exception e) {
            throw new IllegalStateException("could not build the request body", e);
        }
    }

    @Override
    public ModelTurn complete(List<Message> messages, List<ToolDefinition> tools) {
        HttpRequest request = HttpRequest.newBuilder(URI.create(baseUrl + "/chat/completions"))
                .timeout(TIMEOUT)
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody(messages, tools)))
                .build();
        try {
            HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                throw new ProviderException("provider returned HTTP " + response.statusCode()
                        + hint(response.statusCode()));
            }
            return parseEnvelope(response.body());
        } catch (java.io.IOException e) {
            throw new ProviderException("provider request failed: " + e.getMessage(), e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ProviderException("interrupted while waiting for the provider", e);
        }
    }

    /** Parses the provider envelope and, inside it, the model's tool calls or text. */
    public static ModelTurn parseEnvelope(String body) {
        try {
            JsonNode choice = MAPPER.readTree(body).path("choices").path(0);
            if (choice.isMissingNode()) {
                throw new ProviderException("the provider returned no choices");
            }
            String finishReason = choice.path("finish_reason").asText("unknown");
            JsonNode message = choice.path("message");
            String content = message.path("content").isMissingNode() || message.path("content").isNull()
                    ? null : message.path("content").asText();
            List<ToolCall> calls = new ArrayList<>();
            for (JsonNode call : message.path("tool_calls")) {
                calls.add(new ToolCall(
                        call.path("id").asText(),
                        call.path("function").path("name").asText(),
                        call.path("function").path("arguments").asText("{}")));
            }
            JsonNode reasoning = message.path("reasoning_content");
            String reasoningContent = reasoning.isTextual() ? reasoning.asText() : null;
            return new ModelTurn(content, calls, finishReason, reasoningContent);
        } catch (ProviderException e) {
            throw e;
        } catch (Exception e) {
            throw new ProviderException("could not parse the provider response", e);
        }
    }

    private static String hint(int status) {
        return switch (status) {
            case 401 -> " (check DEEPSEEK_API_KEY)";
            case 402 -> " (the account balance is too low)";
            case 429 -> " (rate limited; wait and retry)";
            case 400 -> " (the request body was rejected)";
            default -> status >= 500 ? " (provider-side error; retry later)" : "";
        };
    }

    /** The provider could not give us a usable result. */
    public static class ProviderException extends RuntimeException {
        public ProviderException(String message) {
            super(message);
        }

        public ProviderException(String message, Throwable cause) {
            super(message, cause);
        }
    }
}
