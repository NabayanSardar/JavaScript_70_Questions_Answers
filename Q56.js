let addition = (a, b) => a + b;

let subtraction = (a, b) => a - b;

let multiplication = (a, b) => a * b;

let division = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
};

console.log("Addition:", addition(10, 5));
console.log("Subtraction:", subtraction(10, 5));
console.log("Multiplication:", multiplication(10, 5));
console.log("Division:", division(10, 5));