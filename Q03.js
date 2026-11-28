let price = 12000;
let discount = 0;

if (price > 10000) {
    discount = 20;
}
else if (price > 5000) {
    discount = 15;
}
else if (price > 2000) {
    discount = 10;
}

let discountAmount = price * discount / 100;
let finalPrice = price - discountAmount;

console.log("Original Price:", price);
console.log("Discount:", discountAmount);
console.log("Final Price:", finalPrice);