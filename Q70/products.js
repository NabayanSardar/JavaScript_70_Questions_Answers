import { saveData, getData } from "./storage.js";

let products = getData("products") || [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
    { id: 3, name: "Shirt", category: "Clothing", price: 1000 }
];

export function getProducts() {
    return products;
}

export function displayProducts() {
    products.forEach(function(product) {
        console.log(product);
    });
}

export function addProduct(name, category, price) {
    if (!name || !category || price <= 0 || !Number.isFinite(price)) {
        console.log("Invalid Product Details");
        return;
    }

    let product = {
        id: Date.now(),
        name: name,
        category: category,
        price: price
    };

    products.push(product);

    saveData("products", products);

    console.log("Product Added");
}

export function searchProduct(name) {
    return products.filter(function(product) {
        return product.name.toLowerCase().includes(name.toLowerCase());
    });
}

export function filterProduct(category) {
    return products.filter(function(product) {
        return product.category === category;
    });
}

export function updateProduct(id, newPrice) {
    let product = products.find(function(item) {
        return item.id === id;
    });

    if (product && newPrice > 0) {
        product.price = newPrice;
        saveData("products", products);

        console.log("Product Updated");
    }
    else {
        console.log("Invalid Product or Price");
    }
}

export function deleteProduct(id) {
    products = products.filter(function(product) {
        return product.id !== id;
    });

    saveData("products", products);

    console.log("Product Deleted");
}