import {
    getProducts,
    displayProducts,
    addProduct,
    searchProduct,
    filterProduct,
    updateProduct,
    deleteProduct
} from "./products.js";

import {
    addToCart,
    removeFromCart,
    displayInvoice
} from "./cart.js";

// Display Products
console.log("All Products:");
displayProducts();

// Add Product
addProduct("Keyboard", "Electronics", 1500);

// Search Product
console.log("Search Result:");
console.log(searchProduct("Laptop"));

// Filter Product
console.log("Electronics Products:");
console.log(filterProduct("Electronics"));

// Update Product
let products = getProducts();

updateProduct(1, 45000);

// Add Products to Cart
let updatedProducts = getProducts();

addToCart(updatedProducts[0]);
addToCart(updatedProducts[1]);

// Display Invoice
displayInvoice();

// Remove Product from Cart
removeFromCart(1);

// Delete Product
deleteProduct(3);

// Display Final Products
console.log("Final Products:");
displayProducts();