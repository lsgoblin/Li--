package edu.example.gradebook;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.OptionalDouble;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;

class GradeBookTest {

    private GradeBook book;

    @BeforeEach
    void setUp() {
        book = new GradeBook();
        book.addStudent(new Student("S001", "Alice"));
    }

    @Test
    void addsStudentWithIndependentScores() {
        Student student = new Student("S002", "Bob");
        book.addScore("S001", 80);

        book.addStudent(student);

        assertEquals(OptionalDouble.empty(), book.average("S002"));
        book.addScore("S002", 50);
        assertEquals(50.0, book.average("S002").getAsDouble());
        assertEquals(80.0, book.average("S001").getAsDouble());
        assertEquals(List.of(student), book.failingStudents());
    }

    @Test
    void rejectsNullStudent() {
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> book.addStudent(null));

        assertEquals("student must not be null", exception.getMessage());
        book.addScore("S001", 80);
        assertEquals(80.0, book.average("S001").getAsDouble());
    }

    @Test
    void rejectedDuplicateKeepsOriginalStudentAndScores() {
        book.addScore("S001", 50);

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> book.addStudent(new Student("S001", "Another Alice")));

        assertEquals("duplicate student id: S001", exception.getMessage());
        assertEquals(50.0, book.average("S001").getAsDouble());
        assertEquals(List.of(new Student("S001", "Alice")), book.failingStudents());
    }

    // AC1
    @Test
    void rejectsDuplicateStudentId() {
        assertThrows(IllegalArgumentException.class,
                () -> book.addStudent(new Student("S001", "Another Alice")));
    }

    // AC2: rejected and nothing recorded
    @ParameterizedTest
    @ValueSource(ints = {-1, 101})
    void rejectsOutOfRangeScore(int score) {
        assertThrows(IllegalArgumentException.class,
                () -> book.addScore("S001", score));
        assertTrue(book.average("S001").isEmpty());   // nothing recorded
    }

    // AC3
    @ParameterizedTest
    @ValueSource(ints = {0, 100})
    void acceptsBoundaryScores(int score) {
        assertDoesNotThrow(() -> book.addScore("S001", score));
        assertEquals(score, book.average("S001").getAsDouble());
    }

    // AC4
    @Test
    void rejectsScoreForUnknownStudent() {
        assertThrows(IllegalArgumentException.class, () -> book.addScore("S999", 80));
    }

    @Test
    void appendsScoresIncludingRepeatedValues() {
        book.addScore("S001", 80);
        book.addScore("S001", 80);
        book.addScore("S001", 20);

        assertEquals(60.0, book.average("S001").getAsDouble());
        assertEquals(80.0, book.averageWithoutLowest("S001").getAsDouble());
    }

    @ParameterizedTest
    @ValueSource(ints = {-1, 101, Integer.MIN_VALUE, Integer.MAX_VALUE})
    void rejectedScorePreservesExistingScores(int score) {
        book.addScore("S001", 70);
        book.addScore("S001", 90);

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> book.addScore("S001", score));

        assertEquals("score must be 0-100: " + score, exception.getMessage());
        assertEquals(80.0, book.average("S001").getAsDouble());
        assertEquals(80.0, book.averageWithoutLowest("S001").getAsDouble());
    }

    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = {" ", "S999"})
    void rejectsInvalidStudentIdWithoutChangingExistingScores(String studentId) {
        book.addScore("S001", 80);

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> book.addScore(studentId, 50));

        assertEquals("unknown student id: " + studentId, exception.getMessage());
        assertEquals(80.0, book.average("S001").getAsDouble());
    }

    @Test
    void rejectedScoreDoesNotCreateStudent() {
        assertThrows(IllegalArgumentException.class, () -> book.addScore("S999", 50));

        book.addStudent(new Student("S999", "Bob"));

        assertTrue(book.average("S999").isEmpty());
    }

    // AC5: below, equal to, and above the pass mark
    @ParameterizedTest
    @CsvSource({"59,false", "60,true", "61,true"})
    void passMarkBoundary(int score, boolean expected) {
        assertEquals(expected, GradeBook.isPassing(score));
    }

    // AC6
    @Test
    void averageIsNotRounded() {
        book.addScore("S001", 80);
        book.addScore("S001", 91);
        assertEquals(85.5, book.average("S001").getAsDouble());
    }

    // AC7
    @Test
    void averageIsEmptyWithoutScores() {
        assertEquals(OptionalDouble.empty(), book.average("S001"));
    }

    // AC8
    @Test
    void failingStudentsSortedById() {
        book.addStudent(new Student("S002", "Bob"));
        book.addStudent(new Student("S003", "Carol"));
        book.addStudent(new Student("S004", "Dan"));
        book.addScore("S002", 50);
        book.addScore("S001", 55);
        book.addScore("S003", 90);

        List<String> ids = book.failingStudents().stream().map(Student::id).toList();

        assertEquals(List.of("S001", "S002"), ids);
    }

    // AC9
    @Test
    void failingStudentsIsUnmodifiable() {
        book.addScore("S001", 40);
        List<Student> failing = book.failingStudents();
        assertThrows(UnsupportedOperationException.class,
                () -> failing.add(new Student("S005", "Eve")));
    }

    // AC10
    @Test
    void dropsLowestWithThreeScores() {
        book.addScore("S001", 70);
        book.addScore("S001", 80);
        book.addScore("S001", 90);
        assertEquals(85.0, book.averageWithoutLowest("S001").getAsDouble());
        assertEquals(80.0, book.average("S001").getAsDouble());
    }

    // AC11
    @Test
    void keepsAllWithTwoScores() {
        book.addScore("S001", 70);
        book.addScore("S001", 80);
        assertEquals(75.0, book.averageWithoutLowest("S001").getAsDouble());
    }

    // AC12
    @Test
    void dropsOnlyOneLowest() {
        book.addScore("S001", 60);
        book.addScore("S001", 60);
        book.addScore("S001", 90);
        assertEquals(75.0, book.averageWithoutLowest("S001").getAsDouble());
    }

    @Test
    void averageWithoutLowestIsEmptyWithoutScores() {
        assertTrue(book.averageWithoutLowest("S001").isEmpty());
    }
}
