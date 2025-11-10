// 🧮 Problem One
let age = 15; // Declare variable
console.log("My age is", age);

age = 16; // Change 1st time
console.log("My age is", age);

age = 17; // Change 2nd time
console.log("My age is", age);

age = 18; // Change 3rd time
console.log("My age is", age);

// 🧍‍♂️ Problem Two
let name = "Ali";
let myAge = 17;
console.log("My name is", name, "and age is", myAge);

// 🎯 Problem Three
let score = 80;
let playerName = "Ali";
console.log(playerName + "! your score is " + score);

score = 95; // Change the score value
console.log(playerName + "! your new score is " + score);

// 🧠 Explanation about let and const
console.log("\n🔍 Explanation:");
console.log("let allows you to change (reassign) the value of a variable.");
console.log("const creates a fixed variable that cannot be changed after it's declared.");

// Example:
let city = "Lahore";
city = "Karachi"; // ✅ works fine
console.log("City (using let):", city);

const country = "Pakistan";
// country = "India"; ❌ This will cause an error if you try to reassign
console.log("Country (using const):", country);
