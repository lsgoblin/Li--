package edu.example.gradebook;

/** A student in one class. Records are immutable. */
public record Student(String id, String name) {

    public Student {
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("id must not be blank");
        }
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("name must not be blank");
        }
    }
}
