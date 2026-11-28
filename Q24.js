let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];

let searchName = "Mobile";

let result = products.find(function(product) {
    return product.name === searchName;
});

console.log("Search Result:", result);