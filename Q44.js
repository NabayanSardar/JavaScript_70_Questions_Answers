let productName = "Mobile";
let uniqueNumber = 101;

let name = productName.substring(0, 3).toUpperCase();

let year = new Date().getFullYear();

let sku = name + "-" + year + "-" + uniqueNumber;

console.log("Product SKU:", sku);