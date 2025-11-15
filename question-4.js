function frequencySort(arr) {
  const frequency = [];

  for (const num of arr) {
    frequency[num] = (frequency[num] || 0) + 1;
  }

  return arr.slice().sort((a, b) => {
    if (frequency[b] !== frequency[a]) {
      return frequency[b] - frequency[a];
    }
    return a - b;
  });
}

console.log(frequencySort([4, 5, 6, 5, 4, 3]));

console.log(frequencySort([4, 5, 6, 5, 4, 3]));
console.log(frequencySort([5, 7, 8, 10, 11]));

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

function testFrequencySort(testCases, expectedOutputs) {
  testCases.forEach((testCase, index) => {
    const result = frequencySort(testCase);
    const expectedOutput = expectedOutputs[index];

    const pass = isArraysEqual(result, expectedOutput);
    console.log(`Test case ${index + 1}: ${pass ? "Passed" : "Failed"}`);
  });
}

const testCases = [
  [4, 5, 6, 5, 4, 3],
  [5, 7, 8, 10, 11],
];

const expectedOutputs = [
  [4, 4, 5, 5, 3, 6],
  [5, 7, 8, 10, 11],
];

testFrequencySort(testCases, expectedOutputs);
