package edu.example.gradebook.notes;

import java.util.List;

/**
 * Turns text into a vector, so that texts with similar meaning get nearby vectors.
 * {@link ToyEmbeddingModel} works offline for class and tests; {@link HttpEmbeddingModel} calls a real model.
 */
public interface EmbeddingModel {

    List<float[]> embed(List<String> texts);

    default float[] embed(String text) {
        return embed(List.of(text)).get(0);
    }

    /** The real model when EMBEDDING_API_KEY is set, otherwise the offline toy. */
    static EmbeddingModel fromEnvironment() {
        HttpEmbeddingModel real = HttpEmbeddingModel.fromEnvironment();
        return real != null ? real : new ToyEmbeddingModel();
    }
}
