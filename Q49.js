let cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 500, quantity: 2 },
    { name: "Keyboard", price: 1000, quantity: 1 }
];

let total = 0;

cart.forEach(function(product) {
    let subtotal = product.price * product.quantity;

    console.log("Product:", product.name);
    console.log("Price:", product.price);
    console.log("Quantity:", product.quantity);
    console.log("Subtotal:", subtotal);

    total = total + subtotal;
});

console.log("Total Invoice:", total);