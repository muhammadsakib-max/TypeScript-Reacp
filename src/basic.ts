console.log("Hello World");

/**
 * Primitive ==> Non-Primitive
 */

let myName: string = "Muhammad Sakib";

let myAge: number = 24;

let isStudent: boolean = true;

let jobStatus: undefined | string;

jobStatus = "Web Developer";

console.log(`Hi, My name is ${myName}. I'm ${myAge} years old.`);

//-------------------------------------------------------------------------------------------

interface BestFriend {
  name: string;
  age: number;
  isStudent: boolean;
  isMarried?: boolean;
  relation: string;
}

let bestFriend: null | BestFriend = null;

bestFriend = {
  name: "Sabrina Azad Mim",
  age: 22,
  isStudent: true,
  isMarried: false,
  relation: "Sister",
};

type Gender = "Male" | "Female";

interface Employees {
  name: string;
  age: number;
  gender: Gender;
  currentStatus: string;
  isMarried?: boolean;
}

const employees: Employees[] = [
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

function greet(name: string): string {
  return `Hello ${name}`;
}

const result = greet("Sakib");

console.log(result);

//-------------------------------------------------------------------------------------------

const calculate = (...parameter: number[]): number => {
  const total = parameter.reduce((total, n) => total + n, 0);
  return total;
};

const result2 = calculate(5, 5, 8, 56, 98);

console.log(result2);

//--------------------------------------------------------------------------------------------

interface Add {
  (a: number, b: number): boolean;
}

const add: Add = (a, b) => {
    return a < b
}

console.log(add(2,4))