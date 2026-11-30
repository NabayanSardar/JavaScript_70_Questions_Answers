let basicSalary = 10000;

let hra = basicSalary * 20 / 100;
let da = basicSalary * 10 / 100;
let pf = basicSalary * 12 / 100;

let netSalary = basicSalary + hra + da - pf;

console.log("Basic Salary:", basicSalary);
console.log("HRA:", hra);
console.log("DA:", da);
console.log("PF:", pf);
console.log("Net Salary:", netSalary);