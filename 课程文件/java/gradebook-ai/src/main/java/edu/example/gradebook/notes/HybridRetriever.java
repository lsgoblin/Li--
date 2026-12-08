package edu.example.gradebook.notes;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Hybrid search: run keyword search and vector search, then merge the two rankings with
 * Reciprocal Rank Fusion. RRF uses only positions, because BM25 scores and cosine similarities
 * are on different scales and cannot be added directly.
 */
public class HybridRetriever {

    public static final int RRF_K = 60;      // the usual constant; larger values flatten the ranks
    private static final int WINDOW = 10;    // how many results each search contributes

    private final KeywordIndex keyword;
    private final VectorIndex vector;

    public HybridRetriever(KeywordIndex keyword, VectorIndex vector) {
        this.keyword = keyword;
        this.vector = vector;
    }

    public static HybridRetriever over(List<Passage> passages, EmbeddingModel embeddings) {
        return new HybridRetriever(new KeywordIndex(passages), new VectorIndex(passages, embeddings));
    }

    public KeywordIndex keyword() {
        return keyword;
    }

    public VectorIndex vector() {
        return vector;
    }

    public List<ScoredPassage> search(String query, int k) {
        Map<String, Double> fused = new HashMap<>();
        Map<String, Passage> byId = new HashMap<>();
        for (List<ScoredPassage> ranking : List.of(keyword.search(query, WINDOW), vector.search(query, WINDOW))) {
            for (int rank = 1; rank <= ranking.size(); rank++) {
                Passage p = ranking.get(rank - 1).passage();
                fused.merge(p.id(), 1.0 / (RRF_K + rank), Double::sum);
                byId.put(p.id(), p);
            }
        }
        List<ScoredPassage> merged = new ArrayList<>();
        fused.forEach((id, score) -> merged.add(new ScoredPassage(byId.get(id), score)));
        merged.sort(Comparator.comparingDouble(ScoredPassage::score).reversed()
                .thenComparing(s -> s.passage().id()));
        return List.copyOf(merged.subList(0, Math.min(k, merged.size())));
    }
}
