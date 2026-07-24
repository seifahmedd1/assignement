//  Part 1: Coding Questions
// 1. Convert the string "123" to a number and add 7.

// let str = "123";
// let result = Number(str) + 7;

// console.log(result); //130

// // 2. Check if a variable is falsy and return "Invalid"
// function checkValue(value) {
//     return !value ? "Invalid" : value;
// }

// console.log(checkValue(0)); // Invalid


// 3. Print odd numbers from 1 to 10 using a for loop

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
}

// 4. Return only even numbers using filter()
const arr = [1, 2, 3, 4, 5];

const even = arr.filter(num => num % 2 === 0);

console.log(even);


//5. Merge two arrays using Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const merged = [...arr1, ...arr2];

console.log(merged);


//6. Return the day using switch
function getDay(day) {
    switch (day) {
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Invalid Day";
    }
}

console.log(getDay(2));


//7. Return string lengths using map()
const words = ["a", "ab", "abc"];

const lengths = words.map(word => word.length);

console.log(lengths);


//8. Check if number is divisible by 3 and 5
function divisible(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    }
    return "Not divisible by both";
}

console.log(divisible(15));


//9. Arrow function to return square
const square = num => num * num;

console.log(square(5));


//10. Destructure object and return formatted string
function personInfo(person) {
    const { name, age } = person;
    return `${name} is ${age} years old`;
}

console.log(personInfo({ name: "John", age: 25 }));


//11. Sum multiple parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5));


//12. Promise resolves after 3 seconds
function successPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

successPromise().then(console.log);


//13. Find the largest number
function largest(arr) {
    return Math.max(...arr);
}

console.log(largest([1, 3, 7, 2, 4]));


//14. Return object keys
function getKeys(obj) {
    return Object.keys(obj);
}

console.log(getKeys({ name: "John", age: 30 }));


//15. Split string into words
function splitWords(str) {
    return str.split(" ");
}

console.log(splitWords("The quick brown fox"));