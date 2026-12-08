package edu.example.gradebook.notes;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * A hand-written stand-in for an embedding model, so the lesson runs offline and the same way every time.
 * Each dimension is one concept, and a short word list says which words point towards it.
 * A real embedding model learns thousands of such dimensions from data; nobody writes them by hand.
 */
public class ToyEmbeddingModel implements EmbeddingModel {

    static final Map<String, Set<String>> CONCEPTS = new LinkedHashMap<>();

    static {
        CONCEPTS.put("list", Set.of("list", "arraylist", "linkedlist", "position", "order", "ordered", "sequence"));
        CONCEPTS.put("map", Set.of("map", "hashmap", "treemap", "key", "value", "pair", "dictionary", "lookup",
                "entry", "entryset"));
        CONCEPTS.put("set", Set.of("set", "hashset", "treeset", "duplicate", "unique", "membership", "contain"));
        CONCEPTS.put("error", Set.of("exception", "throw", "throwing", "catch", "catching", "caught", "try", "error", "fail",
                "failure", "crash"));
        CONCEPTS.put("loop", Set.of("loop", "iterate", "iterator", "iteration", "foreach", "remove", "removeif"));
        CONCEPTS.put("count", Set.of("count", "counting", "frequency", "occur", "occurrence", "tally", "merge"));
        CONCEPTS.put("test", Set.of("test", "junit", "assert", "assertequal", "assertthrow", "check"));
        CONCEPTS.put("data", Set.of("record", "immutable", "accessor", "field", "constructor", "class"));
        CONCEPTS.put("type", Set.of("generic", "type", "compiler", "compile", "string"));
    }

    @Override
    public List<float[]> embed(List<String> texts) {
        List<float[]> vectors = new ArrayList<>();
        for (String text : texts) {
            vectors.add(vector(text));
        }
        return vectors;
    }

    private static float[] vector(String text) {
        float[] v = new float[CONCEPTS.size()];
        for (String term : Text.terms(text)) {
            int dim = 0;
            for (Map.Entry<String, Set<String>> concept : CONCEPTS.entrySet()) {
                if (concept.getValue().contains(term)
                        // "ConcurrentModificationException" still points at the error concept.
                        || (concept.getKey().equals("error") && term.endsWith("exception"))) {
                    v[dim] += 1;
                }
                dim++;
            }
        }
        return v;
    }
}
