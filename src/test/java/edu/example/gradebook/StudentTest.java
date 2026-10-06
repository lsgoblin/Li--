package edu.example.gradebook;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class StudentTest {

    @Test
    void keepsIdAndName() {
        Student s = new Student("S001", "Alice");
        assertEquals("S001", s.id());
        assertEquals("Alice", s.name());
    }

    @Test
    void rejectsBlankId() {
        assertThrows(IllegalArgumentException.class, () -> new Student(" ", "Alice"));
        assertThrows(IllegalArgumentException.class, () -> new Student(null, "Alice"));
    }

    @Test
    void rejectsBlankName() {
        assertThrows(IllegalArgumentException.class, () -> new Student("S001", ""));
    }
}
