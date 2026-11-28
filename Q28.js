let students = [
    { name: "Rahul", marks: 75 },
    { name: "Amit", marks: 30 },
    { name: "Priya", marks: 85 },
    { name: "Riya", marks: 25 }
];

let passedStudents = students.filter(function(student) {
    return student.marks >= 40;
});

console.log("Passed Students:", passedStudents);