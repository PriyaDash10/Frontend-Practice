const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    stock: 5,
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    category: "Electronics",
    stock: 10,
  },
  {
    id: 3,
    name: "Shoes",
    price: 2000,
    category: "Fashion",
    stock: 0,
  },
  {
    id: 4,
    name: "Watch",
    price: 3000,
    category: "Fashion",
    stock: 8,
  },
  {
    id: 5,
    name: "Headphones",
    price: 1500,
    category: "Electronics",
    stock: 15,
  },
];
//forEach()-doesnt create new array,execute callback for each element
products.forEach(function (product) {
  console.log(product.name);
});

products.forEach((product) => {
  console.log(product.name + "- ₹" + product.price);
});

products.forEach((product, index) => {
  console.log(index + 1, product.name);
});

//map()--gives a new array
//Increase every product price by 10%
const updatedProducts = products.map((product) => {
  return {
    ...product,
    price: product.price + product.price * 0.1,
  };
});
console.log(updatedProducts);

//filter()-filter array elements based on condition

//Get products with price greater than ₹5,000

const expensiveProducts = products.filter((product) => {
  return product.price > 5000;
});
console.log(expensiveProducts);

//Suppose a user searches for a product by entering a keyword.

function searchProducts(products, searchText) {
  return products.filter((product)=>{
    return product.name.toLowerCase().includes(searchText.toLowerCase());
  });
}
console.log(searchProducts(products,"mob"));

//Calculate total quantity in stock
const totalStock=products.reduce((total,product)=>{
    return total+product.stock;

},0);
console.log(totalStock);

//find()
const users = [
    { id: 1, username: "Priya", email: "priya@gmail.com" },
    { id: 2, username: "Rahul", email: "rahul@gmail.com" },
    { id: 3, username: "Amit", email: "amit@gmail.com" }
];

function getUserByEmail(email){
    return users.find((user)=>{
        return user.email===email;
    });
}

console.log(getUserByEmail("priya@gmail.com"));
//some()--returns true or false
const result = products.some((product) => {
  return product.stock === 99;
});
console.log(result);

//every()

const results = products.every((product) => {
  return product.stock > 5;
});
console.log(results);

//flat()-convert a nested array into a single-level array
const numbers = [1, 2, [3, 4, [5, 6]]];

const ans = numbers.flat();
//flat() removes only one level by default.
console.log(ans);

const res = numbers.flat(2);

console.log(res);
//flatten all the levels-use infinity
const num = [1, [2, [3, [4, [5]]]]];

const r = numbers.flat(Infinity);

console.log(r);

//flatMap()-combines map() and flat()
const n = [1, 2, 3];
const a = n.flatMap((numberr) => {
  return [numberr, numberr * 2];
});
console.log(a);

//sort()

const names = ["Priya", "Rahul", "Amit", "Sneha"];
names.sort();
console.log(names);
//sort numbers

const p =[1,22,31,11,2];
p.sort();
console.log(p);
//js sorts them as string by default

p.sort((a,b)=>{
    return a-b;
});
console.log(p);

p.sort((a,b)=>{
    return b-a;
});
console.log(p);
