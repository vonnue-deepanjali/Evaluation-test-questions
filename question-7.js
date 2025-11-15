function romanToInteger(roman) {
  const romanMap = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;
  let previousValue = 0;

  for (let i = roman.length - 1; i >= 0; i--) {
    const newValue = romanMap[roman[i]];

    if (newValue < previousValue) {
      total -= newValue;
    } else {
      total += newValue;
    }

    previousValue = newValue;
  }

  return total;
}

const roman = "MCMXCIV";
const integer = romanToInteger(roman);
console.log(`Integer value of ${roman}: ${integer}`);

// test case

const testCases = [
  { roman: "III", expected: 3 },
  { roman: "IV", expected: 4 },
  { roman: "IX", expected: 9 },
  { roman: "MMXXV", expected: 2025 },
];

testCases.forEach((testCase, index) => {
  const result = romanToInteger(testCase.roman);
  const passed = result === testCase.expected;
  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
