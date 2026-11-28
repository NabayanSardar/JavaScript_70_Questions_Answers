import { saveData, getData } from "./storage.js";

let cart = getData("cart") || [];

export function addToCart(product) {
    if (!product) {
        console.log("Product Not Found");
        return;
    }

    let item = cart.find(function(p) {
        return p.id === product.id;
    });

    if (item) {
        item.quantity++;
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveData("cart", cart);

    console.log("Added to Cart");
}

export function removeFromCart(id) {
    cart = cart.filter(function(product) {
        return product.id !== id;
    });

    saveData("cart", cart);

    console.log("Product Removed from Cart");
}

export function calculateTotal() {
    let total = 0;

    cart.forEach(function(product) {
        total += product.price * product.quantity;
    });

    return total;
}

export function displayInvoice() {
    console.log("----- SHOPPING INVOICE -----");

    cart.forEach(function(product) {
        console.log("Product:", product.name);
        console.log("Price:", product.price);
        console.log("Quantity:", product.quantity);
        console.log("Subtotal:", product.price * product.quantity);
    });

    let total = calculateTotal();

    let discount = 0;

    if (total > 10000) {
        discount = total * 10 / 100;
    }

    console.log("Total:", total);
    console.log("Discount:", discount);
    console.log("Final Amount:", total - discount);
}