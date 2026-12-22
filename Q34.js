let products = [
    { name: "Laptop", stock: 5 },
    { name: "Mobile", stock: 0 },
    { name: "Mouse", stock: 60 },
    { name: "Keyboard", stock: 8 },
    { name: "Tablet", stock: 25 },
    { name: "Monitor", stock: 0 },
    { name: "Printer", stock: 55 },
];

let lowStock = products.filter(function(product) {
    return product.stock > 0 && product.stock < 10;
});

let zeroStock = products.filter(function(product) {
    return product.stock === 0;
});

let highStock = products.filter(function(product) {
    return product.stock > 50;
});

console.log("Stock Below 10:", lowStock);
console.log("Zero Stock:", zeroStock);
console.log("Stock Above 50:", highStock);