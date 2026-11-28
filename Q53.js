function calculatePrice(price, discount) {
    let discountAmount = price * discount / 100;

    let finalPrice = price - discountAmount;

    return finalPrice;
}

let result = calculatePrice(1000, 10);

console.log("Final Price:", result);