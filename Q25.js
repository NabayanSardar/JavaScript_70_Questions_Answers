let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];

let updatedProducts = products.map(function(product) {
    return {
        name: product.name,
        price: product.price * 1.10
    };
});

console.log("Updated Products:", updatedProducts);