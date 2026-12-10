let num1 = 156;
let num2 = 89;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Addition:", num1 + num2);
        break;

    case "-":
        console.log("Subtraction:", num1 - num2);
        break;

    case "*":
        console.log("Multiplication:", num1 * num2);
        break;

    case "/":
        if (num2 === 0) {
            console.log("Cannot divide by zero");
        }
        else {
            console.log("Division:", num1 / num2);
        }
        break;

    case "%":
        if (num2 === 0) {
            console.log("Cannot divide by zero");
        }
        else {
            console.log("Modulus:", num1 % num2);
        }
        break;

    default:
        console.log("Invalid Operator");
}