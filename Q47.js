let sales = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];

let total = 0;

sales.forEach(function(amount) {
    total = total + amount;
});

console.log("Total Sales:", total);