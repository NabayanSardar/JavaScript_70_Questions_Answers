let products = [
    { name: "Laptop", category: "Electronics" },
    { name: "Mobile", category: "Electronics" },
    { name: "Shirt", category: "Clothing" },
    { name: "Jeans", category: "Clothing" },
    { name: "Shoes", category: "Footwear" }
];

let categoryCount = {};

products.forEach(function(product) {
    let category = product.category;

    if (categoryCount[category]) {
        categoryCount[category]++;
    }
    else {
        categoryCount[category] = 1;
    }
});

console.log("Category-wise Product Count:", categoryCount);