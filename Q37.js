let email = "sardar123@gmail.com";

let atPosition = email.indexOf("@");
let dotPosition = email.lastIndexOf(".");

if (
    atPosition > 0 &&
    dotPosition > atPosition + 1 &&
    dotPosition < email.length - 1 &&
    !email.includes(" ")
) {
    console.log("Valid Email");
}
else {
    console.log("Invalid Email");
}