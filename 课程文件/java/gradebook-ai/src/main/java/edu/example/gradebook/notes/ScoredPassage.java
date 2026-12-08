package edu.example.gradebook.notes;

/** A passage and its score in one ranking. Scores from different rankings are not comparable. */
public record ScoredPassage(Passage passage, double score) { }
