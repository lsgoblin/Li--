package edu.example.gradebook.notes;

/** One chunk of the course notes. The id is what a draft cites as evidence. */
public record Passage(String id, String title, String text) { }
