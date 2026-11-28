let correctPassword = "12345";

let passwords = ["1111", "2222", "12345"];

let login = false;

for (let i = 0; i < 3; i++) {
    if (passwords[i] === correctPassword) {
        console.log("Login Successful");
        login = true;
        break;
    }
    else {
        console.log("Wrong Password");
    }
}

if (login === false) {
    console.log("Maximum Attempts Reached");
}