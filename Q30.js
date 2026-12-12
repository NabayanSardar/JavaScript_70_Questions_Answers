let products = [];

for (let i = 1; i <= 50; i++) {
    products.push("Product " + i);
}

let firstPage = products.slice(0, 10);
let secondPage = products.slice(10, 20);
let thirdPage = products.slice(20, 30);
let fourthPage = products.slice(30, 40);
let lastPage = products.slice(40, 50);

console.log("First 10 Products:", firstPage);
console.log("Second 10 Products:", secondPage);
console.log("Third 10 Products:", thirdPage);
console.log("Fourth 10 Products:", fourthPage);
console.log("Last 10 Products:", lastPage);