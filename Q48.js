let employees = [
    { name: "Rahul", department: "IT", salary: 30000 },
    { name: "Amit", department: "HR", salary: 25000 },
    { name: "Priya", department: "Sales", salary: 35000 },
    { name: "Nabayan", department: "UI/UX", salary: 35000 },
    { name: "Riya", department: "Marketing", salary: 28000 }
];

employees.forEach(function(employee) {
    console.log("Name:", employee.name);
    console.log("Department:", employee.department);
    console.log("Salary:", employee.salary);
    console.log("----------------");
});