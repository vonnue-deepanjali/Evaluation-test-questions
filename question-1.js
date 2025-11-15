function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const limit = Math.sqrt(num);
  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function findNthPrime(n) {
  let count = 0;
  let num = 1;

  while (count < n) {
    num++;
    if (isPrime(num)) {
      count++;
    }
  }

  return num;
}

const nthPrime1 = 10001;
const nthPrime2 = 100;

console.log(findNthPrime(nthPrime1));
console.log(findNthPrime(nthPrime2));

// tets case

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

function testfindNthPrime(testCases, expectedOutputs) {
  testCases.forEach((testCase, index) => {
    const result = findNthPrime(testCase);
    const expectedOutput = expectedOutputs[index];

    const pass = isArraysEqual(result, expectedOutput);
    console.log(`Test case ${index + 1}: ${pass ? "Passed" : "Failed"}`);
  });
}

const testCases = [10001, 100];

const expectedOutputs = [104743, 541];

testfindNthPrime(testCases, expectedOutputs);
