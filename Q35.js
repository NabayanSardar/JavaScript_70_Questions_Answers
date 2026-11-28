let students = [
    { name: "Rahul", marks: 75 },
    { name: "Amit", marks: 90 },
    { name: "Priya", marks: 85 },
    { name: "Riya", marks: 60 }
];

students.sort(function(a, b) {
    return b.marks - a.marks;
});

for (let i = 0; i < students.length; i++) {
    console.log(
        "Rank:", i + 1,
        "Name:", students[i].name,
        "Marks:", students[i].marks
    );
}
