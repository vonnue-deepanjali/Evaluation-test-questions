function findLongestChain(arr) {
  if (arr.length === 0) return { List: [], length: 0 };

  const length = Array(arr.length).fill(1);
  const previousIndex = Array(arr.length).fill(-1);

  let maxLength = 1;
  let maxIndex = 0;

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i] && length[j] + 1 > length[i]) {
        length[i] = length[j] + 1;
        previousIndex[i] = j;
      }
    }

    if (length[i] > maxLength) {
      maxLength = length[i];
      maxIndex = i;
    }
  }

  const longestSequence = [];
  let currentIndex = maxIndex;
  while (currentIndex !== -1) {
    longestSequence.push(arr[currentIndex]);
    currentIndex = previousIndex[currentIndex];
  }

  longestSequence.reverse();

  return { List: longestSequence, length: maxLength };
}
console.log(findLongestChain([5, 1, 2, 3, 0, 4, 6]));

// test case

const testCases = [
  {
    input: [5, 1, 2, 3, 0, 4, 6],
    output: { List: [1, 2, 3, 4, 6], length: 5 },
  },
  {
    input: [11, 1, 4, 5, 5, 7, 23],
    output: { List: [1, 4, 5, 7, 23], length: 5 },
  },
  {
    input: [21, 0, 25, 36, 5, 47, 33],
    output: { List: [21, 25, 36, 47], length: 4 },
  },
];

testCases.forEach((testcase, index) => {
  const result = findLongestChain(testcase.input);
  const passed = JSON.stringify(result) === JSON.stringify(testcase.output);

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
