package edu.example.gradebook.ai;

import edu.example.gradebook.Course;
import edu.example.gradebook.GradeBook;
import edu.example.gradebook.Student;
import edu.example.gradebook.notes.CourseNotes;
import edu.example.gradebook.notes.HybridRetriever;
import edu.example.gradebook.notes.ToyEmbeddingModel;

/** Shared test data: the course notes with the offline toy embedding, and a small grade book. */
final class Fixtures {

    private Fixtures() { }

    static HybridRetriever notes() {
        return HybridRetriever.over(CourseNotes.load(), new ToyEmbeddingModel());
    }

    /** Alice passes (72, 85, 90); Bob fails (45, 55, 50). Exercises: Maps, Lists, Exceptions. */
    static GradeBook gradeBook() {
        GradeBook book = new GradeBook();
        book.addStudent(new Student("S001", "Alice"));
        book.addStudent(new Student("S002", "Bob"));
        for (int score : new int[]{72, 85, 90}) {
            book.addScore("S001", score);
        }
        for (int score : new int[]{45, 55, 50}) {
            book.addScore("S002", score);
        }
        return book;
    }

    static FeedbackAssistant assistant(ModelClient model, GradeBook book) {
        return new FeedbackAssistant(model, book, Course.weeks1to3(), notes());
    }

    /** A valid draft; both students' weakest topic is Maps, so maps-1 is in the context. */
    static String draft(String risk) {
        return """
                {"summary":"Average 82 over 3 exercises.",
                 "strength":"Hands in every exercise.",
                 "suggestion":"Reread maps-1 and redo the Maps exercise.",
                 "risk":"%s",
                 "evidence":["gradebook","maps-1"]}""".formatted(risk);
    }
}
