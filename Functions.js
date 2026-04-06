// Q1. Write a function isEven(num) that returns "Even" or "Odd".
let num = 102;
const evenOdd = (num) => num % 2 === 0 ? "Even" : "Odd";

console.log(evenOdd(num))


// Q2. Write a function multiply(a, b, c) that multiplies 3 numbers and returns the result.
const multiply = (a, b, c) => {
    return a * b * c;
}
console.log(multiply(12, 2, 2))


// Q3. Write a function canVote(age)
//Return "Eligible" if age >= 18, else "Not eligible".
const canVote = (age) => age >= 18 ? "Eligible" : "Not eligible";

console.log(canVote(20))

/*🟩 Topic 2 – Functions – Level 3
Question 1
Create a function isPrime(num) that checks if a number is prime.
Test it with numbers: 11, 15, 17, 20. */

const isPrime = (num) => {
    if (num <= 1) return false; // 1 and below are not prime

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; // divisible by i → not prime
        }
    }
    return true; // no divisors found → prime
}

// Test the function
let numbers = [11, 15, 17, 20];

numbers.forEach((n) => {
    console.log(`${n} is prime? ${isPrime(n)}`);
});

/*
Question 2
Create a function arrayMax(arr) that returns the largest number in the array:
 */
let arr = [12, 5, 20, 8, 16];

const arrayMax = (arr) => {
    let largest = arr[0];
    // for (let i = 1; i <= arr.length; i++) {
    //     if (arr[i] > largest) {
    //         largest = arr[i]
    //     }
    // }
    console.log(`Largest number in array = ${largest}`)
}
arrayMax(arr)
// console.log(largest)