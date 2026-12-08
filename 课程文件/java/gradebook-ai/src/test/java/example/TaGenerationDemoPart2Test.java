package example;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class TaGenerationDemoPart2Test {

    @Test
    void normalizeReturnsEmptyStringForNull() {
        assertEquals("", TaGenerationDemo.normalize(null));
    }

    @Test
    void normalizeReturnsEmptyStringForEmptyString() {
        assertEquals("", TaGenerationDemo.normalize(""));
    }

    @Test
    void normalizeReturnsEmptyStringForWhitespaceOnly() {
        assertEquals("", TaGenerationDemo.normalize("   "));
        assertEquals("", TaGenerationDemo.normalize("\t\n"));
    }

    @Test
    void normalizeTrimsSurroundingWhitespace() {
        assertEquals("Alice", TaGenerationDemo.normalize(" Alice "));
    }
}
