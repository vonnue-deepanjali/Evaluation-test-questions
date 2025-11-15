function isEven(n) {
  return (n & 1) === 0;
}

console.log(isEven(2));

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

function testIsEven(testCases, expectedOutputs) {
  testCases.forEach((testCase, index) => {
    const result = isEven(testCase);
    const expectedOutput = expectedOutputs[index];

    const pass = isArraysEqual(result, expectedOutput);
    console.log(`Test case ${index + 1}: ${pass ? "Passed" : "Failed"}`);
  });
}

const testCases = [11, 10, 24, 1, 4, 9];

const expectedOutputs = [false, true, true, false, true, false];

testIsEven(testCases, expectedOutputs);
