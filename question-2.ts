function groupAnagrams(words: string[]): string[][] {
  const map: { [key: string]: string[] } = [];

  for (let word of words) {
    const sortedWord = word.split("").sort().join("");
    if (!map[sortedWord]) {
      map[sortedWord] = [];
    }
    map[sortedWord].push(word);
  }

  return Object.values(map);
}

const words = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(groupAnagrams(words));
