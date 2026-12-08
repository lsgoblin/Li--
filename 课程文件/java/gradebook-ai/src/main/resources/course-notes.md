# Course notes, weeks 1-3
# One passage per "## id | title" heading. The id is what the model cites.

## lists-1 | Lists: ordered elements
A list keeps its elements in insertion order and allows the same element twice.
ArrayList is the usual choice: get(i) reads by position and add(x) appends at the end.

## lists-2 | Removing elements while looping
Calling list.remove(x) inside a for-each loop over the same list throws ConcurrentModificationException.
Use an Iterator and iterator.remove(), or call list.removeIf(condition) instead.

## maps-1 | Maps: key-value pairs
A map stores key-value pairs. HashMap is the most common implementation.
put(key, value) adds or replaces an entry; get(key) returns the value, or null when the key is absent.

## maps-2 | Counting with a map
To count how often each word occurs, call map.merge(word, 1, Integer::sum),
or use getOrDefault(word, 0) + 1. Loop over entrySet() to read keys and values together.

## maps-3 | Keys need equals and hashCode
A HashMap finds a key through hashCode() and then equals(). Keys must implement both consistently.
Records and String already do; a class that overrides only equals breaks the map.

## sets-1 | Sets: no duplicates
A set holds each element at most once: adding an element that is already present changes nothing.
HashSet answers contains(x) quickly; TreeSet keeps its elements sorted.

## exceptions-1 | Checked and unchecked exceptions
A checked exception must be caught or declared with throws; the compiler enforces this.
Unchecked exceptions extend RuntimeException and usually signal a programming mistake.

## exceptions-2 | Catching exceptions with try and catch
Put the code that may fail in a try block and handle the failure in a catch block.
Catch the most specific exception first. try-with-resources closes a file even when an error occurs.

## exceptions-3 | Throwing with a clear message
When an argument is invalid, throw IllegalArgumentException with a message that names the bad value,
as GradeBook.addScore does for a score outside 0-100.

## records-1 | Records
A record is a compact, immutable data class. The compiler writes the constructor, accessors,
equals, hashCode and toString. A compact constructor can validate the fields.

## generics-1 | Generics
A List<String> accepts only strings: the compiler rejects add(42).
Generic methods such as <T> T first(List<T> items) work for any element type.

## junit-1 | Writing a JUnit 5 test
Annotate a method with @Test and compare the result with assertEquals(expected, actual).
One test checks one behaviour, and its name says which.

## junit-2 | Testing that code fails
assertThrows(IllegalArgumentException.class, () -> book.addScore("S001", 101)) passes
only when the call throws that exception.
