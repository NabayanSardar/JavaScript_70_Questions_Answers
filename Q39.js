let str = "Nabayan is number 1 of the child of the family";

let vowels = 0;
let consonants = 0;
let digits = 0;
let spaces = 0;

for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();

    if ("aeiou".includes(ch)) {
        vowels++;
    }
    else if (ch >= "a" && ch <= "z") {
        consonants++;
    }
    else if (ch >= "0" && ch <= "9") {
        digits++;
    }
    else if (ch === " ") {
        spaces++;
    }
}

console.log("Total Characters:", str.length);
console.log("Vowels:", vowels);
console.log("Consonants:", consonants);
console.log("Digits:", digits);
console.log("Spaces:", spaces);