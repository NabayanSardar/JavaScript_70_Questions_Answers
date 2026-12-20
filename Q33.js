let products = [
    { name: "Laptop", category: "Electronics" },
    { name: "Mobile", category: "Electronics" },
    { name: "Shirt", category: "Clothing" },
    { name: "Shoes", category: "Footwear" },
    { name: "Jeans", category: "Clothing" },
    { name: "Headphones", category: "Electronics" },
    { name: "Socks", category: "Footwear" },
    { name: "Face Cream", category: "Beauty" },
];

let categories = [];

products.forEach(function(product) {
    if (!categories.includes(product.category)) {
        categories.push(product.category);
    }
});

console.log("Unique Categories:", categories);