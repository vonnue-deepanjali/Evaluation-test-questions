function groupAnagrams(words) {
  const map = [];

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

// test case

function isArraysEqual(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return arr1 === arr2;
  }

  if (arr1.length !== arr2.length) return false;

  for (let i = 0; i < arr1.length; i++) {
    if (!isArraysEqual(arr1[i], arr2[i])) {
      return false;
    }
  }
  return true;
}

function testGroupAnagrams(testCases, expectedOutputs) {
  testCases.forEach((testCase, index) => {
    const result = groupAnagrams(testCase);
    const expectedOutput = expectedOutputs[index];

    const pass = isArraysEqual(result, expectedOutput);
    console.log(`Test case ${index + 1}: ${pass ? "Passed" : "Failed"}`);
  });
}

const testCases = [
  ["eat", "tea", "tan", "ate", "nat", "bat"],
  ["dog", "god", "mat", "tam"],
];

const expectedOutputs = [
  [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
  [
    ["dog", "god"],
    ["mat", "tam"],
  ],
];

testGroupAnagrams(testCases, expectedOutputs);
