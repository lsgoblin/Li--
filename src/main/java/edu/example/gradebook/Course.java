package edu.example.gradebook;

import java.util.List;

/**
 * The exercises of the course, in the order their scores are recorded in the GradeBook.
 * New in lecture 2; GradeBook itself is unchanged.
 */
public record Course(List<String> topics) {

    public Course {
        topics = List.copyOf(topics);
    }

    /** The topic of the i-th recorded score, or "Exercise i+1" past the end of the list. */
    public String topicOf(int index) {
        return index < topics.size() ? topics.get(index) : "Exercise " + (index + 1);
    }

    public static Course weeks1to3() {
        return new Course(List.of("Maps", "Lists", "Exceptions"));
    }
}
