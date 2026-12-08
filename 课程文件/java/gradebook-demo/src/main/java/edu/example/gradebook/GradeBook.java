package edu.example.gradebook;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

/** Stores the students and scores of one class. See .trae/specs/gradebook/spec.md. */
public class GradeBook {

    public static final int MIN_SCORE = 0;
    public static final int MAX_SCORE = 100;
    public static final int PASS_MARK = 60;

    private final Map<String, Student> students = new HashMap<>();
    private final Map<String, List<Integer>> scores = new HashMap<>();

    /** R1: student IDs are unique. */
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

    /** R2: a score is 0-100 and belongs to a known student. */
    public void addScore(String studentId, int score) {
        requireKnown(studentId);                       // AC4
        if (score < MIN_SCORE || score > MAX_SCORE) {  // AC2, AC3
            throw new IllegalArgumentException("score must be 0-100: " + score);
        }
        scores.get(studentId).add(score);
    }

    /** R4: unrounded average, or empty when the student has no scores. */
    public OptionalDouble average(String studentId) {
        requireKnown(studentId);
        return scores.get(studentId).stream()
                .mapToInt(Integer::intValue)
                .average();
    }

    /** R6: with three or more scores, drop one lowest score before averaging. */
    public OptionalDouble averageWithoutLowest(String studentId) {
        requireKnown(studentId);
        List<Integer> list = scores.get(studentId);
        if (list.size() < 3) {
            return average(studentId);
        }
        int sum = 0;
        for (int score : list) {
            sum += score;
        }
        int lowest = Collections.min(list);
        return OptionalDouble.of((double) (sum - lowest) / (list.size() - 1));
    }

    /** R3: 60 or more is passing. */
    public static boolean isPassing(double score) {
        return score >= PASS_MARK;                     // AC5: 60 passes
    }

    /** R5: students with an average below 60, sorted by ID, read-only. */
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

    private void requireKnown(String studentId) {
        if (!students.containsKey(studentId)) {
            throw new IllegalArgumentException("unknown student id: " + studentId);
        }
    }
}
