let array1 = [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15];
let array2 = [3, 4, 5, 6, 7, 8];

let common = array1.filter(function(id) {
    return array2.includes(id);
});

let unique1 = array1.filter(function(id) {
    return !array2.includes(id);
});

let unique2 = array2.filter(function(id) {
    return !array1.includes(id);
});

console.log("Common IDs:", common);
console.log("Unique to Array 1:", unique1);
console.log("Unique to Array 2:", unique2);