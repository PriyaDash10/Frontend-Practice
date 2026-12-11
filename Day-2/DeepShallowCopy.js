const product = {
  name: "Iphone",
  price: 500000,

  specifications: {
    ram: "16GB",
    storage: "512GB",
  },
};

// Shallow copy
const product1 = { ...product };

product1.specifications.ram = "32GB";

console.log(product.specifications.ram);

// Deep copy
const product2 = structuredClone(product);

product2.specifications.ram = "64GB";

console.log(product.specifications.ram);
