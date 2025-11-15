interface Product {
  name: string;
  price: number;
}

function filterProducts(products: Product[], searchText: string): Product[] {
  const lowerSearchText = searchText.toLowerCase();
  return products.filter((product) =>
    product.name.toLowerCase().includes(lowerSearchText)
  );
}

const products: Product[] = [
  { name: "Laptop", price: 60000 },
  { name: "Mouse", price: 800 },
  { name: "Monitor", price: 12000 },
];

const searchText = "lap";
const filteredProducts = filterProducts(products, searchText);

console.log(filteredProducts);
