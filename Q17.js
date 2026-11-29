let number = 20;
let prime = true;

if (number <= 1) {
    prime = false;
}

for (let i = 2; i < number; i++) {
    if (number % i === 0) {
        prime = false;
        break;
    }
}

if (prime) {
    console.log("Prime Number");
}
else {
    console.log("Not a Prime Number");
}