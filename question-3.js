function getValueByPath(obj, path) {
  const keys = path.split(".");

  let result = obj;

  for (let key of keys) {
    if (result && result.hasOwnProperty(key)) {
      result = result[key];
    } else {
      return undefined;
    }
  }

  return result;
}

const obj = { a: { b: { c: 42 } } };
console.log(getValueByPath(obj, "a.b.c"));
console.log(getValueByPath(obj, "a.x.c"));

// test case

const testCases = [
  {
    input: { a: { b: { c: 42 } } },
    path: "a.b.c",
    output: 42,
  },
  {
    input: { a: { b: { c: 42 } } },
    path: "a.x.c",
    output: undefined,
  },
];

testCases.forEach((testcase, index) => {
  const result = getValueByPath(testcase.input, testcase.path);
  const passed = JSON.stringify(result) === JSON.stringify(testcase.output);

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
  console;
});
