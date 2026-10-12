package edu.example.gradebook.ai;

import edu.example.gradebook.Course;
import edu.example.gradebook.GradeBook;
import edu.example.gradebook.notes.HybridRetriever;

/** Opens one session per student. Every result is a draft for the teacher; nothing is published. */
public class FeedbackAssistant {

    private final ModelClient model;
    private final GradeBook gradeBook;
    private final Course course;
    private final HybridRetriever notes;

    public FeedbackAssistant(ModelClient model, GradeBook gradeBook, Course course, HybridRetriever notes) {
        this.model = model;
        this.gradeBook = gradeBook;
        this.course = course;
        this.notes = notes;
    }

    /** A new conversation about one student. It starts with no earlier messages. */
    public FeedbackSession open(String studentId) {
        return new FeedbackSession(model, gradeBook, course, notes, studentId);
    }

    /** One draft, no follow-ups. */
    public FeedbackSession.Result draftFor(String studentId) {
        return open(studentId).draft();
    }
}
