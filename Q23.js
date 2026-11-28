let users = [
    { name: "Rahul", status: "active" },
    { name: "Amit", status: "inactive" },
    { name: "Priya", status: "active" },
    { name: "Riya", status: "inactive" }
];

let activeUsers = users.filter(function(user) {
    return user.status === "active";
});

console.log("Active Users:", activeUsers);