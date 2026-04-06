/* Question 1
Write a for loop to print numbers from 1 to 10.*/
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

/* Question 2
Write a loop to print even numbers from 2 to 20. */
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i)
//     }
// }
// let i = 1
// while (i <= 20) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
//     i++;
// }

// do {

//     if (i % 2 === 0) {
//         console.log(i);
//     }
//     i++;
// } while (i <= 20)

/* Question 3
Print the table of 5 (5, 10, 15 … 50) using a for loop.
*/

// for (let i = 1; i <= 10; i++) {
//     console.log(i * 5);
// }

/* Question 4
Print numbers from 10 down to 1 (reverse counting).
*/

// for (let i = 10; i >= 1; i--) {
//     console.log(i)
// }

/*Question 5
Print your name 10 times using a loop
 */
// for (let i = 1; i <= 10; i++) {
//     console.log(i + " - Taskiya")
// }

/* Question 6
Given a number n, print the sum of numbers from 1 to n.
(Example: if n = 5 → 1+2+3+4+5 = 15)
*/
// let n = 6;
// let sum = 0;
// let arr = [];
// for (let i = 1; i <= n; i++) {
//     sum = sum + i;
//     arr.push(i);
// }

// console.log(`n = ${n} -> ${arr} \nSum = ${sum}`)

/* Question 7
Print all multiples of 3 between 1 and 100
*/
// let strArr = [];
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0) {
//         strArr.push(i);
//     }
// }
// console.log(`Multiples of 3 = ${strArr}`)

/* Question 8
Count how many numbers between 1–100 are divisible by 7.
*/
// let arr = []
// for (let i = 1; i <= 100; i++) {
//     if (i % 7 === 0) {
//         arr.push(i)
//     }
// }
// console.log(`Number divisible by 7 = ${arr.length}`)

/* Question 9
Print the factorial of a given number
(Example: 5! = 120)
*/
// let ans = 1;
// for (let i = 1; i <= 5; i++) {
//     ans = i * ans;
// }
// console.log(`Factorial of 5 = ${ans}`)


/* Question 10
Given an array:
let arr = [10, 20, 30, 40, 50];
Print each element using a loop.*
*/
// let arr = [10, 20, 30, 40, 50];

// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

/*Question 11
Reverse a string using a loop.
Example: "hello" → "olleh" */
// const str = "hello";
// let newStr = "";
// for (let i = str.length - 1; i >= 0; i--) {
//     newStr += str[i];
// }
// console.log(newStr)

/*Question 12
Print the Fibonacci series for n terms.
Example: 0 1 1 2 3 5 8 ...
*/
// let n = 8;
// let a = 0;
// let b = 1;

// console.log(a)
// console.log(b)

// for (let i = 1; i < n; i++) {
//     let c = a + b;
//     console.log(c);
//     a = b;
//     b = c;
// }


/*Question 13
Find the largest number in an array using a loop.
*/
// let arr = [10, 6, 84, 19];
// let largest = arr[0];
// // // console.log(arr.length - 1)

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         largest = arr[i]
//     }
// }
// console.log(largest)


/*Question 14
Count the digits in a number using a loop.
Example: 1548 → 4 digits
*/
// let num = 189908909;
// let count = 0;
// // console.log(num)

// while (num > 0) {
//     count++;
//     num = Math.floor(num / 10);
//     console.log(num)
// }

// console.log(count)

/*Question 15
Check if a number is a palindrome using a loop.
Example: 121 → palindrome
Example: 123 → not palindrome
*/

// let num = 4554;
// let reverseNum = "";
// let numStr = num.toString();
// let result = "";

// for (let i = numStr.length - 1; i >= 0; i--) {
//     reverseNum += numStr[i];
//     // console.log(reverseNum)
// }

// if (num === Number(reverseNum)) {
//     result = "palindrome";
// } else {
//     result = "Not palindrome"
// }

// console.log(result)

/*🟦 Topic 1 – Loops / Basics – Level 3
Question 1
Write a program to print the sum of all odd numbers in this array:
let arr = [5, 12, 7, 9, 20, 33]; */
// let arr = [5, 12, 7, 9, 20, 33];
// let sum = 0;

// for (let i = 0; i <= arr.length - 1; i++) {
//     if (arr[i] % 2 != 0) {
//         sum += arr[i]
//     }
// }
// console.log(`Sum of odd numbers = ${sum}`)

/*
Question 2
Print all numbers in the array that are divisible by 3 but not by 2:
let arr = [6, 9, 12, 15, 18, 20]; */
// let arr = [6, 9, 12, 15, 18, 20];
// for (let i = 0; i <= arr.length - 1; i++) {
//     if (arr[i] % 3 == 0 && arr[i] % 2 != 0) {
//         console.log(arr[i])
//     }
// }

