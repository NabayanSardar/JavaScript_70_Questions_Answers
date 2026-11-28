let students = [
    { name: "Rahul", marks: 75 },
    { name: "Amit", marks: 90 },
    { name: "Priya", marks: 85 },
    { name: "Riya", marks: 60 }
];

students.sort(function(a, b) {
    return b.marks - a.marks;
});

console.log("Sorted Students:", students);