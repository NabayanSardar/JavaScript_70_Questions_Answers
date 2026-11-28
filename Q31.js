let employees = [
    { name: "Rahul", department: "IT" },
    { name: "Amit", department: "HR" },
    { name: "Priya", department: "IT" },
    { name: "Riya", department: "Sales" }
];

let department = "IT";

let result = employees.filter(function(employee) {
    return employee.department === department;
});

console.log("Employees:", result);