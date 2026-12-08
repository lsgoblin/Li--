package edu.example.gradebook.notes;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Vector search: every passage is embedded once; a query is embedded and compared by cosine similarity.
 * Comparing with every passage is fine for a dozen passages. A vector database (Milvus, pgvector,
 * Elasticsearch dense_vector) does the same job with an approximate index for millions.
 */
public class VectorIndex {

    private final EmbeddingModel embeddings;
    private final List<Passage> passages;
    private final List<float[]> vectors;

    public VectorIndex(List<Passage> passages, EmbeddingModel embeddings) {
        this.embeddings = embeddings;
        this.passages = List.copyOf(passages);
        this.vectors = embeddings.embed(passages.stream().map(p -> p.title() + "\n" + p.text()).toList());
    }

    public List<ScoredPassage> search(String query, int k) {
        float[] q = embeddings.embed(query);
        List<ScoredPassage> ranked = new ArrayList<>();
        for (int i = 0; i < passages.size(); i++) {
            double similarity = cosine(q, vectors.get(i));
            if (similarity > 0) {
                ranked.add(new ScoredPassage(passages.get(i), similarity));
            }
        }
        ranked.sort(Comparator.comparingDouble(ScoredPassage::score).reversed()
                .thenComparing(s -> s.passage().id()));
        return List.copyOf(ranked.subList(0, Math.min(k, ranked.size())));
    }

    static double cosine(float[] a, float[] b) {
        double dot = 0, na = 0, nb = 0;
        for (int i = 0; i < a.length; i++) {
            dot += a[i] * b[i];
            na += a[i] * a[i];
            nb += b[i] * b[i];
        }
        return na == 0 || nb == 0 ? 0 : dot / Math.sqrt(na * nb);
    }
}
