let numbers = [10, 20, 30, 20, 40, 10, 50, 30, 60, 70, 80, 90, 100, 50, 40];

let uniqueNumbers = [...new Set(numbers)];

console.log("Original Array:", numbers);
console.log("Unique Numbers:", uniqueNumbers);