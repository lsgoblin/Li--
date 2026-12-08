package edu.example.gradebook.notes;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.HashSet;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Keyword search, vector search and their fusion, on the real course notes, offline. */
class RetrievalTest {

    private final List<Passage> passages = CourseNotes.load();
    private final HybridRetriever retriever = HybridRetriever.over(passages, new ToyEmbeddingModel());

    private static String top(List<ScoredPassage> ranking) {
        return ranking.isEmpty() ? "-" : ranking.get(0).passage().id();
    }

    @Test
    void theNotesAreSplitIntoPassagesWithUniqueIds() {
        assertEquals(13, passages.size());
        assertEquals(passages.size(), new HashSet<>(passages.stream().map(Passage::id).toList()).size());
        assertTrue(passages.stream().noneMatch(p -> p.text().isBlank()));
    }

    @Test
    void theInvertedIndexListsThePassagesThatContainATerm() {
        assertTrue(retriever.keyword().postingsFor("hashmap").containsKey("maps-1"));
        assertTrue(retriever.keyword().postingsFor("dictionary").isEmpty());
    }

    @Test
    void keywordSearchFindsAnExactIdentifier() {
        assertEquals("lists-2", top(retriever.keyword().search("ConcurrentModificationException", 3)));
    }

    @Test
    void keywordSearchMissesASynonym() {
        assertTrue(retriever.keyword().search("dictionary lookup", 3).isEmpty());
    }

    @Test
    void vectorSearchFindsASynonym() {
        assertTrue(top(retriever.vector().search("dictionary lookup", 3)).startsWith("maps-"));
    }

    @Test
    void vectorSearchAloneMissesTheExactIdentifier() {
        assertTrue(!top(retriever.vector().search("ConcurrentModificationException", 3)).equals("lists-2"));
    }

    @Test
    void hybridSearchGetsBothRight() {
        assertTrue(top(retriever.search("dictionary lookup", 3)).startsWith("maps-"));
        assertEquals("lists-2", top(retriever.search("ConcurrentModificationException", 3)));
    }

    @Test
    void reciprocalRankFusionAddsOneOverSixtyPlusRank() {
        // lists-2 is 1st by keyword; by vector it is somewhere below the top.
        double fused = retriever.search("ConcurrentModificationException", 1).get(0).score();
        assertTrue(fused > 1.0 / (HybridRetriever.RRF_K + 1), "more than a keyword-only hit");
        assertTrue(fused <= 2.0 / (HybridRetriever.RRF_K + 1), "at most first place in both lists");
    }

    @Test
    void anEmbeddingResponseIsReadInIndexOrder() {
        String body = """
                {"data":[{"index":1,"embedding":[0.0,1.0]},{"index":0,"embedding":[1.0,0.0]}]}""";
        List<float[]> vectors = HttpEmbeddingModel.parse(body);
        assertEquals(1.0f, vectors.get(0)[0]);
        assertEquals(1.0f, vectors.get(1)[1]);
    }
}
