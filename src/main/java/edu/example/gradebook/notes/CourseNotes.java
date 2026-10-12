package edu.example.gradebook.notes;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * Chunking: the notes file is split into passages at every "## id | title" heading.
 * Real systems split by heading or by a fixed length with some overlap; the idea is the same.
 */
public final class CourseNotes {

    private CourseNotes() { }

    public static List<Passage> load() {
        try (InputStream in = CourseNotes.class.getResourceAsStream("/course-notes.md")) {
            if (in == null) {
                throw new IllegalStateException("course-notes.md is missing from the classpath");
            }
            return parse(new String(in.readAllBytes(), StandardCharsets.UTF_8));
        } catch (IOException e) {
            throw new IllegalStateException("could not read the course notes", e);
        }
    }

    public static List<Passage> parse(String markdown) {
        List<Passage> passages = new ArrayList<>();
        String id = null;
        String title = null;
        StringBuilder body = new StringBuilder();
        for (String line : markdown.split("\n")) {
            if (line.startsWith("## ")) {
                if (id != null) {
                    passages.add(new Passage(id, title, body.toString().strip()));
                }
                String[] head = line.substring(3).split("\\|", 2);
                id = head[0].strip();
                title = head.length > 1 ? head[1].strip() : id;
                body.setLength(0);
            } else if (id != null && !line.startsWith("#")) {
                body.append(line.strip()).append(' ');
            }
        }
        if (id != null) {
            passages.add(new Passage(id, title, body.toString().strip()));
        }
        return List.copyOf(passages);
    }
}
