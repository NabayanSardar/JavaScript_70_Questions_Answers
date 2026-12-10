let correctPassword = "12345";

let passwords = ["1111", "2222", "12340", "bitu123", "KARNA890", "12345", "123456",];

let login = false;

for (let i = 0; i < passwords.length; i++) {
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