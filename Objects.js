/*------------------------- OBJECTS --------------------- */

/*Practice Question 1
Create an object called car with:
brand
model
year

Then:
Print the model
Add color
Update year
Delete brand */
// const car = {
//     brand: "Toyota",
//     model: "Hybrid",
//     year: 2007
// }

// console.log(car.model);

// car["color"] = "White";
// car.year = 2009;
// delete car.brand;

// console.log(car)

// /*Object Practice – Question 2

// Q2.
// Given the object below, print only the values using a loop.
// let student = {
//   name: "Aman",
//   age: 22,
//   course: "JavaScript",
//   city: "Delhi"
// };

// 👉 Task:
// Use a loop to print:
// Aman
// 22
// JavaScript
// Delhi
//  */

// let student = {
//     name: "Sara",
//     marks: 85,
//     grade: "A"
// };
// let keys = Object.keys(student);
// console.log(`Keys: ${keys}`)

// let values = Object.values(student);
// console.log(`Values: ${values}`)

// Object.entries(student).forEach(([key, value]) => {
//     console.log(key, value)
// })

// // Object.keys(student).forEach((val) => {
// //     console.log(student[val])
// // });

// /*Practice Question

// Given:
// let employee = {
//   name: "Ravi",
//   company: {
//     name: "TechSoft",
//     location: {
//       city: "Bangalore",
//       floor: 5
//     }
//   }
// };

// Do the following:
// 1️⃣ Print the city
// 2️⃣ Update floor to 7
// 3️⃣ Add country: "India" inside company
// 4️⃣ Safely access employee.salary.amount (should not error) */

// let employee = {
//     name: "Ravi",
//     company: {
//         name: "TechSoft",
//         location: {
//             city: "Bangalore",
//             floor: 5
//         }
//     }
// };

// console.log(employee.company.location.city);

// employee.company.location.floor = 7;
// employee.company.country = "India";
// console.log(employee?.salary?.amount)
// console.log(employee)

// /*Practice Question
// Given:
// let products = [
//   { name: "Laptop", price: 50000, category: "Electronics" },
//   { name: "Phone", price: 20000, category: "Electronics" },
//   { name: "Shoes", price: 3000, category: "Fashion" }
// ];

// Do the following:
// 1️⃣ Print all product names
// 2️⃣ Filter products with price > 10,000
// 3️⃣ Find the product "Phone"
// 4️⃣ Calculate total price of all products */

// let products = [
//     { name: "Laptop", price: 50000, category: "Electronics" },
//     { name: "Phone", price: 20000, category: "Electronics" },
//     { name: "Shoes", price: 3000, category: "Fashion" }
// ];

// let productNames = products.map((product) => product.name)
// console.log(productNames)

// let prices = products.filter((product) => product.price > 10000)
// console.log(prices)

// let findProduct = products.find((product) => product.name === "Phone")
// console.log(findProduct)

// let totalPrice = products.reduce((sum, product) => sum + product.price, 0)
// console.log(totalPrice)

// /*Practice Question
// Given:
// let student = {
//   name: "Sara",
//   marks: {
//     math: 90,
//     science: 85
//   }
// };

// 1️⃣ Create a shallow copy
// 2️⃣ Modify marks.math in copy
// 3️⃣ Observe original object
// 4️⃣ Create a deep copy and modify safely */

// let student1 = {
//   name: "Sara",
//   marks: {
//     math: 90,
//     science: 85
//   }
// };

// let shallowCopy = {...student1};
// console.log(shallowCopy)

// shallowCopy.marks.math = 100;
// console.log(student1)

// let deepCopy = JSON.parse(JSON.stringify(student1))
// deepCopy.name = "Edward";
// deepCopy.marks.geography = 69;
// deepCopy.marks.history = 50;
// console.log(deepCopy)

/*Practice Level 1 (Warm-up)
Q1️⃣
let user = { name: "Ali", age: 25, city: "Pune" };

Print all keys
Print all values*/
// let user = { name: "Ali", age: 25, city: "Pune" };
// let keys = Object.keys(user);
// let values = Object.values(user);
// let both = Object.entries(user)
// console.log(keys, values, both)

/*
Q2️⃣
let car = {
  brand: "Honda",
  details: {
    color: "Red",
    year: 2020
  }
};

Print car color
Update year to 2023
Add fuel: "Petrol" */
// let car = {
//   brand: "Honda",
//   details: {
//     color: "Red",
//     year: 2020
//   }
// };
// console.log(car.details.color);
// car.details.year = 2023;
// car.details.fuel = "Petrol"
// console.log(car)

/*
Q3️⃣
let nums = [
  { value: 10 },
  { value: 20 },
  { value: 30 }
];

Print all values
Find total sum using reduce*/
// let nums = [
//   { value: 10 },
//   { value: 20 },
//   { value: 30 }
// ];
// nums.forEach((obj) => {
//   console.log(obj.value)
// })

// let sum = nums.reduce((sum, obj) => sum + obj.value, 0)
// console.log(`Sum = ${sum}`)

/*🟡 Practice Level 2 (Core Logic)
Q4️⃣
let students = [
  { name: "Sara", marks: { math: 80, sci: 70 } },
  { name: "Aman", marks: { math: 90, sci: 85 } }
];

Print each student’s name and math marks
Find student with math > 85 */
// let students = [
//   { name: "Sara", marks: { math: 80, sci: 70 } },
//   { name: "Aman", marks: { math: 90, sci: 85 } }
// ];
// students.forEach((obj) => {
//   console.log(`Student name : ${obj.name}, marks: ${obj.marks.math}`)
// })
// let mathMarks = students.filter((obj) => obj.marks.math > 85)
// console.log(mathMarks)

/*Q5️⃣
let products = [
  { name: "Pen", price: 10 },
  { name: "Book", price: 50 },
  { name: "Bag", price: 300 }
];

Create a shallow copy
Modify price in copy
Observe original*/
// let products = [
//   { name: "Pen", price: 10 },
//   { name: "Book", price: 50 },
//   { name: "Bag", price: 300 }
// ];

// let productShallowCopy = [...products];
// productShallowCopy.forEach((obj) => {
//   obj.price = 60;
// })
// console.log(products)

/*🧠 ONE MASTER TEMPLATE (remember this)
array.reduce((acc, obj) => {
  let key = obj.someKey;

  if (!acc[key]) {
    acc[key] = {  init  };
  } else {
    // update logic
  }

  return acc;
}, {});

If you remember this, you can solve almost anything in this level. */

/*🔴 Practice Level 3 (Interview Level)
Q6️⃣ Count occurrences
let fruits = ["apple", "banana", "apple", "orange", "banana"];

Output:
{ apple: 2, banana: 2, orange: 1 }*/
// let fruits = ["apple", "banana", "apple", "orange", "banana"];
// let fruitCount = fruits.reduce((acc, key) => {
//   acc[key] = (acc[key] || 0) + 1
//   return acc
// }, {})
// console.log(fruitCount)

/*Q7️⃣ Group by category
let items = [
  { name: "Laptop", category: "Electronics" },
  { name: "Shirt", category: "Fashion" },
  { name: "Phone", category: "Electronics" }
];

Output:
{
  Electronics: ["Laptop", "Phone"],
  Fashion: ["Shirt"]
}
 */
// let items = [
//   { name: "Laptop", category: "Electronics" },
//   { name: "Shirt", category: "Fashion" },
//   { name: "Phone", category: "Electronics" }
// ];

// let groupObjects = {};

// items.forEach((obj) => {
//   if (!groupObjects[obj.category]) {
//     groupObjects[obj.category] = []
//   }
//   groupObjects[obj.category].push(obj.name);
// })

// let groupObjects = items.reduce((acc, obj) => {
//   if (!acc[obj.category]) {
//     acc[obj.category] = []
//   }
//   acc[obj.category].push(obj.name)
//   return acc;
// }, {})

// console.log(groupObjects)

/*Level 3 – Q8
Separate even and odd numbers using reduce
📌 Question
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

👉 Create an object like this:
{
  even: [2, 4, 6, 8],
  odd: [1, 3, 5, 7, 9]
} */
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let numberObject = numbers.reduce((acc, val) => {
//   if (val % 2 === 0) {
//     acc["even"].push(val)
//   } else {
//     acc["odd"].push(val)
//   }
//   return acc
// }, { even: [], odd: [] })

// console.log(numberObject)

/*🧩 Level 3 – Q9 (Question only)
You are given an array of objects with name and marks.

👉 Create an object where:
keys are grade ranges ("A", "B", "C")
values are arrays of student names

Rules:
Marks ≥ 75 → Grade A
Marks ≥ 50 and < 75 → Grade B
Marks < 50 → Grade C */

// let students = [
//   { name: "Aman", marks: 82 },
//   { name: "Sara", marks: 67 },
//   { name: "Ravi", marks: 45 }
// ];

// let studentObject = students.reduce((acc, obj) => {
//   if (obj.marks >= 75) {
//     acc["A"].push(obj.name);
//   } else if (obj.marks >= 50 && obj.marks < 75) {
//     acc["B"].push(obj.name)
//   } else {
//     acc["C"].push(obj.name)
//   }
//   return acc
// }, { "A": [], "B": [], "C": [] })
// console.log(studentObject)

/*Level 3 – Q10 (Question only)

You are given an array of numbers.

👉 Create an object using reduce where:
keys are the numbers
values are true if the number appears more than once, otherwise false
📌 Example (expected shape, not solution)
{
  2: true,
  5: false,
  7: true
} */
// let nums = [2, 5, 7, 2, 9, 5, 7, 7];

// let numsObject = nums.reduce((acc, val) => {
//   if ((nums.indexOf(val) === nums.lastIndexOf(val))) {
//     acc[val] = false
//   } else {
//     acc[val] = true
//   }
//   // console.log(nums.indexOf(val), nums.lastIndexOf(val))
//   return acc
// }, {})
// console.log(numsObject)

/*🧩 Level 3 – Q11 (Question only)

You are given an array of objects with name and price.

👉 Create an object using reduce where:
keys are price ranges
values are arrays of product names

📌 Price rules
Price < 500 → "cheap"
Price 500–1000 → "medium"
Price > 1000 → "expensive"*/

// let products = [
//   { name: "Laptop", price: 1200 },
//   { name: "Shirt", price: 1900 },
//   { name: "Phone", price: 600 },
//   { name: "Pen", price: 50 },
//   { name: "Watch", price: 1500 }
// ];

// let productObject = products.reduce((acc, {price, name}) => {
//   if (price > 1000) {
//     acc.expensive.push(name)
//   } else if (price >= 500) {
//     acc.medium.push(name)
//   } else {
//     acc.cheap.push(name)
//   }
//   return acc
// }, { "cheap": [], "medium": [], "expensive": [] })

// console.log(productObject)

/*Q12. Group users by role
Given an array of user objects, create an object where users are grouped based on their role.
Input
let users = [
  { name: "Aman", role: "admin" },
  { name: "Sara", role: "user" },
  { name: "Ravi", role: "admin" },
  { name: "Neha", role: "user" },
  { name: "Kabir", role: "guest" }
];

Expected Output
{
  admin: ["Aman", "Ravi"],
  user: ["Sara", "Neha"],
  guest: ["Kabir"]
}

Rules
✔ Use reduce()
✔ Store only names
✔ Result must be an object */
// let users = [
//   { name: "Aman", role: "admin" },
//   { name: "Sara", role: "user" },
//   { name: "Ravi", role: "admin" },
//   { name: "Neha", role: "user" },
//   { name: "Kabir", role: "guest" }
// ];

// let userObject = users.reduce((acc, {role, name}) => {
//   if (role === "admin") {
//     acc.admin.push(name)
//   } else if (role === "user") {
//     acc.user.push(name)
//   } else {
//     acc.guest.push(name)
//   }
//   return acc
// }, { "admin": [], "user": [], "guest": [] })

// console.log(userObject)

/*Q13. Count occurrences by category

Given an array of objects, create an object that counts how many items belong to each category.
Input
let items = [
  { name: "Pen", category: "Stationery" },
  { name: "Pencil", category: "Stationery" },
  { name: "Apple", category: "Fruit" },
  { name: "Mango", category: "Fruit" },
  { name: "Chair", category: "Furniture" }
];

Expected Output
{
  Stationery: 2,
  Fruit: 2,
  Furniture: 1
}*/

// let items = [
//   { name: "Pen", category: "Stationery" },
//   { name: "Pencil", category: "Stationery" },
//   { name: "Apple", category: "Fruit" },
//   { name: "Mango", category: "Fruit" },
//   { name: "Chair", category: "Furniture" }
// ];

// let itemsObject = items.reduce((acc, {category}) => {
//   acc[category] = (acc[category] || 0) + 1;
//   return acc;
// }, {})
// console.log(itemsObject)

/*Q14. Find highest priced product in each category

Given an array of product objects, create an object where each key is a category and the value is the name of the product with the highest price in that category.

Input
let products = [
  { name: "Laptop", category: "Electronics", price: 60000 },
  { name: "Mobile", category: "Electronics", price: 30000 },
  { name: "Shirt", category: "Clothing", price: 2000 },
  { name: "Jeans", category: "Clothing", price: 2500 },
  { name: "Chair", category: "Furniture", price: 4000 },
  { name: "Table", category: "Furniture", price: 3500 }
];
Expected Output
{
  Electronics: "Laptop",
  Clothing: "Jeans",
  Furniture: "Chair"
} */

// let products = [
//   { name: "Laptop", category: "Electronics", price: 60000 },
//   { name: "Mobile", category: "Electronics", price: 30000 },
//   { name: "Shirt", category: "Clothing", price: 2000 },
//   { name: "Jeans", category: "Clothing", price: 2500 },
//   { name: "Chair", category: "Furniture", price: 4000 },
//   { name: "Table", category: "Furniture", price: 3500 }
// ];

// let productObject = products.reduce((acc, {category, price}) => {
//   if (!acc[category] || price > acc[category].price) {
//     acc[category] = obj;
//   }
//   return acc;
// }, {});

// Object.keys(productObject).forEach(
//   key => productObject[key] = productObject[key].name
// );

// console.log(productObject)

/*Q15. Group students by grade with average marks

Given an array of student objects, create an object where each key is a grade and the value is the average marks of students in that grade.

Input
let students = [
  { name: "Aman", grade: "A", marks: 90 },
  { name: "Sara", grade: "B", marks: 75 },
  { name: "Ravi", grade: "A", marks: 85 },
  { name: "Neha", grade: "B", marks: 70 },
  { name: "Kabir", grade: "C", marks: 60 }
];

Expected Output
{
  A: 87.5,
  B: 72.5,
  C: 60
}*/

// let students = [
//   { name: "Aman", grade: "A", marks: 90 },
//   { name: "Sara", grade: "B", marks: 75 },
//   { name: "Ravi", grade: "A", marks: 85 },
//   { name: "Neha", grade: "B", marks: 70 },
//   { name: "Kabir", grade: "C", marks: 60 }
// ];

// let studentObject = students.reduce((acc, {grade, marks}) => {
//   if (!acc[grade]) {
//     acc[grade] = { total: marks, count: 1 }
//   } else {
//     acc[grade].total = acc[grade].total + marks;
//     acc[grade].count++
//   }
//   return acc
// }, {})

// Object.keys(studentObject).forEach((key) => {
//   studentObject[key] = studentObject[key].total / studentObject[key].count;
// })

// console.log(studentObject)

/* Q16. Highest marks in each grade
Problem
Given the same students array, create an object where each key is a grade and the value is the highest marks in that grade.
Input
let students = [
  { name: "Aman", grade: "A", marks: 90 },
  { name: "Sara", grade: "B", marks: 75 },
  { name: "Ravi", grade: "A", marks: 85 },
  { name: "Neha", grade: "B", marks: 70 },
  { name: "Kabir", grade: "C", marks: 60 }
];
Expected Output
{
  A: 90,
  B: 75,
  C: 60
}*/

// let newStudentObject2 = students.reduce((acc, {grade, marks}) => {
//   if (!acc[grade] || marks > acc[grade]) {
//     acc[grade] = marks
//   }
//   return acc
// }, {})

// console.log(newStudentObject2)

/*🔥 Q16 – Harder Variation (Objects + Reduce)
Problem
From the same students array, create an object where each grade contains:
🏆 topper → name of the student with highest marks
📊 average → average marks of that grade
👥 count → number of students in that grade

Input
let students = [
  { name: "Aman", grade: "A", marks: 90 },
  { name: "Sara", grade: "B", marks: 75 },
  { name: "Ravi", grade: "A", marks: 85 },
  { name: "Neha", grade: "B", marks: 70 },
  { name: "Kabir", grade: "C", marks: 60 }
];

Expected Output
{
  A: { topper: "Aman", average: 87.5, count: 2 },
  B: { topper: "Sara", average: 72.5, count: 2 },
  C: { topper: "Kabir", average: 60, count: 1 }
}

Rules
✔ Use reduce()
✔ Do grouping inside reduce
✔ Average can be calculated after reduce (or inside if you want)

Hints (read only if needed)
Store: total, count, topper, maxMarks
After reduce, convert total → average */

// let studentObject2 = students.reduce((acc, { grade, name, marks }) => {
//   if (!acc[grade]) {
//     acc[grade] = { topper: name, total: marks, count: 1, maxMarks: marks }
//   } else {
//     if (marks > acc[grade].maxMarks) {
//       acc[grade].topper = name;
//       acc[grade].maxMarks = marks
//     }
//     acc[grade].total += marks;
//     acc[grade].count++;
//   }

//   return acc
// }, {})

// Object.keys(studentObject2).forEach((key) => {
//   studentObject2[key] = { topper: studentObject2[key].topper, average: studentObject2[key].total / studentObject2[key].count, count: studentObject2[key].count }
// })

// console.log(studentObject2)

/*🧠 Question 17 (Objects + Arrays + reduce)
Group by category and calculate total quantity & highest priced item
Input
let products = [
  { name: "Pen", category: "Stationery", price: 10, qty: 5 },
  { name: "Notebook", category: "Stationery", price: 50, qty: 2 },
  { name: "Shampoo", category: "Personal Care", price: 120, qty: 1 },
  { name: "Soap", category: "Personal Care", price: 40, qty: 4 }
];

🎯 Output Requirement
Create an object where each key is a category, and value is:
{
  totalQty: number,
  expensiveItem: string
}

Expected Output
{
  Stationery: { totalQty: 7, expensiveItem: "Notebook" },
  PersonalCare: { totalQty: 5, expensiveItem: "Shampoo" }
}

✅ Rules (important)
Use only:
reduce
objects
if / else
❌ No Map
❌ No sorting */

// let products = [
//   { name: "Pen", category: "Stationery", price: 10, qty: 5 },
//   { name: "Notebook", category: "Stationery", price: 50, qty: 2 },
//   { name: "Shampoo", category: "Personal Care", price: 120, qty: 1 },
//   { name: "Soap", category: "Personal Care", price: 40, qty: 4 }
// ];

// let productsObject = products.reduce((acc, {category, qty, name, price}) => {
//   if (!acc[category]) {
//     acc[category] = {
//       totalQty: qty,
//       expensiveItem: name,
//       price: price
//     }
//   } else {
//     acc[category].totalQty += qty

//     if (price > acc[category].price) {
//       acc[category].expensiveItem = name;
//       acc[category].price = price
//     }
//   }
//   return acc
// }, {})

// Object.keys(productsObject).forEach((key) => {
//   productsObject[key] = {
//     totalQty: productsObject[key].totalQty,
//     expensiveItem: productsObject[key].expensiveItem
//   }
// })

// console.log(productsObject)

// /*.

// 🧠 Question 18 (Objects + Arrays – Next Level)
// Count occurrences of skills per department
// Input
// let employees = [
//   { name: "Aman", dept: "IT", skills: ["JS", "React"] },
//   { name: "Sara", dept: "HR", skills: ["Communication", "Recruitment"] },
//   { name: "Ravi", dept: "IT", skills: ["JS", "Node"] },
//   { name: "Neha", dept: "HR", skills: ["Communication"] }
// ];

// 🎯 Output Requirement
// Create an object where each key is a department, and the value is an object of skill counts.
// Expected Output
// {
//   IT: { JS: 2, React: 1, Node: 1 },
//   HR: { Communication: 2, Recruitment: 1 }
// }

// ✅ Rules (same as before)
// Use objects + arrays
// Allowed: reduce, forEach
// ❌ No Map
// ❌ No sorting */
// let employees = [
//   { name: "Aman", dept: "IT", skills: ["JS", "React"] },
//   { name: "Sara", dept: "HR", skills: ["Communication", "Recruitment"] },
//   { name: "Ravi", dept: "IT", skills: ["JS", "Node"] },
//   { name: "Neha", dept: "HR", skills: ["Communication"] }
// ];

// let employeeObject = employees.reduce((acc, { dept, skills }) => {
//   if (!acc[dept]) {
//     acc[dept] = {}
//   }

//   skills.forEach((skill) => {
//     if (!acc[dept][skill]) {
//       acc[dept][skill] = 1;
//     } else {
//       acc[dept][skill]++
//     }
//   })
//   return acc
// }, {})


// console.log(employeeObject)

// /*🧩 Practice 1 (Easy – same logic, fewer levels)
// Count fruits by type
// let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

// 🎯 Output
// { apple: 3, banana: 2, orange: 1 } */

// let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

// let fruitsObject = fruits.reduce((acc, val) => {
//   if (!acc[val]) {
//     acc[val] = 1;
//   } else {
//     acc[val]++
//   }
//   return acc
// }, {})
// console.log(fruitsObject)

// /* 🧩 Practice 2 (Medium – grouping + counting)
// Count students per grade
// let students = [
//   { name: "Aman", grade: "A" },
//   { name: "Sara", grade: "B" },
//   { name: "Ravi", grade: "A" },
//   { name: "Neha", grade: "B" },
//   { name: "Kiran", grade: "A" }
// ];
// 🎯 Output
// { A: 3, B: 2 }*/
// let students = [
//   { name: "Aman", grade: "A" },
//   { name: "Sara", grade: "B" },
//   { name: "Ravi", grade: "A" },
//   { name: "Neha", grade: "B" },
//   { name: "Kiran", grade: "A" }
// ];

// let studentObject = students.reduce((acc, {grade}) => {
//   if (!acc[grade]) {
//     acc[grade] = 1
//   } else {
//     acc[grade]++
//   }
//   return acc
// }, {})
// console.log(studentObject)

// /*🧩 Practice 3 (Similar to Q18 – Nested)
// Count subjects per class
// let classes = [
//   { className: "10A", subjects: ["Math", "Science"] },
//   { className: "10B", subjects: ["Math", "English"] },
//   { className: "10A", subjects: ["Science"] }
// ];

// 🎯 Output
// {
//   "10A": { Math: 1, Science: 2 },
//   "10B": { Math: 1, English: 1 }
// }

// 💡 Hint:
// Group by className
// Loop subjects inside reduce */
// let classes = [
//   { className: "10A", subjects: ["Math", "Science"] },
//   { className: "10B", subjects: ["Math", "English"] },
//   { className: "10A", subjects: ["Science"] }
// ];

// let classObject = classes.reduce((acc, {className, subjects}) => {
//   if (!acc[className]) {
//     acc[className] = {}
//   }

//   subjects.forEach((val) => {
//     if (!acc[className][val]) {
//       acc[className][val] = 1;
//     } else {
//       acc[className][val]++;
//     }
//   })

//   return acc
// }, {})
// console.log(classObject)

// /*🧠 Question 19 (Objects + Arrays – Logic Focused)
// Find total salary per department and highest paid employee
// Input
// let employees = [
//   { name: "Aman", dept: "IT", salary: 50000 },
//   { name: "Sara", dept: "HR", salary: 40000 },
//   { name: "Ravi", dept: "IT", salary: 60000 },
//   { name: "Neha", dept: "HR", salary: 45000 },
//   { name: "Kiran", dept: "IT", salary: 55000 }
// ];

// 🎯 Output Requirement
// Create an object where each key is a department and value is:
// {
//   totalSalary: number,
//   highestPaid: string
// }

// Expected Output
// {
//   IT: { totalSalary: 165000, highestPaid: "Ravi" },
//   HR: { totalSalary: 85000, highestPaid: "Neha" }
// }

// ✅ Rules
// Use objects + reduce
// ❌ No Map
// ❌ No sorting */

// let employees1 = [
//   { name: "Aman", dept: "IT", salary: 50000 },
//   { name: "Sara", dept: "HR", salary: 40000 },
//   { name: "Ravi", dept: "IT", salary: 60000 },
//   { name: "Neha", dept: "HR", salary: 45000 },
//   { name: "Kiran", dept: "IT", salary: 55000 }
// ];

// let groupEmployee = employees1.reduce((acc, { dept, salary, name }) => {
//   if (!acc[dept]) {
//     acc[dept] = { totalSalary: salary, highestPaid: name, maxSalary: salary }
//   } else {
//     if (salary > acc[dept]["maxSalary"]) {
//       acc[dept].highestPaid = name
//       acc[dept].maxSalary = salary
//     }
//     acc[dept].totalSalary += salary
//   }
//   return acc
// }, {})

// Object.keys(groupEmployee).forEach((key) => {
//   groupEmployee[key] = { totalSalary: groupEmployee[key].totalSalary, highestPaid: groupEmployee[key].highestPaid }
// })

// console.log(groupEmployee)

// /*🧠 Question 20 (Final – Objects + Arrays)
// Convert grouped object into an array format
// You are given an array of orders.
// Input
// let orders = [
//   { orderId: 1, customer: "Aman", amount: 200, city: "Mumbai" },
//   { orderId: 2, customer: "Sara", amount: 500, city: "Delhi" },
//   { orderId: 3, customer: "Aman", amount: 300, city: "Mumbai" },
//   { orderId: 4, customer: "Neha", amount: 150, city: "Delhi" },
//   { orderId: 5, customer: "Aman", amount: 100, city: "Mumbai" }
// ];

// 🎯 Step 1: Group by customer
// Create an object where each customer has:
// {
//   totalAmount: number,
//   orderCount: number
// }

// Intermediate result (object):
// {
//   Aman: { totalAmount: 600, orderCount: 3 },
//   Sara: { totalAmount: 500, orderCount: 1 },
//   Neha: { totalAmount: 150, orderCount: 1 }
// }

// 🎯 Step 2: Convert this object into an array

// Final output:
// [
//   { customer: "Aman", totalAmount: 600, orderCount: 3 },
//   { customer: "Sara", totalAmount: 500, orderCount: 1 },
//   { customer: "Neha", totalAmount: 150, orderCount: 1 }
// ]

// ✅ Rules
// Use objects + arrays
// Allowed: reduce, Object.keys, Object.entries
// ❌ No Map
// ❌ No sorting

// ✍️ Your turn
// Do it in two steps (like previous questions):
// 1️⃣ reduce → object
// 2️⃣ convert object → array */
// let orders = [
//   { orderId: 1, customer: "Aman", amount: 200, city: "Mumbai" },
//   { orderId: 2, customer: "Sara", amount: 500, city: "Delhi" },
//   { orderId: 3, customer: "Aman", amount: 300, city: "Mumbai" },
//   { orderId: 4, customer: "Neha", amount: 150, city: "Delhi" },
//   { orderId: 5, customer: "Aman", amount: 100, city: "Mumbai" }
// ];

// let groupOrders = orders.reduce((acc, { customer, amount }) => {
//   if (!acc[customer]) {
//     acc[customer] = { customer: customer, totalAmount: amount, orderCount: 1 }
//   } else {
//     acc[customer].totalAmount += amount;
//     acc[customer]["orderCount"]++;

//   }
//   return acc
// }, {})

// let orderArr = Object.keys(groupOrders).map((key) => groupOrders[key]
// )

// console.log(orderArr)

/******************* OBJECT DESTRUCTURING *******************/

/* PRACTICE
✍️ Mini Practice (try this)
let product = {
  name: "Pen",
  price: 10,
  category: "Stationery"
};

👉 Extract:
name
price as cost
Write the destructuring line only. */

// let product = {
//   name: "Pen",
//   price: 10,
//   category: "Stationery"
// };
// let { name, price: cost } = product;
// console.log(name, cost)

// let student = {
//   name: "Aman",
//   marks: {
//     math: 90,
//     science: 85
//   }
// };
// let { marks : {math, science} } = student;

// console.log(math, science);    // 90
// console.log(science); // 85

/*
let order = {
  id: 101,
  customer: {
    name: "Sara",
    city: "Delhi"
  },
  amount: 500
};
👉 Extract:
name
city
(using nested destructuring)
*/
// let order = {
//   id: 101,
//   customer: {
//     name: "Sara",
//     city: "Delhi"
//   },
//   amount: 500
// };
// let { customer: { name, city } } = order;
// console.log(name, city)

// function showEmployee({name, dept}){
//   console.log(name, dept)
// }

// let obj1 = { x: 1 };
// let obj2 = { a: 2, b: 4, c: 8 , x: 1 };

// let { x, ...rest } = obj2
// console.log(rest)

/***************************** SPREAD AND REST OPERATOR **************************************/
// let product = {
//   name: "Pen",
//   price: 10,
//   category: "Stationery"
// };

// let productCopy = { ...product, inStock: true }
// let { name, ...details } = product;
// console.log(productCopy, details)

/*🧩 Practice Set — Destructuring & Spread
🟢 Question 1 (Easy – Basics)
let user = {
  id: 1,
  username: "taskiya",
  role: "admin"
};
👉 Using destructuring, extract:
username
role */
// let user = {
//   id: 1,
//   username: "taskiya",
//   role: "admin"
// };
// let { username, role } = user;

/*🟡 Question 2 (Rename + Default)
let settings = {
  theme: "dark"
};
👉 Using destructuring:
extract theme
extract language with default value "en" */
// let settings = {
//   theme: "dark"
// };
// let { theme, language = "en" } = settings

/*🟡 Question 3 (Nested Destructuring)
let order = {
  orderId: 101,
  customer: {
    name: "Sara",
    address: {
      city: "Delhi",
      pincode: 110001
    }
  },
  amount: 500
};
👉 Extract:
name
city*/
// let order = {
//   orderId: 101,
//   customer: {
//     name: "Sara",
//     address: {
//       city: "Delhi",
//       pincode: 110001
//     }
//   },
//   amount: 500
// };
// let { customer: { name, address: { city } } } = order;
// console.log(name, city)

/*🟠 Question 4 (Spread – Copy & Update)
let product = {
  name: "Pen",
  price: 10
};
👉 Create a new object with:
same properties
updated price: 15
add category: "Stationery"*/
// let product = {
//   name: "Pen",
//   price: 10
// };
// let newObject = { ...product, price: 15, category: "Stationery" }
// console.log(newObject, product)

/*🔴 Question 5 (Rest + Spread Together)
let employee = {
  name: "Aman",
  dept: "IT",
  salary: 50000,
  city: "Mumbai"
};
👉 Tasks:
1️⃣ Extract name
2️⃣ Store remaining properties in details
3️⃣ Create a new object publicProfile with:
name
everything from details except salary
💡 Hint for 3️⃣: destructure salary out of details */
// let employee = {
//   name: "Aman",
//   dept: "IT",
//   salary: 50000,
//   city: "Mumbai"
// };

// let { name, ...details } = employee;
// let { salary, ...newdetails } = details
// let publicProfile = { name, ...newdetails }
// console.log(publicProfile)

/* 🧩 Practice Question (Destructuring + Spread)
let users = [
  { name: "Aman", role: "admin", age: 25 },
  { name: "Sara", role: "user", age: 22 },
  { name: "Ravi", role: "admin", age: 30 }
];

👉 Task
Create a new array where:
1️⃣ Each object has only name and role
2️⃣ Add a new property isAdmin

true if role is "admin"

false otherwise
3️⃣ Do NOT modify the original array

💡 Hint:
Use map
Use destructuring in the callback
Use spread while creating the new object*/
// let users = [
//   { name: "Aman", role: "admin", age: 25 },
//   { name: "Sara", role: "user", age: 22 },
//   { name: "Ravi", role: "admin", age: 30 }
// ];

// let newUsers = users.map(({ name, role }) => ({
//   name, role,
//   isAdmin: role === "admin"
// }))
// console.log(newUsers)

/* 🔁 Revision Challenge (Objects + Arrays)
let employees = [
  { name: "Aman", dept: "IT", salary: 50000, skills: ["JS", "React"] },
  { name: "Sara", dept: "HR", salary: 40000, skills: ["Communication"] },
  { name: "Ravi", dept: "IT", salary: 60000, skills: ["JS", "Node"] },
  { name: "Neha", dept: "HR", salary: 45000, skills: ["Recruitment", "Communication"] }
];

🎯 Task
Create an object grouped by department like this:
{
  IT: {
    totalSalary: 110000,
    employeeCount: 2,
    skills: ["JS", "React", "Node"]
  },
  HR: {
    totalSalary: 85000,
    employeeCount: 2,
    skills: ["Communication", "Recruitment"]
  }
}

✅ Rules
Use reduce
Use destructuring in the callback
Use spread when updating objects/arrays
❌ Do NOT use Set
❌ Do NOT mutate existing arrays directly

💡 Hints (don’t skip)
Destructure { dept, salary, skills }
Initialize dept object when missing
Merge skills using spread
Remove duplicates using filter + indexOf*/

// let employees = [
//   { name: "Aman", dept: "IT", salary: 50000, skills: ["JS", "React"] },
//   { name: "Sara", dept: "HR", salary: 40000, skills: ["Communication"] },
//   { name: "Ravi", dept: "IT", salary: 60000, skills: ["JS", "Node"] },
//   { name: "Neha", dept: "HR", salary: 45000, skills: ["Recruitment", "Communication"] }
// ];

// let groupEmployees = employees.reduce((acc, { dept, salary, skills }) => {
//   if (!acc[dept]) {
//     acc[dept] = {
//       totalSalary: salary,
//       employeeCount: 1,
//       skills: [...skills]
//     };
//   } else {
//     acc[dept].totalSalary += salary
//     acc[dept].employeeCount++;
//     acc[dept].skills = [...skills, ...acc[dept].skills]
//   }

//   let skillArr = acc[dept].skills.filter((val, ind) => acc[dept].skills.indexOf(val) === ind)

//   acc[dept].skills = [...skillArr]

//   return acc
// }, {})

// console.log(groupEmployees)

/*🧩 Mixed Practice: Arrays + Objects
🟢 Q1. Frequency Count (Easy)
let nums = [1, 2, 2, 3, 3, 3, 4];

👉 Create an object showing count of each number.
Output
{ 1: 1, 2: 2, 3: 3, 4: 1 }*/
// let nums = [1, 2, 2, 3, 3, 3, 4];

// let numsObject = nums.reduce((acc, val) => {
//   acc[val] = (acc[val] || 0) + 1
//   return acc
// }, {})
// console.log(numsObject)

/*🟢 Q2. Group by Property (Easy)
let students = [
  { name: "Aman", grade: "A" },
  { name: "Sara", grade: "B" },
  { name: "Ravi", grade: "A" }
];
👉 Group students by grade.*/
// let students = [
//   { name: "Aman", grade: "A" },
//   { name: "Sara", grade: "B" },
//   { name: "Ravi", grade: "A" }
// ];
// let groupStudents = students.reduce((acc, { name, grade }) => {
//   if (!acc[grade]) {
//     acc[grade] = []
//   }
//   acc[grade].push(name)
//   return acc
// }, {})
// console.log(groupStudents)

/*🟡 Q3. Sum Values by Key (Medium)
let orders = [
  { customer: "A", amount: 200 },
  { customer: "B", amount: 300 },
  { customer: "A", amount: 150 }
];
👉 Create:
{ A: 350, B: 300 }*/
// let orders = [
//   { customer: "A", amount: 200 },
//   { customer: "B", amount: 300 },
//   { customer: "A", amount: 150 }
// ];

// let groupOrders = orders.reduce((acc, { customer, amount }) => {
//   acc[customer] = (acc[customer] || 0) + amount
//   return acc
// }, {})

// console.log(groupOrders)

/*🟡 Q4. Transform Array Objects (Medium)
let products = [
  { name: "Pen", price: 10, category: "Stationery" },
  { name: "Soap", price: 40, category: "Personal Care" }
];
👉 Create a new array:
keep name & category
add priceWithTax = price + 10%*/
// let products = [
//   { name: "Pen", price: 10, category: "Stationery" },
//   { name: "Soap", price: 40, category: "Personal Care" }
// ];
// let productsArr = products.map(({ name, category, price }) => {
//   let tax = price >= 20 ? 18 : 10;
//   let priceWithTax = price + (price * tax / 100)

//   return (
//     { name: name, category: category, priceWithTax: priceWithTax, finalPrice: Number(priceWithTax.toFixed(2)) })
// }
// )
// console.log(productsArr)

/*🟠 Q5. Nested Grouping (Medium–Hard)
let employees = [
  { name: "Aman", dept: "IT", skills: ["JS", "React"] },
  { name: "Sara", dept: "HR", skills: ["Communication"] },
  { name: "Ravi", dept: "IT", skills: ["Node", "JS"] }
];
👉 Output:
{
  IT: ["JS", "React", "Node"],
  HR: ["Communication"]
}
❌ No Set */
// let employees = [
//   { name: "Aman", dept: "IT", skills: ["JS", "React"] },
//   { name: "Sara", dept: "HR", skills: ["Communication"] },
//   { name: "Ravi", dept: "IT", skills: ["Node", "JS"] }
// ];
// let groupEmployees = employees.reduce((acc, { dept, skills }) => {
//   if (!acc[dept]) {
//     acc[dept] = { skills: [...skills], count: 0 }
//   } else {
//     acc[dept].skills = [...skills, ...acc[dept].skills]
//   }

//   let uniqueSkills = acc[dept].skills.filter((val, ind) => acc[dept].skills.indexOf(val) === ind)
//   acc[dept].skills = [...uniqueSkills]
//   acc[dept].count = acc[dept].skills.length;

//   return acc
// }, {})
// console.log(groupEmployees)

/*🔴 Q6. Reduce + Destructure + Spread (Hard)
let sales = [
  { region: "North", product: "Pen", amount: 100 },
  { region: "South", product: "Pen", amount: 200 },
  { region: "North", product: "Book", amount: 150 }
];
👉 Output:
{
  North: {
    totalAmount: 250,
    products: ["Pen", "Book"]
  },
  South: {
    totalAmount: 200,
    products: ["Pen"]
  }
}
❌ No Set
✔ Use destructuring & spread*/
// let sales = [
//   { region: "North", product: "Pen", amount: 100 },
//   { region: "South", product: "Pen", amount: 200 },
//   { region: "North", product: "Book", amount: 150 }
// ];

// let groupSales = sales.reduce((acc, { region, amount, product }, _, arr) => {
//   if (!acc[region]) {
//     acc[region] = { total: amount, avg: 0, products: 1 }
//   } else {
//     acc[region].total += amount;
//     acc[region].products++
//   }
//   return acc
// }, {})

// Object.keys(groupSales).forEach(key => groupSales[key].avg = groupSales[key].total / groupSales[key].products)
// console.log(groupSales)

/*🔥 Bonus (Optional Challenge)
let users = [
  { name: "Aman", active: true },
  { name: "Sara", active: false },
  { name: "Ravi", active: true }
];
👉 Create:
{
  activeUsers: ["Aman", "Ravi"],
  inactiveCount: 1
}
 */
// let users = [
//   { name: "Aman", active: true },
//   { name: "Sara", active: false },
//   { name: "Ravi", active: true }
// ];

// let groupUsers = users.reduce((acc, { name, active }) => {
//   if (active === false) {
//     acc.inactiveCount++
//   } else {
//     acc.activeUsers.push(name);
//   }
//   return acc
// }, { activeUsers: [], inactiveCount: 0 })
// console.log(groupUsers)

/************************************* OBJECT CHAINING  *********************************************/

/*🧪 Your turn (practice)
Try this:
let salaries = {
  Aman: 20000,
  Sara: 30000,
  Ravi: 25000,
  Neha: 18000
};

👉 Task:
Keep only salaries ≥ 25000
Add 20% bonus
Return a new object */
// let salaries = {
//   Aman: 20000,
//   Sara: 30000,
//   Ravi: 25000,
//   Neha: 18000
// };

// let salaryObject = Object.entries(salaries).filter(([_, salary]) => salary >= 25000)
//   .map(([name, salary]) => [name, salary + (salary * 20 / 100)])
//   .reduce((acc, [name, salary]) => {
//     acc[name] = Number(salary).toFixed(2)
//     return acc
//   }, {})
// console.log(salaryObject)

/*🎯 Task
From this object, keep only users with age ≥ 25.
let users = {
  u1: { name: "Aman", age: 24 },
  u2: { name: "Sara", age: 28 },
  u3: { name: "Ravi", age: 30 }
};
Increase age by 1 for everyone. */
// let users = {
//   u1: { name: "Aman", age: 24 },
//   u2: { name: "Sara", age: 28 },
//   u3: { name: "Ravi", age: 30 }
// };

// let userAge = Object.entries(users)
//   .filter(([_, user]) => user.age >= 25)
//   .map(([id, user]) => [
//     id, { ...user, age: user.age + 1 }
//   ])
//   .reduce((acc, [id, user]) => {
//     acc[id] = user;
//     return acc
//   }, {})

// console.log(userAge)

/*🎯 Task
Keep users who have JS skill.
let devs = {
  d1: { name: "Aman", skills: ["JS", "React"] },
  d2: { name: "Sara", skills: ["HR"] },
  d3: { name: "Ravi", skills: ["Node", "JS"] }
}; */
// let devs = {
//   d1: { name: "Aman", skills: ["JS", "React"] },
//   d2: { name: "Sara", skills: ["HR"] },
//   d3: { name: "Ravi", skills: ["Node", "JS"] }
// };

// let devsWithJS = Object.entries(devs)
//   .filter(([_, dev]) => dev.skills.includes("JS"))
//   .reduce((acc, [id, dev]) => {
//     acc[id] = dev
//     return acc
//   }, {})

// console.log(devsWithJS)

/*🎯 Task
Create an object with total marks per student.
let students = {
  Aman: { marks: [80, 90, 70] },
  Sara: { marks: [60, 75, 85] }
}; */

// let students = {
//   Aman: { marks: [80, 90, 70] },
//   Sara: { marks: [60, 75, 85] }
// };

// let totals = Object.entries(students)
//   .reduce((acc, [name, data]) => {
//     acc[name] = data.marks.reduce((sum, val) => sum + val, 0)
//     return acc
//   }, {})

// let totals = Object.entries(students)
//   .map(([name, data]) => [
//     name,
//     data.marks.reduce((sum, m) => sum + m, 0)
//   ])
//   .reduce((acc, [name, total]) => {
//     acc[name] = total
//     return acc
//   }, {})

// console.log(totals)

/*🎯 Task
From departments, calculate average salary per dept.
let company = {
  IT: {
    employees: [
      { name: "Aman", salary: 30000 },
      { name: "Ravi", salary: 40000 }
    ]
  },
  HR: {
    employees: [
      { name: "Sara", salary: 25000 }
    ]
  }
}; */
// let company = {
//   IT: {
//     employees: [
//       { name: "Aman", salary: 30000 },
//       { name: "Ravi", salary: 40000 }
//     ]
//   },
//   HR: {
//     employees: [
//       { name: "Sara", salary: 25000 }
//     ]
//   }
// };

// let companyObject = Object.entries(company)
//   .map(([dept, data]) => {
//     let total = data.employees
//       .reduce((sum, obj) => sum + obj.salary, 0)
//     return [dept, total / data.employees.length]
//   })
//   .reduce((acc, [dept, avg]) => {
//     acc[dept] = avg
//     return acc
//   }, {})

// console.log(companyObject)

/*🧪 Your turn (practice – medium)
Try this:
let orders = {
  o1: { items: [ { price: 100 }, { price: 200 } ] },
  o2: { items: [ { price: 50 }, { price: 150 } ] }
};

👉 Task:
Create an object with total price per order using chaining. */
// let orders = {
//   o1: { items: [{ price: 100 }, { price: 200 }] },
//   o2: { items: [{ price: 50 }, { price: 150 }] }
// };

// let orderGroup = Object.entries(orders)
//   .map(([id, data]) => {
//     let total = data.items.reduce((total, obj) => total + obj.price, 0)
//     return [id, total]
//   })
//   .reduce((acc, [id, total]) => {
//     acc[id] = total
//     return acc
//   }, {})

// console.log(orderGroup)

/*🎯 Task
From orders, calculate total price of items with price ≥ 100 per order.
let orders = {
  o1: { items: [{ price: 100 }, { price: 200 }, { price: 50 }] },
  o2: { items: [{ price: 80 }, { price: 150 }] }
}; */

// let orders = {
//   o1: { items: [{ price: 100 }, { price: 200 }, { price: 50 }] },
//   o2: { items: [{ price: 80 }, { price: 150 }] }
// };

// let totalPrices = Object.entries(orders)
//   .map(([id, data]) => {
//     let total = data.items.filter((obj) => obj.price >= 100)
//       .reduce((sum, obj) => sum + obj.price, 0)

//     return [id, total]
//   })
//   .filter(([_, total]) => total >= 200)
//   .reduce((acc, [id, total]) => {
//     acc[id] = total
//     return acc
//   }, {})

// let expensiveItems = Object.entries(orders)
//   .map(([id, data]) => [
//     id,
//     data.items.filter((obj) => obj.price >= 100).length
//   ])
//   .reduce((acc, [id, data]) => {
//     acc[id] = data
//     return acc
//   }, {})

// console.log(totalPrices)
// console.log(expensiveItems)

/*🧪 Your turn (practice)
Try this:
let company = {
  IT: {
    employees: [
      { name: "Aman", salary: 30000 },
      { name: "Ravi", salary: 40000 },
      { name: "Neha", salary: 20000 }
    ]
  },
  HR: {
    employees: [
      { name: "Sara", salary: 25000 },
      { name: "Pooja", salary: 15000 }
    ]
  }
};

👉 Task:
For each department:
include only employees with salary ≥ 25000
calculate total salary per department
Return an object */
// let company = {
//   IT: {
//     employees: [
//       { name: "Aman", salary: 30000 },
//       { name: "Ravi", salary: 40000 },
//       { name: "Neha", salary: 20000 }
//     ]
//   },
//   HR: {
//     employees: [
//       { name: "Sara", salary: 25000 },
//       { name: "Pooja", salary: 15000 }
//     ]
//   }
// };

// let totalSalary = Object.entries(company)
//   .map(([dept, data]) => {
//     let total = data.employees.filter((obj) => obj.salary >= 25000)
//       .reduce((sum, obj) => sum + obj.salary, 0)

//     return [
//       dept,
//       total
//     ]
//   })
//   .reduce((acc, [dept, total]) => {
//     acc[dept] = total
//     return acc
//   }, {})

// console.log(totalSalary)

/*Practice 1: Destructuring + map
let users = [
  { id: 1, name: "Aman", role: "admin" },
  { id: 2, name: "Sara", role: "user" },
  { id: 3, name: "Ravi", role: "admin" }
];

👉 Task:
Create an array of names of only admins using chaining and destructuring.*/
// let users = [
//   { id: 1, name: "Aman", role: "admin" },
//   { id: 2, name: "Sara", role: "user" },
//   { id: 3, name: "Ravi", role: "admin" }
// ];

// let adminUsers = users.filter(({ role }) => role === "admin")
//   .map(({ name }) => name)

// console.log(adminUsers)

/*🟢 Practice 2: Spread operator + map
let products = [
  { name: "Pen", price: 10 },
  { name: "Book", price: 100 }
];

👉 Task:
Return a new array where each product has an extra key:
{ tax: price * 0.1 }
(use spread operator) */
// let products = [
//   { name: "Pen", price: 10 },
//   { name: "Book", price: 100 }
// ];

// let productsWithTax = products.map((obj) => ({
//   ...obj,
//   tax: obj.price * 0.1
// }))

// console.log(productsWithTax)

/*🟡 Practice 3: Array + object + reduce
let orders = [
  { orderId: "o1", items: [{ price: 100 }, { price: 200 }] },
  { orderId: "o2", items: [{ price: 50 }, { price: 150 }] }
];

👉 Task:
Create an object like:
{
  o1: 300,
  o2: 200
}
(use reduce + map + destructuring) */
// let orders = [
//   { orderId: "o1", items: [{ price: 100 }, { price: 200 }] },
//   { orderId: "o2", items: [{ price: 50 }, { price: 150 }] }
// ];

// let ordersObject = orders.map(({ orderId, items }) => {
//   return [
//     orderId,
//     items.reduce((sum, obj) => sum + obj.price, 0)
//   ]
// })
//   .reduce((acc, [id, total]) => {
//     acc[id] = total
//     return acc
//   }, {})
// console.log(ordersObject)

/*🟡 Practice 4: Nested destructuring + filter
let employees = [
  { name: "Aman", dept: { name: "IT", salary: 50000 } },
  { name: "Sara", dept: { name: "HR", salary: 40000 } },
  { name: "Ravi", dept: { name: "IT", salary: 60000 } }
];

👉 Task:
Get an array of names of IT employees earning more than 50k. */
// let employees = [
//   { name: "Aman", dept: { name: "IT", salary: 50000 } },
//   { name: "Sara", dept: { name: "HR", salary: 40000 } },
//   { name: "Ravi", dept: { name: "IT", salary: 60000 } }
// ];

// let employeeArr = employees.filter(({ name, dept }) => dept.salary > 50000 && dept.name === "IT")
//   .map(({ name }) => name)

// console.log(employeeArr)

/*🔴 Practice 5: Advanced chaining (spread + reduce)
let cart = [
  { id: 1, items: [{ price: 100 }, { price: 200 }] },
  { id: 2, items: [{ price: 50 }] }
];

👉 Task:
Create one object with:
totalItems
totalAmount

Example output:
{
  totalItems: 3,
  totalAmount: 350
} */
// let cart = [
//   { id: 1, items: [{ price: 100 }, { price: 200 }] },
//   { id: 2, items: [{ price: 50 }] }
// ];

// let totalCartItems = cart.reduce((acc, { items }) => {
//   acc.totalItems += items.length;
//   acc.totalAmount += items.reduce((sum, { price }) => sum + price, 0)
//   return acc
// }, { totalItems: 0, totalAmount: 0 })

// console.log(totalCartItems)

/*🔥 Reduce-Only – Question 2 (Array + Object + Conditions)
let students = [
  { name: "Aman", grade: "A", marks: 90 },
  { name: "Sara", grade: "B", marks: 75 },
  { name: "Ravi", grade: "A", marks: 85 },
  { name: "Neha", grade: "B", marks: 80 }
];

👉 Task (reduce ONLY):
Create an object where each grade has:
averageMarks
topper (student name with highest marks)

Expected output:
{
  A: { averageMarks: 87.5, topper: "Aman" },
  B: { averageMarks: 77.5, topper: "Neha" }
}
 */
// let students = [
//   { name: "Aman", grade: "A", marks: 90 },
//   { name: "Sara", grade: "B", marks: 75 },
//   { name: "Ravi", grade: "A", marks: 85 },
//   { name: "Neha", grade: "B", marks: 80 }
// ];

// let gradeObject = students.reduce((acc, { name, grade, marks }) => {
//   if (!acc[grade]) {
//     acc[grade] = {
//       averageMarks: marks, topper: name, highestMarks: marks, count: 1
//     }
//   } else {
//     acc[grade].count++
//     acc[grade].averageMarks += marks
//     if (marks > acc[grade].highestMarks) {
//       acc[grade].highestMarks = marks
//       acc[grade].topper = name
//     }
//   }
//   return acc
// }, {})

// Object.keys(gradeObject).forEach((key) => gradeObject[key] = {
//   averageMarks: gradeObject[key].averageMarks / gradeObject[key].count,
//   topper: gradeObject[key].topper

// })
// console.log(gradeObject)

/*🔥 BRUTAL Reduce-Only Challenge (Interview-level)
Rules
❌ No map
❌ No filter
❌ No extra loops
✅ Only reduce
✅ Destructuring allowed

🧠 Problem
let sales = [
  {
    region: "North",
    reps: [
      { name: "Aman", deals: [100, 200] },
      { name: "Sara", deals: [150] }
    ]
  },
  {
    region: "South",
    reps: [
      { name: "Ravi", deals: [300] },
      { name: "Neha", deals: [100, 50] }
    ]
  }
];

👉 Task (reduce ONLY)
Create one object where each region contains:
totalSales → sum of all deals in that region
topRep → rep name with highest total deal value

✅ Expected output
{
  North: { totalSales: 450, topRep: "Aman" },
  South: { totalSales: 450, topRep: "Ravi" }
} */
// let sales = [
//   {
//     region: "North",
//     reps: [
//       { name: "Aman", deals: [100, 200] },
//       { name: "Sara", deals: [150] }
//     ]
//   },
//   {
//     region: "South",
//     reps: [
//       { name: "Ravi", deals: [300] },
//       { name: "Neha", deals: [100, 50] }
//     ]
//   }
// ];

// let salesObject = sales.reduce((acc, { region, reps }) => {
//   const regionData = reps.reduce((repObj, { name, deals }) => {

//     let repSum = deals.reduce((sum, val) => sum + val, 0)

//     return {
//       totalSales: repObj.totalSales + repSum,
//       topRep: repSum > repObj.maxRepSales ? name : repObj.topRep,
//       maxRepSales: repSum > repObj.maxRepSales ? repSum : repObj.maxRepSales
//     }
//   }, { totalSales: 0, topRep: "", maxRepSales: 0 })

//   return {
//     ...acc,
//     [region]: {
//       totalSales: regionData.totalSales,
//       topRep: regionData.topRep
//     }
//   }
// }, {})

//With one reduce

// let salesObject = sales.reduce((acc, { region, reps }) => {
//   let totalSum = 0;
//   let repSum = 0;
//   let currRep = 0;
//   let topper = "";

//   for (let rep of reps) {
//     for (let deal of rep.deals) {
//       totalSum += deal
//       repSum += deal
//     }
//     if (repSum > currRep) {
//       currRep = repSum
//       topper = rep.name
//     }
//     repSum = 0
//   }
//   if (!acc[region]) {
//     acc[region] = { totalSales: totalSum, topRep: topper }
//   }
//   return acc
// }, {})

// console.log(salesObject)

/*🌐 Real API–Style Nested Data (E-commerce Example)
🧠 Challenge 1 (Real API transformation)
👉 Task:
Create one object where each user name maps to:
{
  totalOrders: <number>,
  totalSpent: <number>
}

✅ Expected Output
{
  Aman: { totalOrders: 1, totalSpent: 120 },
  Sara: { totalOrders: 2, totalSpent: 150 }
}

💡 Hints (small, realistic)
Start from apiResponse.data.users
Use reduce
Orders → items → price × qty

Track:
order count
total spent

⚠️ Constraints (real interview style)
You may use reduce inside reduce
Destructuring allowed
Clean, readable logic > clever tricks*/

// let apiResponse = {
//   status: "success",
//   data: {
//     users: [
//       {
//         id: 1,
//         name: "Aman",
//         orders: [
//           {
//             orderId: "o1",
//             items: [
//               { product: "Pen", price: 10, qty: 2 },
//               { product: "Book", price: 100, qty: 1 }
//             ]
//           }
//         ]
//       },
//       {
//         id: 2,
//         name: "Sara",
//         orders: [
//           {
//             orderId: "o2",
//             items: [
//               { product: "Pen", price: 10, qty: 5 }
//             ]
//           },
//           {
//             orderId: "o3",
//             items: [
//               { product: "Notebook", price: 50, qty: 2 }
//             ]
//           }
//         ]
//       }
//     ]
//   }
// };

// let apiObject = apiResponse.data.users.reduce((acc, { name, orders }) => {
//   const totalSpent = orders.reduce((orderSum, { items }) => {
//     const itemsTotal = items.reduce((sum, { price, qty }) => sum + (price * qty), 0);

//     return orderSum + itemsTotal
//   }, 0)

//   return {
//     ...acc,
//     [name]: {
//       totalOrders: orders.length,
//       totalSpent: totalSpent
//     }
//   }
// }, {})

// console.log(apiObject)

//Deep Copy
// let user = {
//   name: "rohit",
//   age: 25,
//   marks: {
//     science: 78,
//     maths: 90,
//     history: 50,
//     geography: 44,
//     langauge: 80
//   },
//   hobbies: ["watching movies", "reading", "cycling", "listening music", "dancing", "house chores"]
// }

// let updatedUser = {
//   ...user,
//   age : 27,
//   familyDetails: {
//     father: "raj",
//     mother: "mona"
//   }
// }

// console.log(updatedUser)

/*Immutable Array Practice
Practice 1
let cart = [
  { id: 1, price: 100, qty: 2 },
  { id: 2, price: 50, qty: 1 }
];

👉 Create an immutable object:
{ totalAmount: 250 }

⚠️ Rules:
❌ No mutation
✅ Use reduce
*/
// let cart = [
//   { id: 1, price: 100, qty: 2 },
//   { id: 2, price: 50, qty: 1 }
// ];

// let deepCopy = cart.reduce((acc, { price, qty }) => {
//   return {
//     totalAmount: acc.totalAmount + price * qty
//   };
// }, { totalAmount: 0 })

// let shallowCopy = cart.reduce((acc, { price, qty }) => {
//   acc.totalAmount += price * qty
//   return acc
// }, { totalAmount: 0 })

// console.log(shallowCopy, cart, deepCopy)

/*🧠 First: What reduce really does
array.reduce((acc, current) => {
  // return new acc
}, initialValue)


acc = accumulator (result so far)

On each iteration, whatever you return becomes the acc for the next step

🟡 Mutable reduce (You MODIFY the same object)
Your mutable code
let mutableResult = cart.reduce((acc, { price, qty }) => {
  acc.totalAmount += price * qty; // 🔴 mutation
  return acc;
}, { totalAmount: 0 });

🔍 Step-by-step

Initial acc

{ totalAmount: 0 }


Iteration 1 (price=100, qty=2)

acc.totalAmount += 200
// acc is now { totalAmount: 200 }


Iteration 2 (price=50, qty=1)

acc.totalAmount += 50
// acc is now { totalAmount: 250 }

✅ Final result
{ totalAmount: 250 }

⚠️ What happened?

The same object was modified again and again

Reference never changed

This is fast, but risky in React

🟢 Immutable reduce (You RETURN a NEW object each time)
Your immutable code
let immutableResult = cart.reduce((acc, { price, qty }) => {
  return {
    totalAmount: acc.totalAmount + price * qty
  };
}, { totalAmount: 0 });

🔍 Step-by-step
Initial acc
{ totalAmount: 0 }   // object A

Iteration 1
return { totalAmount: 200 }  // object B

Iteration 2
return { totalAmount: 250 }  // object C

✅ Final result
{ totalAmount: 250 }

⚠️ What happened?
A brand new object was created on every iteration
References changed each time
React can detect changes easily */

/* 🧪 Practice — Nested Immutable reduce
Data (real API–style)
let departments = [
  {
    dept: "IT",
    employees: [
      { name: "Aman", salary: 50000 },
      { name: "Ravi", salary: 60000 }
    ]
  },
  {
    dept: "HR",
    employees: [
      { name: "Sara", salary: 40000 },
      { name: "Neha", salary: 45000 }
    ]
  }
];

👉 Task (IMPORTANT)

Create an immutable object like this:

{
  IT: {
    totalEmployees: 2,
    totalSalary: 110000
  },
  HR: {
    totalEmployees: 2,
    totalSalary: 85000
  }
}

⚠️ Rules (strict)
❌ No mutation (acc.x =, +=, push)
❌ No loops (for, forEach)
✅ Use reduce
✅ Nested reduce allowed
✅ Must return new objects using spread

💡 Hints (small)
Outer reduce → departments
Inner reduce → employees
Inner reduce returns { totalEmployees, totalSalary }
Outer reduce merges result immutably using [dept]
*/

// let departments = [
//   {
//     dept: "IT",
//     employees: [
//       { name: "Aman", salary: 50000 },
//       { name: "Ravi", salary: 60000 }
//     ]
//   },
//   {
//     dept: "HR",
//     employees: [
//       { name: "Sara", salary: 40000 },
//       { name: "Neha", salary: 45000 }
//     ]
//   }
// ];

// let departObject = departments.reduce((acc, { dept, employees }) => {
//   const totalSalary = employees.reduce((sum, { salary }) => sum + salary, 0)

//   return {
//     ...acc,
//     [dept]: {
//       totalEmployees: employees.length,
//       totalSalary: totalSalary
//     }
//   }
// }, {})

// console.log(departObject)

/*🧪 Practice — Immutable Update by ID (Nested)
Data
let state = {
  users: [
    { id: 1, name: "Aman", active: false },
    { id: 2, name: "Sara", active: false },
    { id: 3, name: "Ravi", active: false }
  ]
};

👉 Task
Immutably update the user with id = 2 so that: active: true

✅ Expected result
{
  users: [
    { id: 1, name: "Aman", active: false },
    { id: 2, name: "Sara", active: true },
    { id: 3, name: "Ravi", active: false }
  ]
}

⚠️ Rules (important)
❌ Do NOT mutate original state
❌ No direct assignment (user.active = true)
✅ Use map
✅ Use spread operator
✅ Return a new state object */
// let state = {
//   users: [
//     { id: 1, name: "Aman", active: false },
//     { id: 2, name: "Sara", active: false },
//     { id: 3, name: "Ravi", active: false }
//   ]
// };

// let updatedState = {
//   ...state,
//   users: state.users.map((user) => user.id === 2 ? { ...user, active: true } : user)
// }
// console.log(updatedState)

/*🟢 Level 1 — Warm-up (Immutable add)
Q1️⃣ Add a user immutably
let state = {
  users: [
    { id: 1, name: "Aman" },
    { id: 2, name: "Sara" }
  ]
};

// Add: { id: 3, name: "Ravi" }

👉 Rules
Do NOT use push
Do NOT mutate state
Use spread */
// let stateUsers = {
//   users: [
//     { id: 1, name: "Aman" },
//     { id: 2, name: "Sara" }
//   ]
// };

// let addStateUsers = {
//   ...stateUsers,
//   users: [
//     ...stateUsers.users,
//     { id: 3, name: "Ravi" },
//   ]
// }
// console.log(addStateUsers)

/*🟡 Level 2 — Immutable delete by id
Q2️⃣ Remove user with id: 1
let state = {
  users: [
    { id: 1, name: "Aman" },
    { id: 2, name: "Sara" },
    { id: 3, name: "Ravi" }
  ]
}; */
// let deleteStateUser = {
//   ...addStateUsers,
//   users: [
//     addStateUsers.users.filter(({ id }) => id != 1)
//   ]
// }
// console.log(deleteStateUser)

/*🔵 Level 3 — Nested immutable update (important)
Q3️⃣ Increase quantity of product id: 2 by +1
let state = {
  cart: [
    { id: 1, name: "Pen", qty: 1 },
    { id: 2, name: "Book", qty: 2 }
  ]
};
👉 Rules:
Only update the matching item
Others must keep same reference */
// let state = {
//   cart: [
//     { id: 1, name: "Pen", qty: 1 },
//     { id: 2, name: "Book", qty: 2 }
//   ]
// };

// let updateState = {
//   ...state,
//   cart:
//     state.cart.map((data) => data.id === 2 ? {
//       ...data,
//       qty: data.qty + 1
//     } : data)
// }
// console.log(updateState, state)

/* ▶️ Next: Q4 — Deep Nested Update (Hard)
Toggle completed for todo id: 2
let state = {
  projects: [
    {
      id: 1,
      todos: [
        { id: 1, title: "Setup", completed: false },
        { id: 2, title: "Deploy", completed: false }
      ]
    }
  ]
};

Rules:
No mutation
Update only the matching todo
Everything else must keep references*/
// let state = {
//   projects: [
//     {
//       id: 1,
//       todos: [
//         { id: 1, title: "Setup", completed: false },
//         { id: 2, title: "Deploy", completed: false }
//       ]
//     }
//   ]
// };

// let updateState = {
//   ...state,
//   projects:
//     state.projects.map((project) => ({
//       ...project,
//       todos:
//         project.todos.map((obj) =>
//           obj.id === 2 ? {
//             ...obj,
//             completed: true
//           } : obj
//         )
//     }))
// }
// console.log(updateState)

/*Session 1- this, arrow & normal function, dynamic keys, optional chaining, nullish colescing, for in or Object.keys

🧪 SESSION 1 — PRACTICE QUESTIONS
Q1️⃣ this in object method
let user = {
  name: "Aman",
  greet() {
    return this.name;
  }
};
console.log(user.greet()); => Aman

Q2️⃣ Method reference (context loss) 
let user = {
  name: "Aman",
  greet() {
    console.log(this.name);
  }
};
let fn = user.greet;
fn(); => undefined

/*Q3️⃣ Arrow vs normal
let obj = {
  x: 10,
  show: () => console.log(this.x)
};
obj.show(); =>undefined

Q4️⃣ Callback issue
let user = {
  name: "Sara",
  sayHi() {
    setTimeout(this.sayHi, 0);
  }
};
user.sayHi(); => undefined

Q5️⃣ Fix the callback (write code)
Fix Q4 so that it prints Sara. =>
let user = {
  name: "Sara",
  sayHi() {
    setTimeout(() => {
      console.log(this.name)
    }, 0);
  }
};
user.sayHi()

Q6️⃣ Dynamic key
let key = "score";
let player = {
  name: "Aman",
  [key]: 100
};
console.log(player.score); =>100

Q7️⃣ Optional chaining
let user = {
  name: "Aman"
};
console.log(user.profile?.email); =>undefined / doesnt exist

Q8️⃣ Nullish coalescing
let count = 0;
console.log(count ?? 5); => 0

Q9️⃣ for...in vs Object.keys
Which is safer for iterating object’s own properties and why?

Q🔟 (BONUS – tricky)
let obj = {
  a: 10,
  print() {
    setTimeout(() => {
      console.log(this.a);
    }, 0);
  }
};
obj.print(); => undefined*/

// let obj = {
//   name: "Aman",
//   getName() {
//     return () => {
//       console.log(this.name);
//     };
//   }
// };

// obj.getName()();

/*🔹 Problem 1 (Warm-up – Important Concept)
Group students by grade
let students = [
  { name: "Aman", grade: "A", marks: 90 },
  { name: "Sara", grade: "B", marks: 75 },
  { name: "Ravi", grade: "A", marks: 85 },
  { name: "Neha", grade: "B", marks: 80 }
];

👉 Task
Create this output using reduce:
{
  A: ["Aman", "Ravi"],
  B: ["Sara", "Neha"]
}

🧠 Rules
Use only reduce
Do NOT use for / forEach
Handle dynamic keys correctly */

let students = [
  { name: "Aman", grade: "A", marks: 90 },
  { name: "Sara", grade: "B", marks: 75 },
  { name: "Ravi", grade: "A", marks: 85 },
  { name: "Neha", grade: "B", marks: 80 }
];

// let studentNames = students.reduce((acc, { name, marks, grade }) => {
//   return {
//     ...acc,
//     [grade]: acc[grade] ? [...acc[grade], name] : [name] 
//   }
// }, {})

/* 🔥 Problem 2 (Level Up)
Ready?
👉 Modify this to store TOTAL marks per grade instead of names
Expected output:
{
  A: 175,
  B: 155
}*/
// let studentMarks = students.reduce((acc, { name, marks, grade }) => {
//   return {
//     ...acc,
//     [grade]: acc[grade] ? acc[grade] + marks : marks
//   }
// }, {})

/*🔥 Next Challenge (Session 2 – Hard)
Want to try this?
👉 Group students by grade AND store highest marks per grade (immutable)
Expected:
{
  A: 90,
  B: 80
} */
let studentHighestMakrs = students.reduce((acc, { grade, marks }) => {
  return {
    ...acc,
    [grade]: acc[grade] ? (marks > acc[grade] ? marks : acc[grade]) : marks
  }
}, {})
console.log(studentHighestMakrs)

// let user = {
//   name: "Taskiya",
//   phone: "8378062262",
//   address: {
//     city: "vasco",
//     state: "goa"
//   },
//   gender: "female",
//   delete: true
// }

// let copy = {
//   ...user,
//   name: "Sumaiya",
//   phone: "9067653036",
//   address: {
//     ...user.address,
//     city: "margao"
//   }
// }
// delete copy.delete
// console.log(copy)
// console.log(user)

// let state = {
//   user: {
//     name: "Aman",
//     skills: ["JS", "React"]
//   }
// };

// let newState = {
//   ...state,
//   user: {
//     ...state.user,
//     skills: [
//       ...state.user.skills
//     ]
//   }
// };

// newState.user.skills.push("Node")
// console.log(state)

