function flattenObject(obj, oldKey, result) {
  if (oldKey === void 0) {
    oldKey = "";
  }
  if (result === void 0) {
    result = {};
  }

  for (let key in obj) {
    const newKey = oldKey ? "".concat(oldKey, ".").concat(key) : key;

    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Array.isArray(obj[key])
    ) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}

const result = { a: { b: { c: 1 } }, d: 2 };

console.log(flattenObject(result));

// test case

const testCases = [
  {
    input: { a: { b: { c: 1 } }, d: 2 },
    output: { "a.b.c": 1, d: 2 },
  },
  {
    input: { x: { x: { d: 10 } }, f: 2 },
    output: { "x.x.d": 10, f: 2 },
  },
  {
    input: { A: { a: { C: 11 } }, d: 21 },
    output: { "A.a.C": 11, d: 21 },
  },
];

testCases.forEach((testcase, index) => {
  const result = flattenObject(testcase.input);
  const passed = JSON.stringify(result) === JSON.stringify(testcase.output);

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
