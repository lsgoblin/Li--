package edu.example.gradebook;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

/** Stores the students and scores of one class. Written in lecture 1; unchanged in lecture 2. */
public class GradeBook {

    public static final int MIN_SCORE = 0;
    public static final int MAX_SCORE = 100;
    public static final int PASS_MARK = 60;

    private final Map<String, Student> students = new HashMap<>();
    private final Map<String, List<Integer>> scores = new HashMap<>();

    public void addStudent(Student student) {
        if (student == null) {
            throw new IllegalArgumentException("student must not be null");
        }
        if (students.containsKey(student.id())) {
            throw new IllegalArgumentException("duplicate student id: " + student.id());
        }
        students.put(student.id(), student);
        scores.put(student.id(), new ArrayList<>());
    }

    public void addScore(String studentId, int score) {
        requireKnown(studentId);
        if (score < MIN_SCORE || score > MAX_SCORE) {
            throw new IllegalArgumentException("score must be 0-100: " + score);
        }
        scores.get(studentId).add(score);
    }

    /** Unrounded average, or empty when the student has no scores. */
    public OptionalDouble average(String studentId) {
        requireKnown(studentId);
        return scores.get(studentId).stream()
                .mapToInt(Integer::intValue)
                .average();
    }

    /** 60 or more is passing. */
    public static boolean isPassing(double score) {
        return score >= PASS_MARK;
    }

    /** Students whose average is below 60, sorted by id, read-only. */
    public List<Student> failingStudents() {
        List<Student> failing = new ArrayList<>();
        for (Student student : students.values()) {
            OptionalDouble avg = average(student.id());
            if (avg.isPresent() && !isPassing(avg.getAsDouble())) {
                failing.add(student);
            }
        }
        failing.sort(Comparator.comparing(Student::id));
        return List.copyOf(failing);
    }

    public Student student(String studentId) {
        requireKnown(studentId);
        return students.get(studentId);
    }

    /** A copy of this student's scores, oldest first. */
    public List<Integer> scoresOf(String studentId) {
        requireKnown(studentId);
        return List.copyOf(scores.get(studentId));
    }

    /** Average over every recorded score in the class, or empty when the class has no scores. */
    public OptionalDouble classAverage() {
        return scores.values().stream()
                .flatMap(List::stream)
                .mapToInt(Integer::intValue)
                .average();
    }

    private void requireKnown(String studentId) {
        if (!students.containsKey(studentId)) {
            throw new IllegalArgumentException("unknown student id: " + studentId);
        }
    }
}
