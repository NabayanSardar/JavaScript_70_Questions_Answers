import { products, searchProduct } from "./Q69-products.js";

import {
    addToCart,
    removeFromCart,
    getTotal
} from "./Q69-cart.js";

console.log("Products:", products);

let laptop = searchProduct("Laptop");
let mobile = searchProduct("Mobile");

addToCart(laptop);
addToCart(mobile);

console.log("Cart Total:", getTotal());

removeFromCart(1);

console.log("Updated Cart Total:", getTotal());