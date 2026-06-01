console.log("=== STEP 2: let & const ===");


const PI = 3.14;          
const appName = "ES6 Lab"; 
let age = 20;              
let score = 80;            

age = 21;
score = 95;

console.log(`PI: ${PI}`);
console.log(`App: ${appName}`);
console.log(`Age: ${age}, Score: ${score}`);


console.log("\n=== STEP 3: Arrow Functions ===");


const greet  = (name) => `Hello, ${name}!`;
const double = (n) => n * 2;
const isEven = (n) => n % 2 === 0;

const getInfo = (name, age) => {
  const status = age >= 18 ? "adult" : "minor";
  return `${name} is ${age} years old (${status})`;
};

console.log(greet("Budi"));
console.log("Double 7:", double(7));
console.log("Is 4 even?", isEven(4));
console.log(getInfo("Citra", 20));

const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map((n) => n ** 2);
const evens   = numbers.filter((n) => isEven(n));
const total   = numbers.reduce((acc, n) => acc + n, 0);

console.log("Squared:", squared);
console.log("Evens:", evens);
console.log("Total:", total);



console.log("\n=== STEP 4: Template Literals ===");

const firstName  = "Andi";
const lastName   = "Pratama";
const gpa        = 3.87;
const university = "Universitas Teknologi";

const intro   = `My name is ${firstName} ${lastName}.`;
const profile = `GPA: ${gpa} at ${university}`;
const fullBio = `
----------------------------
Student Profile
----------------------------
Name  : ${firstName} ${lastName}
GPA   : ${gpa}
Uni   : ${university}
Status: ${gpa >= 3.5 ? "Cum Laude 🎓" : "Regular"}
----------------------------`.trim();

console.log(intro);
console.log(profile);
console.log(fullBio);

const a = 15, b = 4;
console.log(`${a} + ${b} = ${a + b}`);
console.log(`${a} x ${b} = ${a * b}`);
console.log(`${a} / ${b} = ${(a / b).toFixed(2)}`);



console.log("\n=== STEP 5: Destructuring, Spread, Default Params ===");

console.log("\n-- Array Destructuring --");

const colors = ["red", "green", "blue", "yellow"];
const [primary, secondary, ...rest] = colors;

console.log("Primary:", primary);
console.log("Secondary:", secondary);
console.log("Rest:", rest);

const [,, third] = colors;
console.log("Third color:", third);


console.log("\n-- Object Destructuring --");

const student = {
  name: "Dewi",
  age: 21,
  major: "Informatika",
  gpa: 3.75,
};

const { name, major, gpa: studentGpa } = student;
console.log(`Name: ${name}, Major: ${major}, GPA: ${studentGpa}`);

const printStudent = ({ name, age, major }) => {
  console.log(`${name} (${age}) - ${major}`);
};
printStudent(student);


console.log("\n-- Spread Operator --");

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log("Combined:", combined);

const copyArr = [...arr1];
copyArr.push(99);
console.log("Original arr1:", arr1);
console.log("Copy:", copyArr);

const baseConfig = { theme: "dark", lang: "id" };
const userConfig = { ...baseConfig, lang: "en", fontSize: 14 };
console.log("Base config:", baseConfig);
console.log("User config:", userConfig);

const nums = [3, 7, 1, 9, 2];
console.log("Max:", Math.max(...nums));
console.log("Min:", Math.min(...nums));

console.log("\n-- Default Parameters --");


const createUser = (name, role = "user", isActive = true) => {
  return `${name} | Role: ${role} | Active: ${isActive}`;
};

console.log(createUser("Eko"));
console.log(createUser("Fajar", "admin"));
console.log(createUser("Gita", "moderator", false));

const multiply = (x, y = 2) => x * y;
console.log("multiply(5):", multiply(5));
console.log("multiply(5, 3):", multiply(5, 3));


console.log("\n=== SUMMARY ===");
console.log("✅ Step 2 - var replaced with let / const");
console.log("✅ Step 3 - All functions converted to arrow functions");
console.log("✅ Step 4 - Template literals used throughout");
console.log("✅ Step 5 - Destructuring, spread, and default params applied");