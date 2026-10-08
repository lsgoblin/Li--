package edu.example.gradebook.ai;

/** A tool call the model asked for. Java decides whether it runs. */
public record ToolCall(String id, String name, String arguments) { }
