package edu.example.gradebook.notes;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

/**
 * A real embedding model behind an OpenAI-compatible /embeddings endpoint.
 * Default: BAAI/bge-m3 on SiliconFlow. Change EMBEDDING_BASE_URL and EMBEDDING_MODEL for another provider.
 */
public class HttpEmbeddingModel implements EmbeddingModel {

    private static final ObjectMapper MAPPER = new ObjectMapper();
    private static final Duration TIMEOUT = Duration.ofSeconds(30);

    private final String baseUrl;
    private final String model;
    private final String apiKey;
    private final HttpClient http = HttpClient.newHttpClient();

    public HttpEmbeddingModel(String baseUrl, String model, String apiKey) {
        this.baseUrl = baseUrl;
        this.model = model;
        this.apiKey = apiKey;
    }

    public static HttpEmbeddingModel fromEnvironment() {
        String key = System.getenv("EMBEDDING_API_KEY");
        if (key == null || key.isBlank()) {
            return null;
        }
        return new HttpEmbeddingModel(
                System.getenv().getOrDefault("EMBEDDING_BASE_URL", "https://api.siliconflow.cn/v1"),
                System.getenv().getOrDefault("EMBEDDING_MODEL", "BAAI/bge-m3"), key);
    }

    public String model() {
        return model;
    }

    @Override
    public List<float[]> embed(List<String> texts) {
        try {
            ObjectNode body = MAPPER.createObjectNode().put("model", model);
            texts.forEach(body.putArray("input")::add);
            HttpRequest request = HttpRequest.newBuilder(URI.create(baseUrl + "/embeddings"))
                    .timeout(TIMEOUT)
                    .header("Authorization", "Bearer " + apiKey)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(MAPPER.writeValueAsString(body)))
                    .build();
            HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                throw new IllegalStateException("embedding provider returned HTTP " + response.statusCode()
                        + (response.statusCode() == 401 ? " (check EMBEDDING_API_KEY)" : ""));
            }
            return parse(response.body());
        } catch (java.io.IOException e) {
            throw new IllegalStateException("embedding request failed: " + e.getMessage(), e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("interrupted while waiting for the embedding provider", e);
        }
    }

    /** Reads {"data":[{"index":0,"embedding":[...]}, ...]} in index order. */
    public static List<float[]> parse(String body) {
        try {
            JsonNode data = MAPPER.readTree(body).path("data");
            List<float[]> vectors = new ArrayList<>();
            for (int i = 0; i < data.size(); i++) {
                vectors.add(null);
            }
            for (JsonNode item : data) {
                JsonNode values = item.path("embedding");
                float[] v = new float[values.size()];
                for (int i = 0; i < v.length; i++) {
                    v[i] = (float) values.get(i).asDouble();
                }
                vectors.set(item.path("index").asInt(), v);
            }
            if (vectors.isEmpty() || vectors.contains(null)) {
                throw new IllegalStateException("the embedding response has no usable data");
            }
            return vectors;
        } catch (IllegalStateException e) {
            throw e;
        } catch (Exception e) {
            throw new IllegalStateException("could not parse the embedding response", e);
        }
    }
}
