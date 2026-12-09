let prices = [500, 200, 800, 300, 600, 400, 700, 100, 900, 1000, 1500, 1200, 1100, 1300, 1400, 1600];

let maximum = Math.max(...prices);
let minimum = Math.min(...prices);

let total = 0;

for (let i = 0; i < prices.length; i++) {
    total = total + prices[i];
}

let average = total / prices.length;

console.log("Maximum Price:", maximum);
console.log("Minimum Price:", minimum);
console.log("Total Price:", total);
console.log("Average Price:", average);