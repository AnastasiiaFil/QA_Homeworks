// Text where we want to search for sequences
const text = "Wonderful Joyful Happiness Time Task Apple";

// Regular expression:
// \b       -> word boundary (start of a word)
// [^aA\s]  -> any character EXCEPT:
//                                  - lowercase 'a'
//                                  - uppercase 'A'
//                                  - whitespace (space, tab, etc.)
// {6,}     -> sequence length: 6 or more characters
// \b       -> word boundary (end of a word)
// g        -> global flag (find all matches, not only the first one)
const pattern = /\b[^aA\s]{6,}\b/g;

// Using match() method to find all substrings that match the regular expression
const result = text.match(pattern);
console.log(result);