function wordPattern(pattern, str) {
  const words = str.split(" ");
  if (pattern.length !== words.length) return false;

  const characterToWord = new Map();
  const wordToCharacter = new Map();

  for (let i = 0; i < pattern.length; i++) {
    const character = pattern[i];
    const word = words[i];

    if (
      characterToWord.has(character) &&
      characterToWord.get(character) !== word
    ) {
      return false;
    }

    if (wordToCharacter.has(word) && wordToCharacter.get(word) !== character) {
      return false;
    }

    characterToWord.set(character, word);
    wordToCharacter.set(word, character);
  }

  return true;
}

const pattern = "abba";
const str = "dog cat cat dog";

console.log(wordPattern(pattern, str));

const testCases = [
  {
    pattern: "abba",
    str: "dog cat cat dog",
    expected: true,
  },
  {
    pattern: "abba",
    str: "dog cat cat fish",
    expected: false,
  },
  {
    pattern: "abba",
    str: "cow cow cow cow",
    expected: false,
  },
];

testCases.forEach((testcase, index) => {
  const result = wordPattern(testcase.pattern, testcase.str);
  const passed = result === testcase.expected;

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
