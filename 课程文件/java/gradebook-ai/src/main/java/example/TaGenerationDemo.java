package example;

public class TaGenerationDemo {
    public static String normalize(String value) {
        return value == null ? "" : value.trim();
    }

    public static int clamp(int value, int min, int max) {
        if (min > max) {
            throw new IllegalArgumentException("min must be less than or equal to max");
        }
        return Math.max(min, Math.min(value, max));
    }
}
