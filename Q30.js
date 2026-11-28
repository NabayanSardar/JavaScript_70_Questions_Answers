let products = [];

for (let i = 1; i <= 50; i++) {
    products.push("Product " + i);
}

let firstPage = products.slice(0, 10);
let secondPage = products.slice(10, 20);
let lastPage = products.slice(40, 50);

console.log("First 10 Products:", firstPage);
console.log("Next 10 Products:", secondPage);
console.log("Last 10 Products:", lastPage);