/* Question 1
Check if a number is greater than 100.
let num = 120;
If num > 100 → print "Big number"
Else → print "Small number"*/
let num1 = 120;
if (num1 > 100) {
    console.log("Big number");
} else {
    console.log("Small number")
}

/*Question 2
Check if a string is empty.
If string length is 0 → print "Empty"
Else → print "Not empty" */
let str = "";
if (str.length == 0) {
    console.log("Empty")
} else {
    console.log("Not empty")
}

/* Question 3
Check if a number is negative.
If x < 0 → "Negative"
Else → "Not negative" */
let num2 = -12;
if (num2 < 0) {
    console.log("Negative")
} else {
    console.log("Positive")
}

/*Question 4
Check if someone is eligible to vote (age ≥ 18).
If age ≥ 18 → "Eligible to vote"
Else → "Not eligible" */
let age = 17;
if (age >= 18) {
    console.log("Eligible to vote")
} else {
    console.log("Not eligible")
}

/*Question 5
Check if a number is between 10 and 50 (inclusive).
let n = 35;
If 10 ≤ n ≤ 50 → "In range"
Else → "Out of range"*/
let num3 = 45;
if (num3 >= 10 && num3 <= 50) {
    console.log("In range")
} else {
    console.log("Out of range")
}

/*Question 6
Check if a character is a vowel.
let ch = "a";
If vowel → "Vowel"
Else → "Not vowel"
(Vowels: a, e, i, o, u)*/
let char = 'g';
if (char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u') {
    console.log("vowel")
} else {
    console.log("not vowel")
}

/*Question 7
Check the grade of a student based on marks:
let marks = 82;

Conditions:
marks ≥ 90 → "A"
marks ≥ 75 → "B"
marks ≥ 50 → "C"
else → "Fail"
 */
let marks = 82;
if (marks >= 90) {
    console.log("A")
} else if (marks >= 75) {
    console.log("B")
} else if (marks >= 50) {
    console.log("C")
} else {
    console.log("FAIL")
}


/*Question 8
Check if a number is divisible by 5 and 3.
let x = 30; 

If divisible by both → "Divisible by 5 and 3"
Else → "Not divisible"
*/
let num4 = 30;
if (num4 % 5 == 0 && num4 % 3 == 0) {
    console.log("Divisible by 5 and 3")
} else {
    console.log("Not divisible")
}

/*
Question 2
Check which number is larger between 3 numbers:
let a = 12, b = 25, c = 18; */
let a = 12, b = 25, c = 18;

if (a >= b && a >= c) {
    console.log(`a is greater or equal largest`)
} else if (b >= a && b >= c) {
    console.log(`b is greater or equal largest`)
} else {
    console.log(`c is greater or equal largest`)
}
