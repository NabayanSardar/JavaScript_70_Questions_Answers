import {
    addUser,
    getUsers,
    deleteUser,
    updateUser
} from "./Q68-export.js";

addUser("Rahul", "rahul@gmail.com");
addUser("Priya", "priya@gmail.com");

console.log("Users:", getUsers());

updateUser("rahul@gmail.com", "Amit");

console.log("Updated Users:", getUsers());

deleteUser("priya@gmail.com");

console.log("Final Users:", getUsers());