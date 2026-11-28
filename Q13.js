let attendance = [
    1, 1, 0, 1, 0, 1, 1, 0, 1, 1,
    1, 0, 1, 1, 0, 1, 1, 1, 0, 1,
    0, 1, 1, 0, 1, 1, 1, 0, 1, 1
];

let present = 0;
let absent = 0;

for (let i = 0; i < attendance.length; i++) {
    if (attendance[i] === 1) {
        present++;
    }
    else if (attendance[i] === 0) {
        absent++;
    }
}

console.log("Present Employees:", present);
console.log("Absent Employees:", absent);