let email = "admin@gmail.com";

let position = email.indexOf("@");

let domain = email.substring(position + 1);

console.log("Email Domain:", domain);