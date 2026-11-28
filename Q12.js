let marks = [80, 65, 90, 45, 70, 55, 35, 88, 60, 75];

let total = 0;
let highest = marks[0];
let lowest = marks[0];
let pass = 0;

for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }

    if (marks[i] < lowest) {
        lowest = marks[i];
    }

    if (marks[i] >= 40) {
        pass++;
    }
}

let average = total / marks.length;

console.log("Total Marks:", total);
console.log("Average:", average);
console.log("Highest Marks:", highest);
console.log("Lowest Marks:", lowest);
console.log("Passed Students:", pass);