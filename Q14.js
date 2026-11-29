let prices = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];

let total = 0;

for (let i = 0; i < prices.length; i++) {
    total = total + prices[i];
}

console.log("Total Cart Price:", total);