function filterProducts(products) {
  const lowerSearchText = searchText.toLowerCase();
  return products.filter((product) =>
    product.name.toLowerCase().includes(lowerSearchText)
  );
}

const products = [
  { name: "Laptop", price: 60000 },
  { name: "Mouse", price: 800 },
  { name: "Monitor", price: 12000 },
];

const searchText = "mouse";
const filteredProducts = filterProducts(products, searchText);

console.log(filteredProducts);

// test case

const testCases = [
  {
    input: [
      { name: "Laptop", price: 60000 },
      { name: "Mouse", price: 800 },
      { name: "Monitor", price: 12000 },
    ],
    searchText: "mouse",
    output: [{ name: "Mouse", price: 800 }],
  },
  {
    input: [
      { name: "Laptop", price: 60000 },
      { name: "Mouse", price: 800 },
      { name: "Monitor", price: 12000 },
    ],
    searchText: "Laptop",
    output: [{ name: "Laptop", price: 60000 }],
  },
];

testCases.forEach((testcase, index) => {
  const result = filterProducts(testcase.input, testcase.searchText);
  const passed = JSON.stringify(result) === JSON.stringify(testcase.output);

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
