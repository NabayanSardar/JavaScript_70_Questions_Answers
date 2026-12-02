let students = [
    { name: "Rahul", attendance: "Present" },
    { name: "Amit", attendance: "Absent" },
    { name: "Priya", attendance: "Present" },
    { name: "Riya", attendance: "Absent" },
    { name: "Nabayan", attendance: "Present" }
];

let present = 0;
let absent = 0;

students.forEach(function(student) {
    console.log(student.name, "-", student.attendance);

    if (student.attendance === "Present") {
        present++;
    }
    else {
        absent++;
    }
});

console.log("Present Students:", present);
console.log("Absent Students:", absent);