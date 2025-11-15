function wordPattern(pattern: string, str: string): boolean {
  const words = str.split(" ");
  if (pattern.length !== words.length) return false;

  const characterToWord = new Map<string, string>();
  const wordToCharacter = new Map<string, string>();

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
