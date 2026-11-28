function calculate(a, b, operation) {
    return operation(a, b);
}

function addition(a, b) {
    return a + b;
}

function subtraction(a, b) {
    return a - b;
}

function multiplication(a, b) {
    return a * b;
}

console.log("Addition:", calculate(10, 5, addition));
console.log("Subtraction:", calculate(10, 5, subtraction));
console.log("Multiplication:", calculate(10, 5, multiplication));