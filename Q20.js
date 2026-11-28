let stock = 100;

let soldProducts = [10, 20, 15, 5, 60];

for (let i = 0; i < soldProducts.length; i++) {
    let sold = soldProducts[i];

    if (sold <= 0) {
        console.log("Invalid Quantity");
    }
    else if (sold > stock) {
        console.log("Not Enough Stock");
    }
    else {
        stock = stock - sold;

        console.log("Sold:", sold);
        console.log("Remaining Stock:", stock);
    }
}

console.log("Final Stock:", stock);