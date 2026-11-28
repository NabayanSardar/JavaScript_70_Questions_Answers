let cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 500, quantity: 2 },
    { name: "Keyboard", price: 1000, quantity: 1 }
];

let total = cart.reduce(function(sum, product) {
    return sum + product.price * product.quantity;
}, 0);

console.log("Total Cart Price:", total);