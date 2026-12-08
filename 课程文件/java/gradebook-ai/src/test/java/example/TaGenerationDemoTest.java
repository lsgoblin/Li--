package example;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class TaGenerationDemoTest {

    @Test
    void normalizeReturnsEmptyStringForNull() {
        assertEquals("", TaGenerationDemo.normalize(null));
    }

    @Test
    void normalizeTrimsLeadingAndTrailingWhitespace() {
        assertEquals("hello", TaGenerationDemo.normalize("  hello  "));
    }

    @Test
    void normalizeReturnsEmptyStringForBlankInput() {
        assertEquals("", TaGenerationDemo.normalize("   "));
    }

    @Test
    void normalizeKeepsValueWithoutWhitespaceUnchanged() {
        assertEquals("hello world", TaGenerationDemo.normalize("hello world"));
    }

    @Test
    void clampReturnsValueWhenWithinRange() {
        assertEquals(5, TaGenerationDemo.clamp(5, 1, 10));
    }

    @Test
    void clampReturnsMinWhenValueIsBelowRange() {
        assertEquals(1, TaGenerationDemo.clamp(0, 1, 10));
    }

    @Test
    void clampReturnsMaxWhenValueIsAboveRange() {
        assertEquals(10, TaGenerationDemo.clamp(11, 1, 10));
    }

    @Test
    void clampReturnsBoundaryValuesWhenEqualToMinOrMax() {
        assertEquals(1, TaGenerationDemo.clamp(1, 1, 10));
        assertEquals(10, TaGenerationDemo.clamp(10, 1, 10));
    }

    @Test
    void clampSupportsEqualMinAndMax() {
        assertEquals(7, TaGenerationDemo.clamp(3, 7, 7));
        assertEquals(7, TaGenerationDemo.clamp(9, 7, 7));
    }

    @Test
    void clampThrowsWhenMinIsGreaterThanMax() {
        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> TaGenerationDemo.clamp(5, 10, 1)
        );
        assertEquals("min must be less than or equal to max", exception.getMessage());
    }
}
