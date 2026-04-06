/*----------------------------ADVANCED PRACTICE PROBLEMS--------------------*/
/*Practice Problem 1 — Advanced sort()
You have an array of users:
let users = [
  { name: "Aman", age: 25 },
  { name: "Sara", age: 20 },
  { name: "Ravi", age: 30 },
  { name: "Mina", age: 22 }
];

Tasks:
Sort the users by age ascending.
Sort the users by age descending.
Sort the users alphabetically by name. */
let users = [
    { name: "Aman", age: 25 },
    { name: "Sara", age: 20 },
    { name: "Ravi", age: 30 },
    { name: "Mina", age: 22 }
];
let ascen = [...users].sort((a, b) => a.age - b.age)
let descen = [...users].sort((a, b) => b.age - a.age)
let names = [...users].sort((a, b) => a.name.localeCompare(b.name))
console.log("Ascending Age:", ascen);
console.log("Descending Age:", descen);
console.log("Alphabetical Names:", names);

/*Practice Problem 2 — concat() and chaining
You have two arrays of skills:
let devSkills = ["JS", "HTML", "CSS"];
let designerSkills = ["Photoshop", "Illustrator", "CSS"];

Tasks:
Merge both arrays into a single array.
Remove duplicate skills.
Convert the final array into a comma-separated string. */
let devSkills = ["JS", "HTML", "CSS"];
let designerSkills = ["Photoshop", "Illustrator", "CSS"];
let finalSkills = devSkills
    .concat(designerSkills)               // merge arrays
    .filter((val, ind, arr) => arr.indexOf(val) === ind) // remove duplicates
    .join(", ");
console.log(finalSkills)

/*⭐ Practice Problem 3 — Advanced join()
You have an array of words:
let words = ["JavaScript", "is", "super", "fun"];

Tasks:
Convert it into a normal sentence → "JavaScript is super fun"
Convert it into a dashed sentence → "JavaScript-is-super-fun"
Convert it into a sentence with capitalized words, like:
"JavaScript Is Super Fun" */
let words = ["JavaScript", "is", "super", "fun"];
let normalSentence = [...words].join(" ");
let dashedSentence = [...words].join("-")
let capitalized = words.map((val) => {
    return val[0].toUpperCase() + val.slice(1)
})
    .join(" ")
console.log(`Normal : ${normalSentence},
Dashed : ${dashedSentence},
Capitalized : ${capitalized}`)

/*Great! Let’s jump straight into Advanced Slice & Splice Practice.
No theory — only hands-on problems. 🚀

⭐ Practice Problem 4 — Slice + Splice Combination
You have the following array:
let items = ["pen", "pencil", "book", "ruler", "eraser", "marker"];

Tasks:
1️⃣ Use slice() to extract only the middle 3 items
Expected:
["book", "ruler", "eraser"] */
let items = ["pen", "pencil", "book", "ruler", "eraser", "marker"];
let middleItems = items.slice(2, 5)
console.log(middleItems)
/*
2️⃣ Use splice() to remove "ruler" and "eraser" from the original array
After splice, array should become:
["pen", "pencil", "book", "marker"] */
items.splice(3, 2)
console.log(items)
/*
3️⃣ Insert "notebook" and "sharpener" at index 2 using splice()
Final array should be:
["pen", "pencil", "notebook", "sharpener", "book", "marker"] */
items.splice(2, 0, "notebook", "sharpener")
console.log(items)

/*⭐ Practice Problem 5 — Hard Slice + Splice Manipulation

You have this array:
let products = ["laptop", "mouse", "keyboard", "monitor", "charger", "tablet", "camera"];
Tasks:
1️⃣ Using slice(), extract the last 3 items
Expected:
["charger", "tablet", "camera"] */
let products = ["laptop", "mouse", "keyboard", "monitor", "charger", "tablet", "camera"];
let lastThreeItems = products.slice(4, products.length);
console.log(lastThreeItems)
/*
2️⃣ Using splice(), remove "keyboard" and "monitor"
Final after removal:
["laptop", "mouse", "charger", "tablet", "camera"]
(Hint: "keyboard" is index 2) */
products.splice(2, 2);
console.log(products)
/*
3️⃣ Insert "printer" and "speakers" right after "mouse" using splice()
Final array should be:
["laptop", "mouse", "printer", "speakers", "charger", "tablet", "camera"] */
products.splice(2, 0, "printer", "speakers")
console.log(products)

/*⭐ Practice Problem 6 — Very Hard Array Manipulation
You have this array:
let students = [
  "amrita",
  "john",
  "sneha",
  "raju",
  "meera",
  "david",
  "rani",
  "steve"
];
Tasks:
1️⃣ Using slice(), extract only the middle 4 names
Expected:
["sneha", "raju", "meera", "david"] */
let students = [
    "amrita",
    "john",
    "sneha",
    "raju",
    "meera",
    "david",
    "rani",
    "steve"
];
let middleNames = students.slice(2, 6)
console.log(`Slice middle names : ${middleNames}`)

/*
2️⃣ Using splice(), remove "raju" and "meera" from the original array
Final after removal:
["amrita", "john", "sneha", "david", "rani", "steve"] */
students.splice(3, 2)
console.log(`After removing : ${students}`)

/*3️⃣ Using filter(), from the updated array keep only names that contain the letter "a"
Expected:
["amrita", "sneha", "david", "rani"]
4️⃣ Using map(), capitalize each filtered name
Expected:
["Amrita", "Sneha", "David", "Rani"]
5️⃣ Using join(), convert the final array into a sentence separated by " | "
Expected:
"Amrita | Sneha | David | Rani" */
let finalNames = students.filter((name) => name.includes("a"))
    .map((name) => name[0].toUpperCase() + name.slice(1))
    .join("|")
console.log(`Final names: ${finalNames}`)

/* ✅ Advanced Problem 1 (Mixed: map + filter + reduce + objects)
💡 Question 1:
You have an array of products:
let products = [
  { name: "Laptop", price: 50000, category: "electronics" },
  { name: "Mobile", price: 20000, category: "electronics" },
  { name: "Shirt", price: 1500, category: "fashion" },
  { name: "Shoes", price: 2500, category: "fashion" },
  { name: "Watch", price: 3000, category: "fashion" }
];

Task:
Filter products with price greater than 3000
Convert all names to uppercase using map()
Use reduce() to calculate the total price of filtered products
Print the final result like this:*/

let products1 = [
    { name: "Laptop", price: 50000, category: "electronics" },
    { name: "Mobile", price: 20000, category: "electronics" },
    { name: "Shirt", price: 1500, category: "fashion" },
    { name: "Shoes", price: 2500, category: "fashion" },
    { name: "Watch", price: 3000, category: "fashion" }
];

let result = products1.filter((obj) => obj.price > 3000)
let upperNames = result.map((obj) => obj.name.toUpperCase())
let totalPrice = result.reduce((sum, obj) => sum + obj.price, 0)
console.log("Uppercased names:", upperNames);
console.log("Total price:", totalPrice);

/*
🔥 Advanced Problem 2: Employee Salary Processing
Given this array:
let employees = [
  { name: "Aman", salary: 30000, dept: "IT" },
  { name: "Sara", salary: 45000, dept: "HR" },
  { name: "Ravi", salary: 28000, dept: "IT" },
  { name: "Mina", salary: 50000, dept: "Finance" },
  { name: "John", salary: 32000, dept: "IT" }
];

❓ Your Tasks
1️⃣ Filter
Get only the employees from IT department. 
2️⃣ Map
Convert their names to:
➡ first letter uppercase
➡ rest lowercase
(Example: "aMAN" → "Aman")
3️⃣ Reduce
Calculate the total salary of only IT employees. */
let employees = [
    { name: "Aman", salary: 30000, dept: "IT" },
    { name: "Sara", salary: 45000, dept: "HR" },
    { name: "Ravi", salary: 28000, dept: "IT" },
    { name: "Mina", salary: 50000, dept: "Finance" },
    { name: "John", salary: 32000, dept: "IT" }
];
let itEmployee = employees.filter((obj) => obj.dept === "IT");
let uppercase = itEmployee.map((obj) => obj.name[0].toUpperCase() + obj.name.slice(1))
let salary = itEmployee.reduce((total, obj) => total + obj.salary, 0)
console.log(`Employees from IT : ${uppercase}, Salary : ${salary}`)

/*🔥 Advanced Problem 3: Inventory Management
You have this array:
let inventory = [
  { item: "Laptop", stock: 10, price: 50000 },
  { item: "Mouse", stock: 50, price: 500 },
  { item: "Keyboard", stock: 30, price: 1500 },
  { item: "Monitor", stock: 8, price: 12000 },
  { item: "USB Cable", stock: 100, price: 200 }
];

❓ Your Tasks
1️⃣ Filter
Get only those products where stock < 20.

2️⃣ Map
Create a new array of objects like this:
{ item: "Laptop", value: 50000 * 10 }
Meaning → value = price × stock

3️⃣ Sort
Sort these filtered products by value (descending).

4️⃣ Print output
Format like:
Low Stock Products (Sorted by Value):
Laptop - ₹500000
Monitor - ₹96000 */
let inventory = [
    { item: "Laptop", stock: 10, price: 50000 },
    { item: "Mouse", stock: 50, price: 500 },
    { item: "Keyboard", stock: 30, price: 1500 },
    { item: "Monitor", stock: 8, price: 12000 },
    { item: "USB Cable", stock: 100, price: 200 }
];
let inventoryResult = "Low Stock Products (Sorted by Value): ";
let stocks = inventory.filter((obj) => obj.stock < 20);
let newArr = stocks.map((obj) => {
    return { item: obj.item, value: obj.price * obj.stock }
})
    .sort((a, b) => b.value - a.value)

newArr.forEach((obj) => {
    inventoryResult += `
${obj.item} - ₹${obj.value}`;
})
console.log(inventoryResult)

/*Perfect — now we move to Advanced Problem 4, one level harder than previous.
This one uses filter + map + reduce + sort + chaining. 🔥

🔥 Advanced Problem 4: Student Performance Analysis
Given:
let students = [
  { name: "Aman", marks: 85, subject: "Math" },
  { name: "Sara", marks: 92, subject: "English" },
  { name: "Ravi", marks: 76, subject: "Math" },
  { name: "Mina", marks: 88, subject: "Science" },
  { name: "John", marks: 95, subject: "English" },
  { name: "David", marks: 60, subject: "Math" }
];

❓ Your Tasks
1️⃣ Filter:
Get students who scored 80 or above.

2️⃣ Map:
Convert each student into:
{ name: "Aman", grade: "A" }

Grading rule:
90+ = A+
80–89 = A
(but only filtered students reach this step)

3️⃣ Sort:
Sort students by grade, where A+ comes before A
(You can treat A+ as higher than A).

4️⃣ Reduce:
Calculate average marks of the filtered students.

5️⃣ Final Output:
Print:
Top Students (Sorted):
John - A+
Sara - A+
Mina - A
Aman - A
Average Marks: 90 */

let students1 = [
    { name: "Aman", marks: 85, subject: "Math" },
    { name: "Sara", marks: 92, subject: "English" },
    { name: "Ravi", marks: 76, subject: "Math" },
    { name: "Mina", marks: 88, subject: "Science" },
    { name: "John", marks: 95, subject: "English" },
    { name: "David", marks: 60, subject: "Math" }
];

let highlyScoredStudents = students1.filter((obj) => obj.marks >= 80)
    .map((obj) => {
        let grade = "";
        if (obj.marks >= 90) {
            grade = "+A"
        } else if (obj.marks >= 80 && obj.marks <= 89) {
            grade = "A"
        }

        return {
            name: obj.name, grade: grade, marks: obj.marks
        }
    })
    .sort((a, b) => b.marks - a.marks)

let averageMarks = highlyScoredStudents.reduce((total, obj) => total + obj.marks, 0)

let results = `Top Students (Sorted): `;

highlyScoredStudents.forEach((obj) => {
    results += `\n${obj.name} - ${obj.grade}`
})
results += `\nAverage Marks = ${averageMarks / highlyScoredStudents.length}`
console.log(results)

/*🔥 Advanced Problem 5: E-Commerce Order Summary (Hard Level)
Given:
let orders = [
  { customer: "Aman", amount: 1200, status: "delivered" },
  { customer: "Sara", amount: 800, status: "pending" },
  { customer: "Aman", amount: 500, status: "delivered" },
  { customer: "Ravi", amount: 1500, status: "delivered" },
  { customer: "Sara", amount: 2000, status: "delivered" },
  { customer: "Mina", amount: 300, status: "pending" }
];

❓ Your Tasks
1️⃣ Filter
Keep only the delivered orders.

2️⃣ Group orders by customer
Final grouped format should look like:
{
  Aman: [1200, 500],
  Ravi: [1500],
  Sara: [2000]
}

3️⃣ Map + Reduce
Convert each customer into:

{ customer: "Aman", total: 1700 }
(total = sum of all delivered orders by that customer)

4️⃣ Sort
Sort the result by total amount (descending).

5️⃣ Final Output
Print like:
Customer Spendings (High → Low):
Sara - ₹2000
Aman - ₹1700
Ravi - ₹1500

🧠 Hints (if you want them)
– Use filter() first
– Use an object to group amounts:

let grouped = {};

– For each delivered order, push amount inside the array
– Then convert object to an array
– Then sort it
– Then print*/

let orders = [
    { customer: "Aman", amount: 1200, status: "delivered" },
    { customer: "Sara", amount: 800, status: "pending" },
    { customer: "Aman", amount: 500, status: "delivered" },
    { customer: "Ravi", amount: 1500, status: "delivered" },
    { customer: "Sara", amount: 2000, status: "delivered" },
    { customer: "Mina", amount: 300, status: "pending" }
];

let deliveredOrders = orders.filter((obj) => obj.status === "delivered")

let groupOrders = deliveredOrders.reduce((acc, obj) => {
    acc[obj.customer] = acc[obj.customer] || [];
    acc[obj.customer].push(obj.amount);
    return acc;
}, {})

/* First method
 let sum = 0;
 for (let key in groupOrders) {
     // let arr = groupOrders[key];
     // console.log(arr)
     for (let val in groupOrders[key]) {
         sum = sum + groupOrders[key][val];
     }
     customer.push({
         customer: key,
         total: sum
     })
     sum = 0;
 } */

let customer = Object.keys(groupOrders).map(key => ({
    customer: key,
    total: groupOrders[key].reduce((sum, val) => sum + val, 0)
}))
    .sort((a, b) => b.total - a.total)

let printStatement = "Customer Spendings (High → Low): ";

customer.forEach((val) => {
    printStatement += ` \n${val.customer} - ₹${val.total} `
})

console.log(customer)