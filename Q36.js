let username = "Nabayan1252";

if (
    username.length >= 5 &&
    username.length <= 15 &&
    /^[a-zA-Z0-9_]+$/.test(username)
) {
    console.log("Valid Username");
}
else {
    console.log("Invalid Username");
}