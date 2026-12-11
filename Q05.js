let balance = 22000;
let amount = 2000;

if (amount <= 0) {
    console.log("Invalid Amount");
}
else if (amount % 100 !== 0) {
    console.log("Enter multiples of 100");
}
else if (amount > balance) {
    console.log("Insufficient Balance");
}
else {
    balance = balance - amount;

    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", balance);
}