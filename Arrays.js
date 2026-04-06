
// let arr = [2, [6], [9, [10, [12, 16]]]];
// // arr.splice(1, 0, 24, 19, 89)
// let newArr = arr.flat(2)
// console.log(newArr)
// /*
// 🔥 Array Practice Questions
// Q1.Create an array of 5 numbers*/

// let arr = [4, 89, 20, 19, 10];

// console.log(arr[2])

// /*Q.2 Create an array of fruits.
// Change the 2nd fruit to "kiwi".y */
// let fruits = ["mango", "apple", "banana"];
// fruits[1] = "kiwi"
// console.log(fruits)

// /*Q.3 Add "watermelon" to the end of array */
// fruits.push("watermelon")
// console.log(fruits)

// /*Q.4 Remove the first item of the array. */
// fruits.shift();
// console.log(fruits)

// /*Q5. Create an array of 6 numbers.
// Print the first and last number. */
// let arrNum = [12, 19, 18, 90, 20, 92];
// console.log(`First num = ${arrNum[0]}, last num = ${arrNum[arrNum.length - 1]}`)

// /*Q6. Create an array of 5 names.
// Add one more name at the beginning of the array.*/
// let arrNames = ["taskiya", "pooja", "lee jong suk", "brian", "taylor"];
// arrNames.unshift("dylan");
// console.log(arrNames)

// /*Q7. Create an array of 4 colors.
// Remove the last color.*/
// let arrColors = ["blue", "violet", "maroon", "red"];
// arrColors.pop();
// console.log(arrColors)

// /*Q8. Create an array of numbers.
// Find the length of the array and print it. */
// console.log(arrNum.length);

// /*Q9. Replace the 3rd item in the array "dog", "cat", "rabbit", "horse" with "parrot". */
// let arrAnimalNames = ["dog", "cat", "rabbit", "horse"];
// arrAnimalNames[2] = "parrot";
// console.log(arrAnimalNames)

// /*Q10. Create an array: [10, 20, 30, 40, 50]
// Print each element using its index (no loop yet).*/
// let arrNum1 = [10, 20, 30, 40, 50];
// console.log(arrNum1.join(","))

// /*Q11. Add two items "car" and "bike" to the end of an empty array. */
// let emptyArr = [];
// emptyArr.push("car", "bike")
// console.log(emptyArr)

// /*Q12. Remove the first two items from this array:
// let items = ["pen", "pencil", "eraser", "sharpener"];
// */
// let items = ["pen", "pencil", "eraser", "sharpener"];
// items.splice(0, 2);
// console.log(items)

// /*Q13. Reverse an array without using reverse()
// Input:
// let arr = [1, 2, 3, 4, 5];
// Output:
// [5,4,3,2,1]*/
// let arr17 = [1, 2, 3, 4, 5];
// let reverseArr = [];

// for (let i = arr17.length - 1; i >= 0; i--) {
//     reverseArr.push(arr17[i])
// }

// // console.log(reverseArr)

// /*Q14. Find the second largest number in an array
// Input:
// let arr = [10, 5, 8, 20, 3]; */
// let arr1 = [1, 5, 88, 20, 3];
// let largest = 0;
// let secondLargest = 0;

// for (let i = 0; i <= arr1.length - 1; i++) {
//     if (arr1[i] > largest) {
//         secondLargest = largest;
//         largest = arr1[i];
//     } else if (arr1[i] != largest && arr1[i] > secondLargest) {
//         secondLargest = arr1[i]
//     }
// }

// console.log(secondLargest)

// /*Q.15 Count how many times a value occurs in an array
// Input:
// let arr = [2, 3, 2, 5, 2, 6];
// value = 2
// Output:
// 3*/

// let arr2 = [2, 3, 2, 5, 2, 6];
// let value = 2;
// let count = 0;

// for (let i = 0; i <= arr2.length - 1; i++) {
//     if (arr2[i] === value) {
//         count += 1;
//     }
// }
// console.log(count)

// /*Q16. Remove all negative numbers from an array
// Input:
// let arr = [1, -3, 5, -2, 10]; */
// let arr3 = [1, -3, 5, -2, 10];

// for (let i = arr3.length - 1; i >= 0; i--) {
//     if (arr3[i] < 0) {
//         arr3.splice(i, 1)
//     }
// }

// console.log(arr3)

// /*Q17. Merge two arrays without using concat()

// Input:

// let a = [1,2,3];
// let b = [4,5,6]; */

// let a = [1, 20, 3];
// let b = [4, 5, 6];
// let c = [];
// let index = 0;

// for (let i = 0; i <= a.length - 1; i++) {
//     // c.push(a[i])
//     c[index] = a[i]
//     index++;
// }
// for (let j = 0; j <= b.length - 1; j++) {
//     // c.push(b[i])
//     c[index] = b[j]
//     index++;
// }

// console.log(c)

// /*Q18. Check if all elements in an array are even

// Input:
// let arr = [2, 4, 6, 8]; */
// let arr4 = [2, 4, 6, 8];
// let result = "Even array";

// for (let i = 0; i <= arr4.length - 1; i++) {
//     if (arr4[i] % 2 !== 0) {
//         result = "Odd array"
//         break;
//     }
// }

// console.log(result)

// /*7. Find the sum of all odd numbers in an array
// Input:
// let arr = [11, 22, 33, 44, 55]; */
// let arr5 = [11, 22, 33, 44, 55];
// let sum = 0;
// for (let i = 0; i <= arr5.length - 1; i++) {
//     if (arr5[i] % 2 !== 0) {
//         sum += arr5[i]
//     }
// }

// console.log(sum)

// /*
// 8. Convert an array into a string manually (without using join())
// Input:
// let arr = ["apple", "mango", "banana"]; */
// let arr6 = ["apple", "mango", "banana"];
// let str = "";
// for (let i = 0; i <= arr6.length - 1; i++) {
//     str += arr6[i]

//     if (i !== arr6.length - 1) {
//         str += ", "
//     }
// }
// console.log(str)

// /*
// 9. Remove duplicates from an array (without using Set)
// Input:
// let arr = [1, 2, 2, 3, 4, 4, 5]; */
// let arr7 = [1, 2, 2, 3, 4, 4, 5];
// let emptyArr1 = [];

// for (let i = 0; i <= arr7.length - 1; i++) {
//     let item = arr7[i];

//     // if (emptyArr1.indexOf(item) === -1) {
//     //     emptyArr1.push(arr7[i]);
//     // }

//     if (emptyArr1.includes(item) == false) {
//         emptyArr1.push(arr7[i]);
//     }
// }
// console.log(emptyArr1)
// /*
// 10. Find the index of the last occurrence of a value in an array
// Input:
// let arr = [1, 5, 3, 5, 2, 5] ;
// Value: 5 */

// let arr8 = [1, 5, 3, 5, 2, 5];
// let value2 = 5;
// let lastIndex = -1;

// for (let i = arr8.length - 1; i >= 0; i--) {
//     if (arr8[i] === value2) {
//         lastIndex = i;
//         break;
//     }
// }
// console.log(lastIndex)

// /*Practice Questions
// Q1.
// Create an array:
// let fruits = ["apple", "mango", "banana"];
// Print the second fruit. */
// console.log(fruits[2])

// /*
// Q2.
// Change "banana" to "orange". */
// fruits[2] = "orange";
// console.log(fruits)

// /*
// Q3.
// Print the last element without hardcoding (use length).
// (Hint: arr[arr.length - 1]) */
// console.log(fruits.length - 1)

// for (let f in fruits) {
//     console.log(f)
// }

// /*
// ✅ Topic 3 – Practice Questions
// Q1.

// Create an array:
// let nums = [5, 10, 15];
// Add 20 at the end using push() and print the array.
// */
// let nums = [5, 10, 15];
// nums.push(20)
// console.log(nums)

// /*
// Q2.
// Create an array:
// let colors = ["red", "blue"];
// Add "green" at the beginning using unshift(). */
// let colors = ["red", "blue"];
// colors.unshift("green")
// console.log(colors)

// /*
// Q3.
// Given:
// let fruits = ["apple", "banana", "mango"];
// Remove the last fruit using pop().*/
// fruits.pop();
// console.log(fruits)

// /*
// Q4.
// Given:
// let items = ["pen", "pencil", "eraser"];
// Remove the first item using shift(). */
// let items1 = ["pen", "pencil", "eraser"];
// items.shift()
// console.log(items1)

// /*
// Q5.
// Given:
// let arr = [1, 2, 3, 4];
// Insert 10 at index 2 (without removing anything). */
// let arr9 = [1, 2, 3, 4];
// arr9.splice(2, 0, 10)
// console.log(arr9)

// /*
// Q6.
// Given:
// let marks = [40, 50, 60, 70];
// Remove 2 elements starting from index 1. */
// let marks = [40, 50, 60, 70];
// marks.splice(1, 2)
// console.log(marks)

// /*
// Q7.
// Replace the element "cat" with "dog" using splice() here:
// let pets = ["parrot", "cat", "rabbit"]; */
// let pets = ["parrot", "cat", "rabbit"];
// pets.splice(1, 1, "dogs")
// console.log(pets)

// /*
// Q8. (Important)
// Given:
// let arr = [1, 2, 3, 4, 5];
// Remove the middle element using splice
// (hint: middle index = Math.floor(arr.length / 2)) */
// let arr10 = [1, 2, 3, 4, 5];
// let index1 = Math.floor(arr10.length / 2);
// arr10.splice(index1, 1);
// console.log(arr10)

// /*
// Q9.
// Add "kiwi" AND "papaya" at the end using one push(). */
// fruits.push("kiwi", "papaya");
// console.log(fruits)

// /*
// Q10. (Tricky)
// Given:
// let letters = ["A", "B", "C", "D"];
// Insert "X" at the second last position. */
// let letters = ["A", "B", "C", "D"];
// letters.splice(letters.length - 1, 0, "X");
// console.log(letters)

// /*
// ✅ Topic 4 – Practice Questions
// Q1.
// let nums = [10, 20, 30, 40];
// Find the index of 30 using indexOf().*/
// let nums2 = [10, 20, 30, 40];
// let numIndexValue = nums2.indexOf(30);
// console.log(numIndexValue)

// /*
// Q2.
// let colors = ["red", "blue", "green", "blue"];
// Find the last index of "blue". */
// let colors1 = ["red", "blue", "green", "blue"];
// let lastIndexValue = colors1.lastIndexOf("blue");
// console.log(lastIndexValue)

// /*
// Q3.
// let letters = ["a", "b", "c", "d"];
// Check if the array contains "c" using includes(). */
// let letters1 = ["a", "b", "c", "d"];
// let letterExist = letters1.includes("c");
// console.log(letterExist)

// /*
// Q4.
// let arr = [5, 12, 8, 130, 44];
// Use find() to get the first number greater than 10. */
// let arr11 = [5, 12, 8, 130, 44];
// let findNum = arr11.find(x => x > 10);
// console.log(findNum)

// /*
// Q5.
// Use findIndex() to get the index of the first number greater than 50. */
// let findNumIndex = arr11.findIndex(x => x > 50)
// console.log(findNumIndex)

// /*
// Q6.
// let fruits = ["apple", "mango", "banana", "apple"];
// Find the first index of "apple". */
// let fruits1 = ["apple", "mango", "banana", "apple"];
// let firstIndexValue = fruits1.indexOf("apple")
// console.log(firstIndexValue)

// /*
// Q7.
// Check if "grapes" exists in the array. */
// let grapesExist = fruits1.includes("grapes")
// console.log(grapesExist)

// /*
// Q8.
// let nums2 = [3, 9, 15, 18, 21];
// Use find() to get the first number divisible by 3. */
// let nums3 = [3, 9, 15, 18, 21];
// let divisible = nums3.find(x => x % 3 == 0)
// console.log(divisible)

// /*
// Q9.
// Use findIndex() to get the index of the first even number.*/
// let evenNum = nums3.findIndex(x => x % 2 == 0)
// console.log(evenNum)

// /*
// Q10 (Tricky).
// let ages = [16, 18, 21, 14, 30];
// Find the first age that is 18 or above using find().
// */
// let ages = [16, 15, 2, 14, 30];
// let eligible = ages.find(x => x >= 18)
// console.log(eligible)

// /*Q1.
// Find the first index of 100 in:
// let arr = [10, 50, 100, 20, 100, 30]; */
// let arr12 = [10, 50, 100, 20, 100, 30];
// let firstIndex = arr12.indexOf(100)
// console.log(`First index value of 100 =  ${firstIndex}`)

// /*
// Q2.
// Find the last index of "pen":
// let items = ["pen", "pencil", "pen", "book", "pen"]; */
// let items2 = ["pen", "pencil", "pen", "book", "pen"];
// let lastIndexItems = items2.lastIndexOf("pen")
// console.log(`Last index of pen = ${lastIndexItems}`)

// /*
// Q3.
// Use includes() to check if "mango" exists in:
// let fruits = ["apple", "grapes", "banana"]; */
// let fruits2 = ["apple", "grapes", "banana"];
// let mangoExist = fruits2.includes("mango")
// console.log(mangoExist)

// /*
// Q4.
// Use find() to get the first number divisible by 7:
// let nums = [5, 14, 21, 8]; */
// let nums4 = [5, 14, 21, 8];
// let numDivisible = nums4.find(x => x % 7 == 0)
// console.log(`Number divisible by 7 = ${numDivisible}`)

// /*
// Q5.
// Use findIndex() to get the index of the first string with length > 5:
// let words = ["cat", "elephant", "bird", "turtle"]; */
// let words = ["cat", "elephant", "bird", "turtle"];
// let lengthString = words.findIndex(x => x.length > 5)
// console.log(`Index of first string with length > 5: ${lengthString} `)

// /*
// Q6.
// Write a loop to check if 30 exists in:
// let a = [5, 10, 15, 20, 25];
// If found, print "Found 30".
// If not, print "Not found". */
// let a1 = [5, 10, 15, 20, 25];
// let str1 = `Not found`
// for (let i = 0; i <= a1.length - 1; i++) {
//     if (a1[i] === 30) {
//         str1 = `Found ${a1[i]}`
//         break;
//     }
// }
// console.log(str1)

// /*
// Q7.
// Find the index of 2nd occurrence of 5:
// let arr2 = [1, 5, 2, 5, 3, 5]; */
// let arr13 = [1, 5, 2, 5, 3, 5];
// let count1 = 0;
// let indexValue = 0;

// for (let i = 0; i <= arr13.length - 1; i++) {
//     if (arr13[i] === 5) {
//         count1++;
//         if (count1 == 2) {
//             indexValue = i
//             break;
//         }
//     }
// }

// console.log(indexValue)

// /*
// Q8.
// Find all indexes where the number 10 appears:
// let arr3 = [10, 20, 10, 30, 10];
// (Hint: store indexes in a new array) */
// let arr14 = [10, 20, 10, 30, 10];
// let indexArr = [];

// for (let i = 0; i <= arr14.length - 1; i++) {
//     if (arr14[i] === 10) {
//         indexArr.push(i)
//     }
// }
// console.log(`All indexes of number 10 = ${indexArr}`)

// /*
// Q9.
// Use find() to get the first negative number:
// let arr4 = [4, -2, 7, -9, 10]; */
// let arr15 = [4, -2, 7, -9, 10];
// let negativeValue = arr15.find(x => x < 0)
// console.log(`First negative number in array = ${negativeValue}`)

// /*
// Q10. (Tricky)
// Use find() + findIndex() to get: the first odd number and its index
// let data = [2, 4, 6, 7, 10, 11]; */
// let data = [2, 4, 6, 7, 10, 11];
// let oddNumber = data.find(x => x % 2 != 0)
// let oddNumberIndex = data.findIndex(x => x % 2 != 0)
// console.log(`First Odd Number = ${oddNumber}, Index = ${oddNumberIndex}`)

// /* ⭐ Your Turn (Small Practice) Slice Method
// Try these:
// Q1.
// let items = [5, 10, 15, 20, 25, 30];
// Get only [15, 20, 25] using slice(). */
// let items3 = [5, 10, 15, 20, 25, 30];
// let parts = items3.slice(2, 5);
// console.log(parts)

// /*
// Q2.
// let names = ["Sara", "Ali", "Rohit", "Mina", "Zara"];
// Get the last 3 names using slice().*/
// let names1 = ["Sara", "Ali", "Rohit", "Mina", "Zara"];
// let namesPart = names1.slice(-3)
// console.log(namesPart)

// /*
// 🔥 Level 3 Questions (Topic 4)
// Q1.
// You have an array:
// let nums = [2, 4, 6, 8, 10];
// Use find() to get the first number greater than 7 AND divisible by 2. */
// let nums5 = [2, 4, 6, 8, 10];
// let num = nums5.find(x => x > 7 && x % 2 == 0)
// console.log(`First number > 7 && divisible by 2 : ${num}`)

// /*
// Q2.
// Given:
// let words = ["apple", "ball", "cat", "apple", "dog"];
// Use lastIndexOf() to find the last position of "apple". */
// let words1 = ["apple", "ball", "cat", "apple", "dog"];
// let position = words1.lastIndexOf("apple")
// console.log(`Last posiiton of apple: ${position}`)

// /*
// Q3.
// let arr = [15, 22, 29, 35, 40, 55];
// Use findIndex() to get the index of the first number divisible by 11. */
// let arr16 = [15, 22, 29, 35, 40, 55];
// let numDivi = arr16.findIndex(x => x % 11 == 0)
// console.log(`First number divisible by 11: ${numDivi}`)

// /*
// Q4.
// let names = ["Ayaan", "Sara", "Meera", "Ayaan", "Kabir"];
// Check if "Kabir" exists using includes().
// If it exists → print "Kabir is present"
// If not → print "Kabir is not present" */
// let names = ["Ayaan", "Sara", "Meera", "Ayaan", "Kabir"];
// let exist = names.includes("Kabir")

// console.log(exist ? "kabir is present" : "kabir is not present")

// /*
// Q5.
// let nums = [3, 7, 12, 19, 25, 30];
// Use find() to find the first even number greater than 20. */
// let nums6 = [3, 7, 12, 19, 25, 30];
// let evenNumber = nums6.find(x => x % 2 == 0 && x > 20)
// console.log(`First even number > 20 : ${evenNumber}`)

// /*
// Q6.
// let letters = ["p", "q", "r", "s", "t"];
// Use indexOf() to check whether "x" exists.
// If it doesn't exist, print "Not found". */
// let letters2 = ["p", "q", "r", "s", "t"];
// let letter2Exist = letters2.indexOf("x");

// console.log(letter2Exist == -1 ? "Letter x : Not found" : "Letter x : Found")

// /*
// Q7. (Tricky)
// let scores = [55, 42, 89, 99, 100, 37];
// Use findIndex() to find the index of first score ≥ 90. */
// let scores = [55, 42, 89, 99, 100, 37];
// let firstScore = scores.findIndex(x => x >= 90)
// console.log(`First score >= 90 : ${firstScore}`)

// /*
// Q8. (Logic based)
// let arr = [2, 8, 12, 17, 25, 30];
// Use find() to return the first number whose square is greater than 200. */
// let arr18 = [2, 8, 12, 17, 25, 30];
// let firstSqaureNum = arr18.find(x => x * x > 200)
// console.log(`First sqaure number > 200 : ${firstSqaureNum}`)

// /*
// Q9.
// let items = ["pen", "book", "pencil", "book", "eraser"];
// Use lastIndexOf() to find the last index of "book". */
// let items4 = ["pen", "book", "pencil", "book", "eraser"];
// let lastBookIndex = items4.lastIndexOf("book")
// console.log(`Last index of book in array : ${lastBookIndex}`)

// /*
// Q10. (Hard)
// let ages = [12, 15, 17, 18, 20, 21];
// Use find() to get the first age that is a multiple of 3 AND ≥ 18.
// */
// let ages1 = [12, 15, 17, 18, 20, 21];
// let firstAge = ages1.find(x => x % 3 == 0 && x >= 18)
// console.log(`First age which is multiple and greater than 18 : ${firstAge} `)

// /* ✅ Now your practice starts!
// Here are Topic 5 Practice Questions (Level 1):
// Q1.
// Print all values of an array using a for loop.
// let arr = [5, 10, 15, 20]; */
// let arr19 = [5, 10, 15, 20];
// for (let i = 0; i <= arr19.length - 1; i++) {
//     console.log(arr19[i])
// }

// /*
// Q2.
// Print all fruits using for...of loop.
// let fruits = ["apple", "mango", "banana"]; */
// let fruits3 = ["apple", "mango", "banana"];
// for (let f of fruits3) {
//     console.log(f)
// }

// /*
// Q3.
// Use forEach to print every color.
// let colors = ["red", "blue", "green"]; */
// let colors2 = ["red", "blue", "green"];
// colors2.forEach((val) => console.log(`${val}`))

// /*
// Q4.
// Using a for loop, print only even numbers.
// let nums = [2, 5, 8, 11, 14]; */
// let nums7 = [2, 5, 8, 11, 14];
// for (let i = 0; i <= nums7.length - 1; i++) {
//     if (nums7[i] % 2 == 0) {
//         console.log(nums7[i])
//     }
// }
// /*
// Q5.
// Using forEach, print the index + value like:
// Index 0 = A
// Index 1 = B
// let letters = ["A", "B", "C", "D"];*/
// let letters3 = ["A", "B", "C", "D"];

// letters3.forEach((val, ind) => {
//     console.log(`Index ${ind} = ${val}`)
// })

// /*⭐ Level 2 Questions
// Q1.
// Print the sum of all numbers in the array using a for loop.
// let nums = [5, 10, 15, 20];*/
// let nums8 = [5, 10, 15, 20];
// let nums8Sum = 0;

// for (let n = 0; n <= nums8.length - 1; n++) {
//     nums8Sum += nums8[n]
// }
// console.log(`Sum of ${nums8} = ${nums8Sum} `)

// /*
// Q2.
// Using for...of, print only the strings from this mixed array:
// let mix = [10, "apple", 20, "mango", 30, "banana"]; */
// let mix = [10, "apple", 20, "mango", 30, "banana"];
// for (let m of mix) {
//     if (typeof m === "string") {
//         console.log(m)
//     }
// }

// /*
// Q3.
// Using forEach, count how many values are greater than 50.
// let arr = [20, 55, 60, 40, 70, 10]; */
// let arr20 = [20, 55, 60, 40, 70, 10];
// let count2 = 0;
// arr20.forEach((val) => {
//     if (val > 50) {
//         count2++;
//     }
// })
// console.log(`Number of values > 50 = ${count2}`)

// /*
// Q4.
// Using a for loop, create a new array containing only the odd numbers.
// let arr2 = [3, 8, 11, 14, 21, 30]; */
// let arr21 = [3, 8, 11, 14, 21, 30];
// let newArr = []

// for (let a = 0; a <= arr21.length - 1; a++) {
//     if (arr21[a] % 2 != 0) {
//         newArr.push(arr21[a])
//     }
// }
// console.log(`New array with odd numbers = ${newArr}`)

// /*
// Q5.
// Using forEach, print values like this:
// Value: apple (length: 5)
// Value: mango (length: 5)
// let fruits = ["apple", "mango", "banana"]; */
// fruits3.forEach((val) => {
//     console.log(`Value ${val} : (length: ${val.length})`)
// })

// /*⭐ Practice Questions (Set 4 – Continued)
// 6️⃣ Print only string values from a mixed array
// let data = [10, "cat", true, "dog", 50, "apple"];

// // Expected Output:
// // cat
// // dog
// // apple */
// let data1 = [10, "cat", true, "dog", 50, "apple"];

// for (let f of data1) {
//     if (typeof f === "string") {
//         console.log(f)
//     }
// }

// /*
// 7️⃣ Count how many numbers are even in the array
// let nums = [11, 22, 33, 44, 55, 66];

// // Expected Output:
// // Even count = 3*/
// let nums9 = [11, 22, 33, 44, 55, 66];
// let evenCount = 0;
// for (let f of nums9) {
//     if (f % 2 == 0) {
//         evenCount++
//     }
// }
// console.log(`Even count = ${evenCount}`)

// /*
// 8️⃣ Create a new array of numbers doubled
// let values = [2, 4, 6, 8];
// // Expected Output: [4, 8, 12, 16] */
// let values = [2, 4, 6, 8];
// let newValueArr = [];

// for (let f of values) {
//     newValueArr.push(f + f)
// }
// console.log(newValueArr)

// /*
// 9️⃣ Find the largest value using a loop (no Math.max)
// let arr = [10, 55, 30, 88, 74];
// // Expected Output: Largest = 88 */
// let arr22 = [10, 55, 30, 88, 74];
// let max = arr22[0];

// // for (let b = 1; b <= arr22.length - 1; b++) {
// //     if (arr22[b] > max) {
// //         max = arr22[b]
// //     }
// // }
// arr22.forEach((val) => {
//     if (val > max) {
//         max = val
//     }
// })
// console.log(`Largest = ${max}`)

// /*
// 🔟 Print index and value together
// let colors = ["red", "blue", "green"];

// // Expected Output:
// // Index 0 → red
// // Index 1 → blue
// // Index 2 → green
//  */
// let colors3 = ["red", "blue", "green"];
// colors3.forEach((val, ind) => {
//     console.log(`Index ${ind} -> ${val}`)
// })

// /*🔥 Ready for the next set?

// Here are 5 more (slightly more challenging):

// 11️⃣ Count how many strings have length > 4
// let words = ["sun", "apple", "mango", "hi", "elephant"];
// // Expected Output: 3 */
// let words2 = ["sun", "apple", "mango", "hi", "elephant"];
// let wordsCount = 0;
// words2.forEach((val) => {
//     if (val.length > 4) {
//         wordsCount++
//     }
// })
// console.log(`Strings having length > 4 : ${wordsCount}`)

// /*
// 12️⃣ Create a new array with only numbers (filter out strings)
// let mix2 = [10, "pen", 30, "book", 50];
// // Expected Output: [10, 30, 50] */
// let mix2 = [10, "pen", 30, "book", 50];
// let newMix2 = [];
// mix2.forEach((val) => {
//     if (typeof val != "string") {
//         newMix2.push(val)
//     }
// })
// console.log(`New array with only numbers : ${newMix2}`)

// /*
// 13️⃣ Calculate product of all numbers
// let nums3 = [2, 3, 4, 5];
// // Expected Output: 120 */
// let nums10 = [2, 3, 4, 5];
// let nums10Sum = 1;
// nums10.forEach((val) => {
//     nums10Sum *= val;
// })
// console.log(`Product of all numbers : ${nums10Sum}`)

// /*
// 14️⃣ Find smallest number (without Math.min)
// let arr2 = [40, 12, 67, 3, 29];
// // Expected Output: 3 */
// let arr23 = [40, 12, 67, 3, 29];
// let min = arr23[0];

// for (let i = 1; i <= arr23.length - 1; i++) {
//     if (arr23[i] < min) {
//         min = arr23[i]
//     }
// }
// console.log(`Smallest number : ${min}`)

// /*
// 15️⃣ Print only values at even index
// let letters = ["a", "b", "c", "d", "e"];
// // Expected Output:
// // a
// // c
// // e */
// let letters4 = ["a", "b", "c", "d", "e"];
// letters4.forEach((val, ind) => {
//     if (ind % 2 == 0) {
//         console.log(val)
//     }
// })

// /*
// 🔹 Topic 5 — Practice Set (Part 4)
// 1️⃣ Print only negative numbers from the array
// let arr1 = [10, -5, 30, -12, 40, -7];
// // Print only negative values */
// let arr24 = [10, -5, 30, -12, 40, -7];
// arr24.forEach((val) => {
//     if (val < 0) {
//         console.log(val)
//     }
// })

// /*
// 2️⃣ Count how many strings start with the letter “a”
// let words = ["apple", "ball", "ant", "cat", "aeroplane"];
// // Count strings starting with "a" */
// let words3 = ["apple", "ball", "ant", "cat", "aeroplane"];
// words3.forEach((val) => {
//     if (val[0] == "a") {
//         console.log(val)
//     }
// })

// /*
// 3️⃣ Create a new array that contains squares of all numbers
// let nums = [2, 4, 6, 8];
// // Output => [4, 16, 36, 64]*/
// let nums11 = [2, 4, 6, 8];
// let newNums11 = []
// nums11.forEach((val) => {
//     newNums11.push(val * val)
// })
// console.log(`Square of all numbers : ${newNums11}`)

// /*
// 4️⃣ Find the total number of even numbers using for...of
// let values = [11, 24, 37, 40, 55, 62];
// // Count even numbers */
// let values1 = [11, 24, 37, 40, 55, 62];
// let valCount = 0;

// for (let f of values1) {
//     if (f % 2 == 0) {
//         valCount++
//     }
// }
// console.log(`Total number of even numbers : ${valCount}`)

// /*
// 5️⃣ Print index and value only if the value is greater than 50
// let marks = [45, 72, 31, 88, 19, 60];
// // Print only values > 50 with index */
// let marks1 = [45, 72, 31, 88, 19, 60];
// marks1.forEach((val, ind) => {
//     if (val > 50) {
//         console.log(`Value : ${val}, Index : ${ind}`)
//     }
// })

// /*⭐ Topic 5 — Level 3 (10 Questions)
// 1️⃣ Count how many strings have vowels inside
// let words = ["sky", "apple", "rhythm", "orange", "fly"];
// // Output: number of words containing vowels (a, e, i, o, u) */
// let words4 = ["sky", "apple", "rhythm", "orange", "fly", "tomato", "zebra", "egg"];
// let words4Count = 0;
// let vowels = "aeiou";
// words4.forEach((val) => {
//     for (let i = 0; i <= val.length - 1; i++) {
//         if (vowels.includes(val[i])) {
//             words4Count++
//             break
//         }
//     }
// })
// console.log(`Number of words containing vowels : ${words4Count}`)

// /*
// 2️⃣ Create a new array with only numbers divisible by both 3 and 5
// let nums = [10, 15, 30, 22, 45, 9]; */
// let nums24 = [10, 15, 30, 22, 45, 9];
// let newNums24 = []

// nums24.forEach((val) => {
//     if (val % 3 == 0 && val % 5 == 0) {
//         newNums24.push(val);
//     }
// })
// console.log(`new array with only numbers divisible by both 3 and 5 : ${newNums24}`)

// /*
// 3️⃣ Create an array of lengths of each string
// let fruits = ["apple", "kiwi", "banana", "mango"];
// // Output: [5, 4, 6, 5] */
// let fruits4 = ["apple", "kiwi", "banana", "mango"];
// let newFruits4 = [];
// fruits4.forEach((val) => {
//     newFruits4.push(val.length)
// })
// console.log(`Array of lengths of each string : ${newFruits4}`)

// /*
// 4️⃣ Find how many numbers are greater than average value of array
// let arr = [10, 20, 30, 40, 50]; */
// let arr25 = [10, 20, 30, 40, 50];

// let arr25Sum = 0;
// arr25.forEach(val => sum += val);

// let avg = sum / arr25.length;

// let arr25Count = 0;
// arr25.forEach(val => {
//     if (val > avg) arr25Count++;
// });

// console.log(`Numbers > than average value of array : ${arr25Count}`)
// // console.log(arrAverageVal, arrLength)

// /*
// 5️⃣ Count how many elements are NOT numbers
// let mix = [10, "cat", true, 99, "ball", undefined];*/
// let mix3 = [10, "cat", true, 99, "ball", undefined];
// let mixCount = 0;
// mix3.forEach((val) => {
//     if (typeof val != "number") {
//         mixCount++
//     }
// })
// console.log(`Number of elements not numbers : ${mixCount}`)

// /*
// 6️⃣ Make a new array with only initials of names
// let names = ["Ayaan", "Sara", "Meera", "Kabir"];
// // Output: ["A", "S", "M", "K"] */
// let names4 = ["Ayaan", "Sara", "Meera", "Kabir"];
// let initialNames = [];
// names4.forEach((val) => {
//     for (let i = 0; i <= val.length - 1; i++) {
//         initialNames.push(val[i])
//         break
//     }
// })
// console.log(`Array with only initials of names : ${initialNames}`)

// /*
// 7️⃣ Find the second largest number using loops
// let arr2 = [20, 50, 10, 40, 60];
// ANSWER: REFER QUESTION 14 LINE 80
// */

// /*
// 8️⃣ Create a new array of numbers increased by 10%
// let prices = [100, 200, 300]; */
// let prices = [100, 200, 300];
// let newPrices = []

// prices.forEach((val) => {
//     let num = (val / 10) + val;
//     newPrices.push(num)
// })
// console.log(`New prices increased by 10% : ${newPrices}`)

// /*
// 9️⃣ Count how many strings have length between 3 and 5
// let items = ["pen", "book", "cup", "television", "bag"]; */
// let items5 = ["pen", "book", "cup", "television", "bag"];
// let itemCount = 0;
// items5.forEach((val) => {
//     if (val.length > 3 && val.length < 5) {
//         itemCount++
//     }
// })
// console.log(`Number of strings having length = 4 : ${itemCount}`)

// /*
// 🔟 Sum only odd numbers from array
// let nums2 = [5, 12, 7, 9, 20, 33];
//  */
// let nums26 = [5, 12, 7, 9, 20, 33];
// let oddSum = 0;
// nums26.forEach((val) => {
//     if (val % 2 != 0) {
//         oddSum += val
//     }
// })
// console.log(`Sum of odd values : ${oddSum}`)

/*1️⃣ Create a new array with cumulative sum

// Example:
// Input → [1, 2, 3, 4]
// Output → [1, 3, 6, 10]

// let nums = [5, 10, 15, 20];
// Create a new array where each element is the cumulative sum */
// let nums27 = [5, 10, 15, 20];
// let newNums = []
// let firstVal = 0;

// nums27.forEach((val) => {
//     firstVal += val;
//     newNums.push(firstVal);
// })
// console.log(`Cumulative sum of array : ${newNums} \n`)

/*
2️⃣ Find all strings ending with “e”
let words = ["apple", "banana", "grape", "orange", "kiwi"];
Output → ["apple", "grape", "orange"] */
// let words5 = ["apple", "banana", "grape", "orange", "kiwi"];
// let newWords = []
// words5.forEach((val) => {
//     for (let i = val.length - 1; i >= 0; i--) {
//         if (val[i].includes("e")) {
//             newWords.push(val);
//             break
//         }
//     }
// })
// console.log(`Array of strings ending with "e" : ${newWords}`)

/*3️⃣ Find difference between largest and smallest numbers
let arr = [12, 45, 7, 22, 33];
Output → largest - smallest */
// let arr = [12, 45, 7, 22, 33];
// let largest = arr[0];
// let smallest = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         largest = arr[i];
//     }
//     if (arr[i] < smallest) {
//         smallest = arr[i];
//     }
// }
// console.log(`\n${largest} - ${smallest} = ${largest - smallest}`)

/*4️⃣ Count how many numbers are divisible by either 2 or 3
let nums2 = [2, 3, 4, 5, 6, 7, 9, 10];
Output → count */
// let nums2 = [2, 3, 4, 5, 6, 7, 9, 10];
// let count = 0;

// nums2.forEach((val) => {
//     if (val % 2 == 0 || val % 3 == 0) {
//         count++
//     }
// })
// console.log(`Numbers divisible by 2 or 3 : ${count}`)

/*5️⃣ Print all values in reverse order using loop
let arr3 = [10, 20, 30, 40, 50];
Output → 50 40 30 20 10 */
// let arr3 = [10, 20, 30, 40, 50];

// for (let i = arr3.length - 1; i >= 0; i--) {
//     console.log(arr3[i])
// }

/*6. Write a program to count how many numbers in the array are greater than 25.
Given:
let nums = [12, 27, 35, 8, 50, 22, 29];
Print how many values are greater than 25. */
// let nums = [12, 27, 35, 8, 50, 22, 29];
// let numsCount = 0;

// nums.forEach((val) => {
//     if (val > 25) {
//         numsCount++
//     }
// })
// console.log(`Numbers > 25 = ${numsCount}`)

/*7. Write a program to calculate the sum of all numbers divisible by 5 in the array.
Given:
let nums = [10, 13, 25, 7, 40, 33, 55];
Find the sum of all values that are divisible by 5. */
// let nums = [10, 13, 25, 7, 40, 33, 55];
// let sum = 0;

// nums.forEach((val) => {
//     if (val % 5 == 0) {
//         sum += val
//     }
// })

// console.log(`Sum = ${sum}`)

/*8. Write a program to find how many values in the array are between 20 and 50 (including both 20 and 50).
Given:
let nums = [12, 20, 35, 50, 7, 44, 29];
Count how many numbers are between 20 and 50 (inclusive). */
// let nums = [12, 20, 35, 50, 7, 44, 29];
// let count = 0;

// nums.forEach((val) => {
//     if (val >= 20 && val <= 50) {
//         count++
//     }
// })
// console.log(`Numbers between 20 and 50 = ${count}`)


/*9. Write a program to count how many numbers in the array are NOT divisible by 2.
Given:
let nums = [11, 24, 37, 42, 55, 60, 73];
Count how many numbers are NOT divisible by 2 (i.e., odd numbers). */
// let nums = [11, 24, 37, 42, 55, 60, 73];
// let c = 0;

// nums.forEach((val) => {
//     if (val % 2 != 0) {
//         c++
//     }
// })
// console.log(`Count of numbers not divisible by 2 = ${c}`)

/*10. Write a program to find the product of all numbers in the array.
Given:
let nums = [2, 3, 4, 5];
Find the product (multiplication of all numbers). */
// let nums = [2, 3, 4, 5];
// let product = 1;

// nums.forEach((val) => {
//     product *= val;
// })

// console.log(`Product = ${product}`)

/*🟨 Topic 5 – Level 4 (Advanced Array Questions)
Question 1
Find the second largest number in the array:
let arr = [12, 45, 7, 30, 22]; */
// let arr = [12, 45, 7, 30, 22];
// let largest = arr[0];
// let secondLargest = 0;

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         secondLargest = largest
//         largest = arr[i]
//     } else if (arr[i] != largest && arr[i] > secondLargest) {
//         secondLargest = arr[i]
//     }
// }
// console.log(`Second largest number = ${secondLargest}`)

/*
Question 2
Create a new array that contains only the even numbers from this array:
let arr = [5, 10, 15, 20, 25, 30]; */
// let arr = [5, 10, 15, 20, 25, 30];
// let newArr = []

// arr.forEach((val) => {
//     if (val % 2 == 0) {
//         newArr.push(val)
//     }
// })
// console.log(`Array with even numbers : ${newArr}`)

/*🟪 Topic 5 – Level 5 (Expert Array Questions)
Question 1
Find the largest difference between any two numbers in the array:
let arr = [12, 45, 7, 30, 22]; */
// let arr = [12, 45, 7, 22, 33];
// let largest = arr[0];
// let smallest = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         largest = arr[i];
//     }
//     if (arr[i] < smallest) {
//         smallest = arr[i];
//     }
// }
// console.log(`\n$Largest difference between any two numbers = ${largest - smallest}`)

/*
Question 2
Check if the array contains any duplicate numbers:
let arr = [5, 10, 15, 20, 10, 25]; */
// let arr = [5, 10, 15, 20, 10, 25];
// let emptyArr = []

// arr.forEach((val) => {
//     if (emptyArr.includes(val) == false) {
//         emptyArr.push(val)
//     }
// })
// console.log(emptyArr)

/*
Question 3
Find the sum of all prime numbers in the array:
let arr = [2, 3, 4, 5, 6, 7, 8, 9]; */
// let arr = [2, 3, 4, 5, 6, 7, 8, 9];
// let sum = 0;
// let result = 0;

// const isPrime = (num) => {
//     if (num <= 1) return false; // 1 and below are not prime

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return false; // divisible by i → not prime
//         }
//     }
//     return true;
// }

// arr.forEach((val) => {
//     result = isPrime(val)

//     if (result) {
//         sum += val;
//     }
// })

// console.log(`Sum of prime numbers = ${sum}`)

/*
Question 4
Create a new array where each element is the square of the original array element:
let arr = [2, 3, 4, 5]; */
// let arr = [2, 3, 4, 5];
// let newArr = [];

// arr.forEach((val) => {
//     newArr.push(val * val)
// })
// console.log(`Squared array : ${newArr}`)

/*Create a new array that contains only the numbers greater than the average of the original array.
Example array:
let arr = [10, 20, 30, 40, 50];

👉 Your task:
Find the average of all numbers in the array.
Create a new array that contains all numbers greater than the average. */
// let arr = [10, 20, 30, 40, 50];
// let newArr = []
// let sum = 0;

// let arrSum = 0;
// arr.forEach(val => sum += val);

// let avg = sum / arr.length;

// arr.forEach((val) => {
//     if (val > avg) {
//         newArr.push(val)
//     }
// })

// console.log(`Numbers > than average : ${newArr}`)
// console.log(arrAverageVal, arrLength)

/*📌 Question 5
Count how many numbers in the array are perfect squares.

Example:
let arr = [4, 7, 9, 10, 16, 25, 30]; */
// let arr = [4, 7, 9, 10, 16, 25, 30];
// let count = 0;

// arr.forEach((val) => {
//     if (Number.isInteger(Math.sqrt(val))) {
//         count++;
//     }

// })

// console.log(`Count of perfect square = ${count}`)

/* ✅ Topic 6 – Transforming Arrays
Level 1 – Practice Questions
1️⃣ Reverse Basics
Q1. Reverse the array: */
// let arr = [1, 2, 3, 4, 5];
// console.log(`Reversed array : ${arr.reverse()}`)

/*
Q2. Reverse this array without using reverse():
["a", "b", "c", "d"] */
// let alphaArr = ["a", "b", "c", "d"]
// let reverseArr = []
// for (let i = alphaArr.length - 1; i >= 0; i--) {
//     reverseArr.push(alphaArr[i])
// }
// console.log(`Reversed array : ${reverseArr}`)

/*
2️⃣ Sorting Basics
Q3. Sort this array in ascending order:
[50, 20, 10, 40, 30] */
// let ascenArr = [50, 20, 10, 40, 30];
// ascenArr.sort((a, b) => a - b)
// console.log(`Ascending order : ${ascenArr}`)

/*
Q4. Sort this array in descending order:
[3, 15, 8, 2, 7] */
// let descenArr = [3, 15, 8, 2, 7];
// descenArr.sort((a, b) => b - a)
// console.log(`Descending array : ${descenArr}`)

/*
3️⃣ Map Basics
Q5. Create a new array that contains each number multiplied by 3:
[2, 4, 6, 8] */
// let mapArr = [2, 4, 6, 8]
// let value = mapArr.map((val) => val * 3)
// console.log(`Mapping Array :  ${value}`)
/*
Q6. Convert each string to uppercase:
["apple", "banana", "mango"] */
// let fruitArr = ["apple", "banana", "mango"]
// let fruitNewArr = fruitArr.map((val) => val.toUpperCase())
// console.log(`Uppercase array :  ${fruitNewArr}`)
/*
4️⃣ Filter Basics
Q7. Filter only the even numbers from this array:
[10, 11, 12, 13, 14, 15] */
// let filterNum = [10, 11, 12, 13, 14, 15]
// let filterNumVal = filterNum.filter((val) => val % 2 === 0)
// console.log(`Even number array : ${filterNumVal}`)
/*
Q8. Filter only the strings that start with the letter "A":
["Apple", "Ball", "Ant", "Dog", "Axe"] */
// let filterWords = ["Apple", "Ball", "Ant", "Dog", "Axe"];
// let filterWordsVal = filterWords.filter((val) => val[0] === "A")
// console.log(`Words starting with A : ${filterWordsVal}`)
/*
5️⃣ Reduce Basics
Q9. Use reduce to find the sum of this array:
[5, 10, 15, 20] */
// let sumArr = [5, 10, 15, 20]
// let sum = sumArr.reduce((total, num) => total + num, 0)
// console.log(`Sum : ${sum}`)
/*
Q10. Use reduce to find the product of all numbers:
[2, 3, 4]*/
// let productArr = [2, 3, 4]
// let product = productArr.reduce((total, num) => total * num, 1)
// console.log(`Product : ${product}`)

/*
✅ Topic 6 – Level 2
11. Flatten a 2D array into a 1D array
Example:
[[1, 2], [3, 4], [5]] → [1, 2, 3, 4, 5] */
// let arr = [[1, 2], [3, 4], [5]];
// let newArr = arr.reduce((a, b) => a.concat(b), [])
// console.log(`2D array into 1D : ${newArr}`)

// /*
// 12. Double only the even numbers using map + filter
// Input:
// [1, 2, 3, 4, 5, 6]
// Output should be:
// [4, 8, 12] */
// let arr2 = [1, 2, 3, 4, 5, 6]
// let evenNum = arr2.filter((val) => val % 2 === 0)
// let doubleVal = evenNum.map((val) => val * 2)
// console.log(`Question 12 : ${doubleVal}`)
// /*
// 13. From an array of strings, return only those whose length > 4
// Input:
// ["pen", "laptop", "cup", "charger"]
// Output:
// ["laptop", "charger"] */
// let arrOfStrings = ["pen", "laptop", "cup", "charger"];
// let strings = arrOfStrings.filter((val) => val.length > 4)
// console.log(`Strings (length > 4) : ${strings}`)
// /*
// 14. Count how many numbers are greater than 50
// Input:
// [20, 55, 80, 12, 99, 31]
// Output:
// 3 */
// let arr3 = [20, 55, 80, 12, 99, 31];
// let count = arr3.filter((val) => {
//     if (val > 50) {
//         return val
//     }
// })
// console.log(`Count = ${count.length}`)

// /*
// 15. Convert an array of numbers into an array of objects
// Input:
// [10, 20, 30]
// Output:
// [{value:10}, {value:20}, {value:30}] */
// let arr4 = [10, 20, 30];
// let arrOfObj = arr4.map((val) => {
//     return { value: val }
// })
// console.log(arrOfObj)

// /*
// 16. Remove empty strings from an array
// Input:
// ["apple", "", "mango", "", "banana"]
// Output:
// ["apple", "mango", "banana"] */
// let arr5 = ["apple", "", "mango", "", "banana"];
// let removeEmptyStr = arr5.filter((val) => val !== "")
// console.log(removeEmptyStr)

// /*
// 17. Capitalize only the first letter of each word
// Input:
// ["apple", "banana", "mango"]
// Output:
// ["Apple", "Banana", "Mango"] */
// let arr6 = ["apple", "banana", "mango"];
// let capital = arr6.map((val) => {
//     let firstPart = val.charAt(0).toUpperCase()
//     let secondPart = val.slice(1)
//     let fullPart = firstPart + secondPart
//     return fullPart
// })
// console.log(capital)

// /*
// 18. Find the longest word in an array
// Input:
// ["cat", "elephant", "tiger", "lion"]
// Output:
// "elephant" */
// let wordArr = ["cat", "elephant", "tiger", "lion"];
// let longestWord = wordArr.filter((val) => val.length > 5)
// console.log(longestWord)

// /*
// 19. Combine two arrays using spread operator
// Example:
// Input:
// [1,2,3] and [4,5,6]
// Output:
// [1,2,3,4,5,6] */
// let arrOne = [1, 2, 3]
// let arrTwo = [4, 5, 6]
// let mainArr = [...arrOne, ...arrTwo]
// console.log(mainArr)

// /*
// 20. Remove duplicates using filter + indexOf
// Input:
// [1,2,2,3,4,4,5]
// Output:
// [1,2,3,4,5] */
// let arr8 = [1, 2, 2, 3, 4, 4, 5];
// let duplicates = arr8.filter((val, index) => arr8.indexOf(val) === index)
// console.log(duplicates)

/* Topic 7 - Sorting and Reversing
 📌 Level 1 – Reverse & Basic Sort
1.Reverse the array:
[10, 20, 30, 40, 50]*/
// let arr1 = [10, 20, 30, 40, 50];
// let reversedArr = arr1.reverse();
// console.log(reversedArr)

// /*
// 2.Reverse this array manually (no reverse()):
// ["a", "b", "c", "d"]*/
// let alphArr = ["a", "b", "c", "d"];
// let alphaNewArr = []
// for (let i = alphArr.length - 1; i >= 0; i--) {
//     alphaNewArr.push(alphArr[i])
// }
// console.log(alphaNewArr)

// /*
// 3.Sort this array in ascending order:
// [50, 10, 40, 20, 30]*/
// let ascen = arr1.sort((a, b) => a - b)
// console.log(ascen)
// /*
// 4.Sort this array in descending order:
// [3, 15, 8, 2, 7]*/
// let descen = arr1.sort((a, b) => b - a)
// console.log(descen)

// /*
// 📌 Level 2 – Sorting Strings
// 5.Sort alphabetically:
// ["banana", "apple", "mango", "grapes"] */
// let arr2 = ["banana", "apple", "mango", "grapes"];
// let sort = arr2.sort();
// console.log(sort)

// /*
// 6.Sort reverse alphabetical:
// ["dog", "cat", "elephant", "bear"]*/
// let arr3 = ["dog", "cat", "elephant", "bear"]
// let sort1 = arr3.sort();
// let reverseArr3 = sort1.reverse();
// console.log(reverseArr3)
// /*
// 📌 Level 3 – Custom Sorting
// 7.Sort by length of string:
// ["pen", "laptop", "cup", "charger"]*/
// let arr4 = ["pen", "laptop", "cup", "charger"];
// let sort2 = arr4.sort((a, b) => a.length - b.length);
// console.log(sort2)

// /*
// 8.Sort by last letter of each word:
// ["apple", "banana", "kiwi", "mango"]*/
// let arr5 = ["apple", "banana", "kiwi", "mango"];
// let sort3 = arr5.sort((a, b) => {
//     const lastCharA = a.slice(-1).toLowerCase();
//     const lastCharB = b.slice(-1).toLowerCase();
//     return lastCharA.localeCompare(lastCharB)
// })
// console.log(sort3)

// /*
// 9.Case-insensitive sorting:
// ["Apple", "banana", "Cherry", "apricot"]*/
// let arr6 = ["Apple", "banana", "Cherry", "apricot"];
// let sort4 = arr6.sort((a, b) => a.localeCompare(b))
// console.log(sort4)

// /*
// 📌 Level 4 – Mixed Questions
// 10.Sort an array of objects by price:
// [
//   { item: "pen", price: 10 },
//   { item: "book", price: 50 },
//   { item: "pencil", price: 5 }
// ]*/
// let arrObject = [
//     { item: "pen", price: 10 },
//     { item: "book", price: 50 },
//     { item: "pencil", price: 5 }
// ];
// let sort5 = arrObject.sort((a, b) => a.price - b.price)
// console.log(sort5)
// /*
// 11.Sort numbers but keep duplicates:
// [4, 2, 9, 4, 1, 2]*/
// let arr7 = [4, 2, 9, 4, 1, 2];
// let sort6 = arr7.sort((a, b) => a - b)
// console.log(sort6)

/*12. Sort strings by length (shortest → longest)
Example input: ["apple", "kiwi", "banana", "mango"] */
// let arr8 = ["apple", "kiwi", "banana", "mango"];
// let sort8 = arr8.sort((a, b) => a.length - b.length)
// console.log(sort8)

// /*13. Sort array of numbers in descending order
// Example input: [5, 1, 9, 3] */
// let arr9 = [5, 1, 9, 3];
// let sort9 = arr9.sort((a, b) => b - a)
// console.log(sort9)

// /*14. Sort objects by name alphabetically (case-insensitive)
// Example input:
// [
//   { name: "Rohit", age: 20 },
//   { name: "ali", age: 22 },
//   { name: "Mina", age: 19 }
// ] */
// let data = [
//   { name: "Rohit", age: 20 },
//   { name: "ali", age: 22 },
//   { name: "Mina", age: 19 }
// ]
// let sort10 = data.sort((a, b) => a.name.localeCompare(b.name))
// console.log(sort10)

// /*15. Sort array of full names by last name
// Example input:
// ["Sara Ali", "John Doe", "Riya Singh"] */
// let names = ["Sara Ali", "John Doe", "Riya Singh"];

// let sortedByLastName = names.sort((a, b) => {
//   let lastNameA = a.split(" ").pop(); // get last word
//   let lastNameB = b.split(" ").pop();
//   // console.log(lastNameA)
//   return lastNameA.localeCompare(lastNameB);
// });

// console.log(sortedByLastName);

/*✅ 16. Convert array of numbers into their squares using map()
Example Input:
[2, 4, 6, 8]
Expected Output:
[4, 16, 36, 64] */
// let arr = [2, 4, 6, 8];
// let newValues = arr.map((val) => val * val)
// console.log(newValues)

// /*17. Filter names that start with the letter "A"
// Example Input:
// ["Ali", "Sara", "Aman", "John", "Arjun"]
// Expected Output:
// ["Ali", "Aman", "Arjun"] */
// let names = ["Ali", "Sara", "Aman", "John", "Arjun"];
// let filterNames = names.filter((val) => val.startsWith("A"))
// console.log(filterNames)

// /*✅ 18. Find the sum of all even numbers in an array
// Example Input:
// [5, 8, 12, 3, 7, 10]

// Expected Output:
// 30 */
// let arrNums = [5, 8, 12, 3, 7, 10];
// let evenNums = arrNums.filter((val) => val % 2 === 0)
// let sum = evenNums.reduce((sum, val) => sum + val, 0)
// console.log(sum)

// /*19. Convert an array of strings to uppercase
// Example Input:
// ["apple", "kiwi", "mango"]

// Expected Output:
// ["APPLE", "KIWI", "MANGO"] */
// let fruits = ["apple", "kiwi", "mango"];
// let uppercase = fruits.map((val) => val.toUpperCase())
// console.log(uppercase)

// /*20. Remove all falsy values from an array

// Falsy values include:
// false, 0, "", null, undefined, NaN

// Example Input:
// [0, "hello", false, 42, "", null, "world", undefined]
// Expected Output:
// ["hello", 42, "world" */

// let falsyArr = [0, "hello", false, 42, "", null, "world", undefined];
// let filter = falsyArr.filter((val) => val)
// console.log(filter)

// /*21. Count how many times each element appears in an array
// Example Input:
// ["apple", "mango", "apple", "kiwi", "mango", "apple"]
// Expected Output:
// {
//   apple: 3,
//   mango: 2,
//   kiwi: 1
// } */

// let arrOfFruits = ["apple", "mango", "apple", "kiwi", "mango", "apple"];
// let counts = {};

// arrOfFruits.forEach(val => {
//   counts[val] = (counts[val] || 0) + 1;
// });

// console.log(counts);

/*
✅ Topic 8 – Practice Questions (Level 1)
1.Merge these two arrays using concat() */
// let a1 = [10, 20];
// let a2 = [30, 40];
// let a3 = a1.concat(a2);
// console.log(a3)

// /*2.Merge these three arrays using spread operator (...)*/
// let b1 = ["red", "blue"];
// let b2 = ["green"];
// let b3 = ["yellow", "pink"];
// let b4 = [...b1, ...b2, ...b3, "orange", "violet"];
// console.log(b4)

// /*3.Copy this array using slice() */
// let c1 = [5, 10, 15, 20];
// let copyC1 = c1.slice();
// console.log(copyC1)

// /*4.
// Create a new array that contains:
// First element from arr1
// All elements of arr2
// Last element from arr1
// Expected structure example:
// [1, 4, 5, 6, 3]*/
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let newArr = [arr1[0], ...arr2, arr1[2]]
// console.log(newArr)

// /*5.
// Copy only the middle two elements from this array using slice
// Expected:
// [200, 300] */
// let nums = [100, 200, 300, 400];
// let middleElements = nums.slice(1, 3)
// console.log(middleElements)

// /* Topic 8 – Level 2 Questions (Merging & Copying Arrays)

// Solve these using concat, spread (...), and slice.

// 1️⃣ Merge two arrays but remove duplicates
// Input:
// let a = [1, 2, 3];
// let b = [3, 4, 5];
// Expected structure example:
// [1, 2, 3, 4, 5] */
// let a = [1, 2, 3];
// let b = [3, 4, 5];
// let mergedArr = a.concat(b);
// let removeDuplicates = mergedArr.filter((val, index) => mergedArr.indexOf(val) === index)
// console.log(removeDuplicates)

// /*2️⃣ Merge an array of arrays into a single array (use spread)
// Input:
// let arr = [[10, 20], [30, 40], [50]];
// Expected:
// [10, 20, 30, 40, 50] */
// let arr = [[10, 20], [30, 40], [50]];
// let mergedSingleArr = [...arr[0], ...arr[1], ...arr[2]]
// console.log(mergedSingleArr)

// /*3️⃣ Copy only the last 3 elements of the array using slice
// Expected:
// [15, 20, 25, 30] → but using slice only */
// let nums1 = [5, 10, 15, 20, 25, 30];
// let slicedNum1 = nums1.slice(2, nums1.length)
// console.log(slicedNum1)

// /*4️⃣ Create a new array by placing arr2 inside arr1
// Example:
// arr1 = [1, 2, 3];
// arr2 = [4, 5];
// Expected:
// [1, 2, 3, 4, 5, 1, 2, 3]
// (arr2 goes in the center, arr1 repeated at end)*/
// let arrA = [1, 2, 3];
// let arrB = [4, 5];
// let arrC = [...arrA, ...arrB, ...arrA]
// console.log(arrC)

// /*5️⃣ Create a shallow copy of an array of objects using spread
// Input:
// let products = [
//   { name: "pen", price: 10 },
//   { name: "book", price: 50 }
// ];
// Expected:
// A new copied array (not reference)*/
// let products = [
//   { name: "pen", price: 10 },
//   { name: "book", price: 50 }
// ];
// let productsCopy = [...products]
// console.log(productsCopy)

// /*6️⃣ Merge two arrays and then copy only the even numbers from the merged array
// Input:
// let x = [1, 2, 3, 4];
// let y = [5, 6, 7, 8];
// Expected example:
// [2, 4, 6, 8] */
// let x = [1, 2, 3, 4];
// let y = [5, 6, 7, 8];
// let xy = [...x, ...y];
// let evennums = xy.filter((val) => val % 2 === 0)
// console.log(evennums)

// /*7️⃣ Insert arr2 into the middle of arr1 using spread
// Input:
// let arr1 = [1, 2, 3, 7, 8];
// let arr2 = [4, 5, 6];
// Expected:
// [1, 2, 3, 4, 5, 6, 7, 8]*/
// let arrX = [1, 2, 3, 7, 8];
// let arrY = [4, 5, 6];
// let arrXY = [...arrX.slice(0, 3), ...arrY, ...arrX.slice(3, arrX.length)]
// console.log(arrXY)

// /*8️⃣ Copy all elements except the first and last
// Input:
// let data = [100, 200, 300, 400, 500];
// Expected:
// [200, 300, 400] */
// let data = [100, 200, 300, 400, 500];
// let dataCopy = [...data.slice(1, 4)]
// console.log(dataCopy)

// /*9️⃣ Spread two arrays and add extra values between them
// Input:
// let p = ["a", "b"];
// let q = ["x", "y"];
// Expected:
// ["a", "b", "m", "n", "x", "y"]
// (m and n added in between using spread)*/
// let p = ["a", "b"];
// let q = ["x", "y"];
// let r = [...p, "m", "n", ...q]
// console.log(r)

// /*🔟 Combine 3 arrays and then copy only unique values
// Input:
// let a = [1, 2, 3];
// let b = [3, 4];
// let c = [2, 5];
// Expected:
// [1, 2, 3, 4, 5]*/
// let e = [1, 2, 3];
// let f = [3, 4];
// let g = [2, 5];
// let h = [...e, ...f, ...g];
// let i = h.filter((val, ind) => h.indexOf(val) === ind)
// console.log(i)

/*Topic 8 – Level 3 Questions (Hard Level)
1️⃣ Combine and Clean Data
You have two arrays containing student names.
Some names appear in both arrays.
let grp1 = ["Ali", "Sara", "Mina", "John"];
let grp2 = ["Mina", "Rohit", "Ali", "Zara"];
👉 Create one array with unique names only (no duplicates). */
// let grp1 = ["Ali", "Sara", "Mina", "John"];
// let grp2 = ["Mina", "Rohit", "Ali", "Zara"];
// let grp3 = [...grp1, ...grp2];
// let uniqueNames = grp3.filter((val, ind) => grp3.indexOf(val) === ind)
// console.log(uniqueNames)

// /*2️⃣ Merge Nested Arrays into One Flat Array
// let items = [
//   ["pen", "pencil"],
//   ["book"],
//   ["eraser", "sharpener"]
// ];
// 👉 Flatten this completely into one array using spread + slice/concat logic. */
// let items = [
//   ["pen", "pencil"],
//   ["book"],
//   ["eraser", "sharpener"]
// ];
// let itemsArr = [...items[0], ...items[1], ...items[2]]
// console.log(itemsArr)

// /*3️⃣ Extract and Merge Specific Parts
// let a = [10, 20, 30, 40];
// let b = [100, 200, 300];
// 👉 Create a new array containing:
// first two of a + all of b + last two of a
// Expected structure example:
// [10, 20, 100, 200, 300, 30, 40]*/
// let aa = [10, 20, 30, 40];
// let bb = [100, 200, 300];
// let cc = [...aa.slice(0, 2), ...bb, ...aa.slice(2, aa.length)]
// console.log(cc)

// /*4️⃣ Copy Array Without Reference (Deep Copy)
// let students = [
//   { name: "Ali", score: 80 },
//   { name: "Sara", score: 90 }
// ];
// 👉 Create a deep copy (not shallow) so that editing the new array doesn't affect the original.
// (Hint: Use spread + additional logic)*/
// let students = [
//   { name: "Ali", score: 80 },
//   { name: "Sara", score: 90 }
// ];
// let studentsCopy = students.map((val) => {
//   return { ...val }
// })
// studentsCopy[0].score = 50
// console.log(`Original: ${JSON.stringify(students)} \nDuplicate: ${JSON.stringify(studentsCopy)}`)

// /*5️⃣ Insert an Array in the Middle of Another
// let x = [1, 2, 3, 7, 8];
// let y = [4, 5, 6];
// 👉 Merge them so the output becomes:
// [1, 2, 3, 4, 5, 6, 7, 8]*/
// let x1 = [1, 2, 3, 7, 8];
// let y1 = [4, 5, 6];
// let xy1 = [...x1.slice(0, 3), ...y1, ...x1.slice(3, x1.length)]
// console.log(xy1)

// /*6️⃣ Merge Arrays & Keep Only Even Numbers
// let arr1 = [3, 6, 9];
// let arr2 = [2, 4, 8, 6];
// let arr3 = [5, 7, 10];
// 👉 Merge all → then extract unique even numbers only.*/
// let arr1 = [3, 6, 9];
// let arr2 = [2, 4, 8, 6];
// let arr3 = [5, 7, 10];
// let mergeAll = [...arr1, ...arr2, ...arr3];
// let filterMerge = mergeAll.filter((val, ind) => val % 2 === 0 && mergeAll.indexOf(val) === ind)
// console.log(filterMerge.sort((a, b) => a - b))

// /*7️⃣ Copy Only Middle Portion Dynamically
// let data = [10, 20, 30, 40, 50, 60];
// 👉 Create a new array containing only the middle 2 elements, no matter how long the array is.*/
// let data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// let mid = Math.floor(data.length / 2); // middle index = 2
// let middleTwo = data.slice(mid - 1, mid + 1); // indexes 1 and 2
// console.log(middleTwo);

// /*8️⃣ Alternate Merge (zig-zag merge)
// let p = [1, 3, 5];
// let q = [2, 4, 6];
// 👉 Merge like:
// [1, 2, 3, 4, 5, 6]
// without using loops (only spread, slice, concat tricks allowed).*/
// let p = [1, 3, 5];
// let q = [2, 4, 6];
// let interleaved = [];
// let maxLength = Math.max(p.length, q.length);

// for (let i = 0; i < maxLength; i++) {
//   if (i < p.length) interleaved.push(p[i]); // add element from p if exists
//   if (i < q.length) interleaved.push(q[i]); // add element from q if exists
// }

// console.log(interleaved);

// /*9️⃣ Merge Arrays but Keep Large Values Only
// let a = [10, 5, 30];
// let b = [25, 40, 5];
// 👉 Merge and return elements greater than 10 only, no duplicates.*/
// let a = [10, 5, 30];
// let b = [25, 40, 5];
// let c = [...a, ...b]
// let filterC = c.filter((val, ind) => c.indexOf(val) === ind && val > 10)
// console.log(filterC)

// /*🔟 Replace a Portion of Array Using Spread
// let arr = [10, 20, 30, 40, 50];
// let replacement = ["a", "b", "c"];
// 👉 Replace the middle 3 numbers with replacement array
// → expected:
// [10, 20, "a", "b", "c", 50] */
// let arr = [10, 20, 30, 40, 50];
// let replacement = ["a", "b", "c"];
// let newArr = [...arr.slice(0, 2), ...replacement, ...arr.slice(arr.length - 1)]
// console.log(newArr)

/*⭐ Topic 9: Advanced Array Methods – Practice Questions
LEVEL 1 — Basic Understanding (10 Questions)

1. Use map to double each number in this array:
let nums = [2, 5, 8, 10]; */
// let nums = [2, 5, 8, 10];
// let double = nums.map((val) => val * 2)
// console.log(double)

// /*
// 2. Use filter to get only the names longer than 4 letters:
// let names = ["Ali", "Sara", "Zara", "Mina", "Joseph"];*/
// let names = ["Ali", "Sara", "Zara", "Mina", "Joseph"];
// let longerNames = names.filter((name) => name.length > 4)
// console.log(longerNames)
// /*
// 3. Use reduce to find the sum of this array:
// let arr = [10, 20, 30, 40];*/
// let arr = [10, 20, 30, 40];
// let arrSum = arr.reduce((sum, num) => sum += num, 0)
// console.log(arrSum)

// /*
// 4. Use find to get the first number greater than 50:
// let numbers = [10, 25, 60, 45, 80];*/
// let numbers = [10, 25, 60, 45, 80];
// let firstNum = numbers.find((num) => num > 50)
// console.log(firstNum)

// /*
// 5. Use some to check if the array has any negative number:
// let values = [5, 8, 12, -3, 9];*/
// let values = [5, 8, 12, -3, 9];
// let negativeValue = values.some((val) => val < 0)
// console.log(negativeValue)

// /*
// 6. Use every to check if all values are even:
// let nums2 = [2, 4, 6, 8];*/
// let nums2 = [2, 4, 6, 8];
// let evenNum = nums2.every((val) => val % 2 === 0)
// console.log(evenNum)

// /*
// 7. Use map to convert each string to uppercase:
// let fruits = ["apple", "mango", "kiwi"]; */
// let fruits = ["apple", "mango", "kiwi"];
// let uppercase = fruits.map((name) => name.toUpperCase())
// console.log(uppercase)

// /*
// 8. Use filter to keep only the numbers divisible by 3:
// let nums3 = [9, 12, 15, 22, 25];*/
// let nums3 = [9, 12, 15, 22, 25];
// let divisible = nums3.filter((val) => val % 3 === 0)
// console.log(divisible)

// /*
// 9. Use sort to sort this array in ascending order:
// let arr2 = [40, 10, 50, 20, 30];*/
// let arr2 = [40, 10, 50, 20, 30];
// let ascen = arr2.sort((a, b) => a - b)
// console.log(ascen)

// /*
// 10. Use forEach to print each element of the array:
// let colors = ["red", "green", "blue"]; */
// let colors = ["red", "green", "blue"];
// colors.forEach((val) => console.log(val))

/*⭐ LEVEL 2 — Intermediate Questions (10 Questions)
1️⃣ Use map + filter:
From the array, double the even numbers only.
let nums = [3, 6, 8, 11, 14];*/
// let nums = [3, 6, 8, 11, 14];
// let evenNum = nums.filter((num) => num % 2 === 0)
// let doubleNums = evenNum.map((num) => num * 2)
// console.log(doubleNums)
// /*
// 2️⃣ Use reduce:
// Count how many odd numbers are in the array.
// let arr = [10, 13, 17, 22, 25, 30]; */
// let arr = [10, 13, 17, 22, 25, 30];
// let oddNums = arr.filter((num) => num % 2 != 0)
// console.log(oddNums.length)

// /*
// 3️⃣ Use filter + map:
// Extract names starting with "A", and convert them to uppercase.
// let names = ["Ali", "Sara", "Anya", "Zoya", "Arman"];*/
// let names = ["Ali", "Sara", "Anya", "Zoya", "Arman"];
// let namesWithA = names.filter((name) => name[0] === "A")
// let uppercase = namesWithA.map((name) => name.toUpperCase())
// console.log(uppercase)

// /*
// 4️⃣ Use find:
// Find the first string that has more than 5 characters.
// let words = ["hi", "apple", "banana", "cat", "television"];*/
// let words = ["hi", "apple", "banana", "cat", "television"];
// let firstString = words.find((word) => word.length > 5)
// console.log(firstString)

// /*
// 5️⃣ Use some:
// Check if the array has any value divisible by 7.
// let nums2 = [14, 21, 33, 40, 55]; */
// let nums2 = [14, 21, 33, 40, 55];
// let divisible = nums2.some((num) => num % 7 === 0)
// console.log(divisible)

// /*
// 6️⃣ Use every:
// Check if all numbers are positive.
// let values = [4, 9, 13, -2, 7]; */
// let values = [4, 9, 13, -2, 7];
// let positiveValue = values.every((val) => val > 0)
// console.log(positiveValue)

// /*
// 7️⃣ Use map:
// Extract only the first letter of each word.
// let items = ["car", "bike", "train", "bus"]; */
// let items = ["car", "bike", "train", "bus"];
// let firstLetter = items.map((name) => name[0])
// console.log(firstLetter)

// /*
// 8️⃣ Use filter:
// Remove all falsy values from the array.
// Falsy values: 0, "", null, undefined, false, NaN
// let mix = [0, "Hi", "", 5, null, false, "Test", undefined]; */
// let mix = [0, "Hi", "", 5, null, false, "Test", undefined];
// let truthyValues = mix.filter((val) => val)
// console.log(truthyValues)

// /*
// 9️⃣ Use sort:
// Sort the array of strings alphabetically.
// let fruits = ["banana", "apple", "kiwi", "mango"];*/
// let fruits = ["banana", "apple", "kiwi", "mango"];
// let sortFruits = fruits.sort()
// console.log(sortFruits)

// /*
// 🔟 Use reduce:
// Find the maximum value from the array.
// let nums3 = [12, 45, 7, 89, 33]; */
// let nums3 = [12, 45, 7, 89, 33];
// let maxVal = nums3.reduce((max, curr) => max > curr ? max : curr, 0)
// console.log(maxVal)

/*⭐ LEVEL 3 — HARD QUESTIONS (10 Questions)
1️⃣ Filter + Map + Reduce
From the array, double only the even numbers and then find the sum of the doubled values.
let nums = [4, 11, 6, 9, 15, 8];*/
// let nums = [4, 11, 6, 9, 15, 8];
// let evenNums = nums.filter((num) => num % 2 === 0)
// let doubleNums = evenNums.map((num) => num * 2)
// let sum = doubleNums.reduce((sum, num) => sum += num, 0)
// console.log(sum)

// /*
// 2️⃣ Array of Objects — Filter
// Get all products with a price greater than 1000.
// let products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Mouse", price: 700 },
//   { name: "Keyboard", price: 1200 },
//   { name: "Monitor", price: 8000 }
// ];*/
// let products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Mouse", price: 700 },
//   { name: "Keyboard", price: 1200 },
//   { name: "Monitor", price: 8000 }
// ];
// let prices = products.filter((obj) => obj.price > 1000)
// console.log(prices)

// /*
// 3️⃣ Array of Objects — Find
// Find the student with the highest score.
// let students = [
//   { name: "Ali", score: 78 },
//   { name: "Sara", score: 92 },
//   { name: "John", score: 85 }
// ];*/
// let students = [
//   { name: "Ali", score: 78 },
//   { name: "Sara", score: 92 },
//   { name: "John", score: 85 }
// ];
// let score = students.find((val) => val.score > 90)
// console.log(score)

// /*
// 4️⃣ Sort Objects
// Sort the students by age (ascending).
// let people = [
//   { name: "Aman", age: 25 },
//   { name: "Zara", age: 19 },
//   { name: "John", age: 30 }
// ];*/
// let people = [
//   { name: "Aman", age: 25 },
//   { name: "Zara", age: 19 },
//   { name: "John", age: 30 }
// ];
// let sortAge = people.sort((a, b) => a.age - b.age)
// console.log(sortAge)

// /*
// 5️⃣ Reduce — Count words
// Count how many words in the array contain the letter “a” (case-insensitive).
// let words = ["Apple", "Kiwi", "banana", "Mango", "Berry"];*/
// let words = ["Apple", "Kiwi", "banana", "Mango", "Berry"];
// let lowercase = words.map((val) => val.toLowerCase())
//   .filter((val) => val.includes("a"))
//   .length;
// let count = words.map((val) => val.toLowerCase())
//   .reduce((count, val) => {
//     return val.includes("a") ? count + 1 : count
//   }, 0)
// console.log(`Map filter method : ${lowercase}, Reduce method : ${count}`)

// /*
// 6️⃣ Nested Array — Flatten
// Flatten this nested array into a single-level array.
// let arr = [1, [2, 3], [4, [5, 6]]];
// (Use reduce OR flat)*/
// let arr = [1, [2, 3], [4, [5, 6]]];
// let flat = arr.flat(2)
// console.log(flat)

// /*
// 7️⃣ Filter + Some
// Get only those objects where at least one hobby contains "ing".
// let users = [
//   { name: "Ali", hobbies: ["reading", "swim"] },
//   { name: "Sara", hobbies: ["dance", "cooking"] },
//   { name: "John", hobbies: ["run", "box"] }
// ];*/
// let users = [
//   { name: "Ali", hobbies: ["reading", "swim"] },
//   { name: "Sara", hobbies: ["dance", "cooking"] },
//   { name: "John", hobbies: ["run", "box"] }
// ];
// let hobbies = users.filter((val) => {
//   return val.hobbies.some(hobby => hobby.includes("ing"))
// })
// console.log(hobbies)

// /*
// 8️⃣ Chaining — Hard
// Take the numbers, remove negatives, square them, and sort in descending order.
// let nums2 = [3, -2, 10, -5, 8, 1];*/
// let nums2 = [3, -2, 10, -5, 8, 1];
// let newNums = nums2.filter((num) => num > 0)
//   .map((num) => num * num)
//   .sort((a, b) => b - a)
// console.log(newNums)

// /*
// 9️⃣ Highest Price (reduce)
// Find the product with the highest price.
// let items = [
//   { name: "Bag", price: 900 },
//   { name: "Watch", price: 3500 },
//   { name: "Shoes", price: 2500 }
// ]; */
// let items = [
//   { name: "Bag", price: 900 },
//   { name: "Watch", price: 3500 },
//   { name: "Shoes", price: 2500 }
// ];
// let highestPrice = items.reduce((highest, curr) => highest.price > curr.price ? highest : curr)
// console.log(highestPrice)

// /*
// 🔟 Real-World Example
// Extract all unique skills from this list of users.
// let devs = [
//   { name: "Aman", skills: ["JS", "HTML"] },
//   { name: "Sara", skills: ["CSS", "JS"] },
//   { name: "Ravi", skills: ["React", "HTML"] }
// ];
// Expected output:
// ["JS", "HTML", "CSS", "React"] */
// let devs = [
//   { name: "Aman", skills: ["JS", "HTML"] },
//   { name: "Sara", skills: ["CSS", "JS"] },
//   { name: "Ravi", skills: ["React", "HTML"] }
// ];
// let skills = devs.flatMap((val) => val.skills)
// let uniqueSkills = skills.filter((skill, ind) => skills.indexOf(skill) === ind)
// console.log(uniqueSkills)

/*2D Multidimensional Arrays Questions:
Given:
let nums = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90]
];

❓ Print the following numbers using indexing:
20
60
70
90
Reply with the code:
console.log( nums[?][?] ) */
// let nums = [
//   [10, 20],
//   [30, 40],
//   [50, 60]
// ];

// console.log(`${nums[0][1]}, ${nums[1][1]}, ${nums[2][0]}`)

// /*Question 2?

// Here it is:

// ❓ Given this 2D array:
// let grid = [
//   ["a", "b", "c"],
//   ["d", "e", "f"],
//   ["g", "h", "i"]
// ];
// What is the output of:
// grid[1][2] → ?
// grid[0][0] → ?
// grid[2][1] → ? */

// let grid = [
//   ["a", "b", "c"],
//   ["d", "e", "f"],
//   ["g", "h", "i"]
// ];

// console.log(`${grid[1][2]}, ${grid[0][0]}, ${grid[2][1]}`)

// /*Question 3
// Given:
// let board = [
//   [0, 0, 0],
//   [0, 0, 0],
//   [0, 0, 0]
// ];

// ❓ Update the board so that:
// Top-left (row 0, col 0) = 1
// Center (row 1, col 1) = 5
// Bottom-right (row 2, col 2) = 9 */
// let board = [
//   [0, 0, 0],
//   [0, 0, 0],
//   [0, 0, 0]
// ];

// board[0][0] = 1;
// board[1][1] = 5;
// board[2][2] = 9;
// console.log(board)

// /*Question 4 — Sum of all elements
// Given:
// let nums = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// ❓ Use nested loops to calculate the sum of all numbers in the 2D array. */
// let nums1 = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// let sum = 0;
// nums1.forEach((obj) => {
//   for (let val of obj) {
//     sum += val;
//   }
// })
// console.log(sum)

// /*Question 5 — Flatten & Filter
// Given:
// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];

// ❓ Flatten it into a single array and then filter only numbers greater than 5.*/
// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// let flatMatrix = matrix.flat();
// let filter = flatMatrix.filter((val) => val > 5)
// // console.log(filter)

// /*Advanced 2D Array Problem (Level 3)
// Practice Question 6 — Row & Column Sums
// Given:
// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];

// ❓ Calculate:
// Sum of each row → [6, 15, 24]
// Sum of each column → [12, 15, 18] */

// let matrix1 = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// let rowSum = 0;
// let columnSum = 0;
// let rowArr = [];
// let colArr = [];

// for (let i = 0; i < matrix1.length; i++) {
//   for (j = 0; j < matrix1[i].length; j++) {
//     rowSum += matrix1[i][j];
//     if (j === matrix1[i].length - 1) {
//       rowArr.push(rowSum);
//       rowSum = 0
//     }
//   }
// }
// console.log(`Sum of each row : ${rowArr}`)


// for (let j = 0; j < matrix1[0].length; j++) {   // loop columns
//   for (let i = 0; i < matrix1.length; i++) {    // loop rows
//     //   columnSum += matrix1[i][j];yes
//     console.log(matrix1[i][j])
//   }
//   // colArr.push(sum);
// }
// console.log(`Sum of each column : ${colArr}`)

// /*Level 3 – Question 7
// Find the sum of all unique numbers in an array.
// let nums = [1, 2, 3, 2, 4, 5, 1, 6];

// 👉 Expected Output
// 21
// (unique numbers are: 1, 2, 3, 4, 5, 6)

// Rules:
// Don’t use Set
// Use array methods (filter, reduce, indexOf) */
// let nums2 = [1, 2, 3, 2, 4, 5, 1, 6];
// let filterNums = nums2.filter((num, ind) => nums2.indexOf(num) === ind)
// let numsSum = filterNums.reduce((sum, num) => sum + num, 0)
// console.log(numsSum)

// /*Level 3 – Question 8
// Find the first repeating element in an array.
// let nums = [4, 7, 1, 3, 7, 2, 1];

// 👉 Expected Output
// 7
// Rules:
// Don’t use Set
// Use array methods (find, indexOf) */
// let nums3 = [4, 7, 1, 3, 7, 2, 1];
// let firstNum = nums3.find((num, ind) => nums3.indexOf(num) != ind)
// console.log(firstNum)

// /*Level 3 – Question 9
// Remove all duplicate elements from an array without using Set.
// let nums = [1, 2, 3, 2, 4, 1, 5, 3];

// 👉 Expected Output
// [1, 2, 3, 4, 5]

// Rules:
// Use array methods only
// No Set */
// let nums4 = [1, 2, 3, 2, 4, 1, 5, 3];
// let filterNums4 = nums4.filter((val, ind) => nums4.indexOf(val) === ind)
// console.log(filterNums4)

// /*Level 3 – Question 10
// Find the largest number in an array without using Math.max().
// let nums = [10, 45, 23, 89, 67, 12];

// Rules:
// Use reduce or loops
// No Math.max() */
// let nums5 = [10, 45, 23, 89, 67, 12];
// let largestNumber = nums5.reduce((largest, curr) => largest > curr ? largest : curr)
// console.log(largestNumber)

/*Question 11
Find the smallest number in an array without using Math.min().
let nums = [10, 45, 23, 89, 67, 12]; */
// let smallestNumber = nums.reduce((smallest, curr) => smallest < curr ? smallest : curr)
// console.log(smallestNumber)

/*Level 3 – Question 12
Check if all elements in an array are unique.
let nums = [1, 2, 3, 4, 5];
👉 Expected Output
true

let nums = [1, 2, 3, 2, 5];
👉 Expected Output
false

Rules:
Don’t use Set
Use array methods */
// let numsArr = [1, 2, 3, 4, 5];
// // let numsArr = [1, 2, 3, 2, 5];
// let arrStatus = true;
// for (let i = 0; i < numsArr.length; i++) {
//   if (numsArr.indexOf(numsArr[i]) !== numsArr.lastIndexOf(numsArr[i])) {
//     arrStatus = false;
//     break;
//   }
// }

// console.log(arrStatus)

/* Level 3 – Question 13
Find the intersection of two arrays
(common elements, no duplicates).
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];

👉 Expected Output
[3, 4, 5]*/
// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [3, 4, 5, 6, 7];

// let intersection = arr1.filter((val, ind) => arr2.includes(val))
// console.log(intersection)

/*Level 3 – Question 14
Find the difference of two arrays
(elements present in arr1 but not in arr2).
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4];

👉 Expected Output
[1, 2, 5] */
// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [3, 4];

// let difference = arr1.filter((val) => arr2.includes(val) === false)
// console.log(difference)

/*Level 3 – Question 15 (last one of Level 3)
Check if two arrays are equal
(same elements in the same order).
let arr1 = [1, 2, 3];
let arr2 = [1, 2, 3];

👉 Expected Output
true

let arr1 = [1, 2, 3];
let arr2 = [3, 2, 1];

👉 Expected Output
false */
// let arr1 = [1, 2, 2];
// let arr2 = [1, 3, 2];
// // let arr2 = [3, 2, 1];
// let equalStatus = true;
// if (arr1.length !== arr2.length) {
//   equalStatus = false;
// } else {
//   //sorting helps with order
//   let sortedArr1 = [...arr1].sort();
//   let sortedArr2 = [...arr2].sort();
//   for (let i = 0; i < arr1.length; i++) {
//     if (sortedArr1[i] !== sortedArr2[i]) {
//       equalStatus = false;
//       break;
//     }
//   }
// }
// console.log(equalStatus)

/*Question 1 & 2 already done in above Question 15
Question 3: Find common elements between two arrays.

let a = [1, 2, 3, 4];
let b = [3, 4, 5, 6];
👉 Output: [3, 4]*/
// let a = [1, 2, 3, 4];
// let b = [3, 4, 5, 6];
// let comman = a.filter((num) => b.includes(num))
// console.log(comman)

/*Question 4: Find elements present in arr1 but **not in `arr2``.
let arr1 = [1, 2, 3, 4];
let arr2 = [2, 4];
👉 Output: [1, 3] */
// let arr1 = [1, 2, 3, 4];
// let arr2 = [2, 4];
// let elementsNotPresent = arr1.filter((num) => !arr2.includes(num))
// console.log(elementsNotPresent)

/*Question 5: Find duplicate values in an array
let arr = [1, 2, 3, 2, 4, 1, 5];
👉 Expected output:
[1, 2] */
// let arr = [1, 2, 3, 2, 4, 1, 5];
// let dupli = arr.filter((num, ind) => arr.indexOf(num) !== ind)
//   .filter((num, ind, arr) => arr.indexOf(num) === ind)
// console.log(dupli)

/*Question 6: Count frequency of each element
let arr = ["apple", "banana", "apple", "orange", "banana", "apple"];

👉 Expected output:
{
  apple: 3,
  banana: 2,
  orange: 1
}

Question 7
Given this array:
let arr = ["apple", "banana", "apple", "orange", "banana", "apple"];
Expected output:
apple

(Because apple appears the most times)

📝 Rules
You can reuse the frequency object
Use for...in, Object.entries, or reduce
Handle ties later (for now assume no tie)
*/
// let arr = ["apple", "banana", "apple", "orange", "banana", "apple"];
// let count = arr.reduce((acc, currVal) => {
//   acc[currVal] = (acc[currVal] || 0) + 1
//   return acc
// }, {})

// //Question 7
// let maxCount = 0;
// let maxElement = null;

// for (let key in freq) {
//   if (freq[key] > maxCount) {
//     maxCount = freq[key];
//     maxElement = key;
//   }
// }

// console.log(count)

/* */