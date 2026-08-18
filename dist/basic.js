"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Hello World");
/**
 * Primitive ==> Non-Primitive
 */
let myName = "Muhammad Sakib";
let myAge = 24;
let isStudent = true;
let jobStatus;
jobStatus = "Web Developer";
console.log(`Hi, My name is ${myName}. I'm ${myAge} years old.`);
let bestFriend = null;
bestFriend = {
    name: "Sabrina Azad Mim",
    age: 22,
    isStudent: true,
    isMarried: false,
    relation: "Sister",
};
const employees = [
    {
        name: "John Doe",
        age: 30,
        gender: "Male",
        currentStatus: "Active",
        isMarried: true,
    },
    {
        name: "Jane Smith",
        age: 25,
        gender: "Female",
        currentStatus: "Active",
    },
    {
        name: "Michael Johnson",
        age: 35,
        gender: "Male",
        currentStatus: "Inactive",
        isMarried: true,
    },
];
//-------------------------------------------------------------------------------------------
function greet(name) {
    return `Hello ${name}`;
}
const result = greet("Sakib");
console.log(result);
//-------------------------------------------------------------------------------------------
const calculate = (...parameter) => {
    const total = parameter.reduce((total, n) => total + n, 0);
    return total;
};
const result2 = calculate(5, 5, 8, 56, 98);
console.log(result2);
const add = (a, b) => {
    return a < b;
};
console.log(add(2, 4));
//# sourceMappingURL=basic.js.map