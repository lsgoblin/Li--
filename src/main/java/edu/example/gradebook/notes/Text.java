package edu.example.gradebook.notes;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/** Turns text into search terms. Keyword search and the toy embedding use the same rules. */
public final class Text {

    private static final Set<String> STOP_WORDS = Set.of(
            "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "how", "i", "in", "is", "it",
            "its", "of", "on", "or", "that", "the", "this", "to", "what", "when", "with", "while", "do", "does");

    private Text() { }

    /** Lower case, split on anything that is not a letter or digit, drop stop words, strip a plural "s". */
    public static List<String> terms(String text) {
        List<String> terms = new ArrayList<>();
        for (String word : text.toLowerCase(Locale.ROOT).split("[^a-z0-9]+")) {
            if (word.isEmpty() || STOP_WORDS.contains(word)) {
                continue;
            }
            if (word.length() > 3 && word.endsWith("s") && !word.endsWith("ss")) {
                word = word.substring(0, word.length() - 1);
            }
            terms.add(word);
        }
        return terms;
    }
}
