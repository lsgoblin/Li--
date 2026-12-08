package edu.example.gradebook.notes;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Keyword search with an inverted index: term -> (passage id -> how often the term occurs there).
 * Passages are scored with BM25, the default ranking in Lucene and Elasticsearch.
 */
public class KeywordIndex {

    private static final double K1 = 1.2;   // how quickly repeated terms stop adding score
    private static final double B = 0.75;   // how much long passages are penalised

    private final Map<String, Map<String, Integer>> postings = new HashMap<>();
    private final Map<String, Integer> lengths = new HashMap<>();
    private final Map<String, Passage> byId = new HashMap<>();
    private final double averageLength;

    public KeywordIndex(List<Passage> passages) {
        for (Passage passage : passages) {
            List<String> terms = Text.terms(passage.title() + " " + passage.text());
            lengths.put(passage.id(), terms.size());
            byId.put(passage.id(), passage);
            for (String term : terms) {
                postings.computeIfAbsent(term, t -> new HashMap<>()).merge(passage.id(), 1, Integer::sum);
            }
        }
        averageLength = lengths.values().stream().mapToInt(Integer::intValue).average().orElse(1);
    }

    /** The ids of the passages that contain this term. Shown on the slide as one row of the index. */
    public Map<String, Integer> postingsFor(String term) {
        return Map.copyOf(postings.getOrDefault(term, Map.of()));
    }

    public List<ScoredPassage> search(String query, int k) {
        Map<String, Double> scores = new HashMap<>();
        int n = lengths.size();
        for (String term : Text.terms(query)) {
            Map<String, Integer> hits = postings.getOrDefault(term, Map.of());
            // Rare terms matter more than common ones.
            double idf = Math.log(1 + (n - hits.size() + 0.5) / (hits.size() + 0.5));
            for (Map.Entry<String, Integer> hit : hits.entrySet()) {
                int tf = hit.getValue();
                double length = lengths.get(hit.getKey());
                double score = idf * tf * (K1 + 1) / (tf + K1 * (1 - B + B * length / averageLength));
                scores.merge(hit.getKey(), score, Double::sum);
            }
        }
        return top(scores, k);
    }

    private List<ScoredPassage> top(Map<String, Double> scores, int k) {
        List<ScoredPassage> ranked = new ArrayList<>();
        scores.forEach((id, score) -> ranked.add(new ScoredPassage(byId.get(id), score)));
        ranked.sort(Comparator.comparingDouble(ScoredPassage::score).reversed()
                .thenComparing(s -> s.passage().id()));
        return List.copyOf(ranked.subList(0, Math.min(k, ranked.size())));
    }
}
