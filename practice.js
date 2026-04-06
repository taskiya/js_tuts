// let character = 'Hello';
// let count = 8;
// let rows = ["Naomi", "Quincy", "CamperChan"];
// let pushed;
// pushed = rows.push("freeCodeCamp");
// console.log(`Pushed array length ${pushed}`);
// let popped = rows.pop();
// console.log(`Last popped array value ${popped}`);
// console.log(`Array = [  ${rows} +  ]`);

// //Remove specific index value from array
// console.log(`ows Array:  ${rows}`);

// let character = "*";
// let rows = [];
// let count = 8;
// let result = "";
// let inverted = false;

// function podRow(rowNumber, rowCount) {
//   return ` ${
//     " ".repeat(rowCount - rowNumber) +
//     character.repeat(2 * rowNumber - 1) +
//     " ".repeat(rowCount - rowNumber)
//   }`;
// }

// for (let i = 1; i <= count; i++) {
//   if (inverted) {
//     rows.unshift(podRow(i, count));
//   } else {
//     rows.push(podRow(i, count));
//   }
// }

// // while(rows.length < count){
// //   rows.push(podRow(rows.length + 1, count));
// // }

// for (let i = count; i > 0; i -= 1) {
//   rows.push(podRow(i, count));
// }

// for (const row of rows) {
//   result = result + "\n" + row;
// }
// console.log(result);

/*Basic calculator 
let result = 0;
function calculate(a, b, type) {
  switch (type) {
    case "add": {
      result = +a + +b;
      break;
    }
    case "sub": {
      result = +a - +b;
      break;
    }
    case "mul": {
      result = +a * +b;
      break;
    }
    case "div": {
      result = +a / +b;
      break;
    }
  }
  return console.log(`Arithmetic type: ${type} \nResult= ${result}`);
}

calculate(12,"2", "add");
calculate(12, 3, "sub");
calculate(12,3, "mul");D
calculate(12,3, "div");
*/

// const userLeft = true;
// const userWatching = true;

// let p = new Promise((resolve, reject) => {
//   if (userLeft) {
//     resolve();
//   } else if (userWatching) {
//     resolve("User is watching");
//   } else {
//     reject("Something went wrong")
//   }
// })

// p.then((val)=>{console.log(val)})
//   .catch((err) => { console.log(err) })

// const p = new Promise((resolve, reject) => {
//   setTimeout(() => {

//     const boolVal = Math.random() > 0.5;

//     if (boolVal) {
//       resolve("Hello World");
//     } else {
//       reject("Error occured");
//     }
//   }, 2000);
// });

// p
// .then((message) => {
//   console.log(message);
// })
// .catch((error) => {
//   console.log(error);
// })


// let a = true;
// // console.log(`!a= ${!a}, a= ${a}`);

// if (!a) { //true
//   console.log("If case: " + !a);
// } else { //false
//   console.log("Else case:  " + a);
// }

// let users = [
//   { name: "Aman", age: 20 },
//   { name: "Sara", age: 25 },
//   { name: "Ravi", age: 18 }
// ];

// let userNames = users.map((obj) => obj.name)
// let userNamesAbove18 = users.filter((obj) => obj.age >= 18)

// console.log(userNamesAbove18)

// let fruits = ["apple", "banana", "apple", "orange", "banana"];

// let fruitsObj = fruits.reduce((acc, val) => {
//   return {
//     ...acc,
//     [val]: acc[val] ? acc[val] + 1 : 1
//   }
// }, {})
// console.log(fruitsObj)

// let nums = [10, 15, 20, 25, 30];

// let newNums = nums.map((val) => val * 3)
// console.log(newNums)

// let students = [
//   { name: "Aman", marks: 80 },
//   { name: "Sara", marks: 90 },
//   { name: "Ravi", marks: 70 }
// ];

// let studentWithHighestMarks = students.reduce((acc, data) => {
//   return data.marks > acc.marks ? data : acc
// })
// console.log(studentWithHighestMarks)

// let nums = [1, 2, 3, 4, 5, 6];

// let numsObj = nums.reduce((acc, val) => {
//   return {
//     ...acc,
//     odd: val % 2 !== 0 ? [...acc.odd, val] : acc.odd,
//     even: val % 2 === 0 ? [...acc.even, val] : acc.even
//   }
// }, { odd: [], even: [] })
// console.log(numsObj)

// let users = [
//   { name: "Aman", city: "Delhi" },
//   { name: "Sara", city: "Mumbai" },
//   { name: "Ravi", city: "Delhi" }
// ];

// let groupUsers = users.reduce((acc, data) => {
//   return {
//     ...acc,
//     [data.city]: acc[data.city] ? [...acc[data.city], data.name] : [data.name]
//   }
// }, {})
// console.log(groupUsers)

// let items = [
//   { name: "Pen", price: 10 },
//   { name: "Book", price: 50 },
//   { name: "Pen", price: 10 },
//   { name: "Book", price: 50 },
//   { name: "Bag", price: 500 }
// ];

// let itemGroup = items.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.name]: acc[obj.name] ? acc[obj.name] + 1 : 1
//   }
// }, {})
// console.log(itemGroup)

// let totalPrice = items.reduce((sum, { price }) => sum + price, 0)
// console.log(`Total price = ${totalPrice}`)

// let users = [
//   { id: 1, name: "Aman", active: true },
//   { id: 2, name: "Sara", active: false },
//   { id: 3, name: "Ravi", active: true }
// ];

// let usersObject = users.reduce((acc, obj) => {
//   return {
//     ...acc,
//     active: obj.active ? [...acc.active, obj.name] : acc.active,
//     inactive: !obj.active ? [...acc.inactive, obj.name] : acc.inactive
//   }
// }, { active: [], inactive: [] })
// console.log(usersObject)

// let orders = [
//   { id: 1, amount: 100, status: "completed" },
//   { id: 2, amount: 200, status: "pending" },
//   { id: 3, amount: 150, status: "completed" }
// ];

// let total = orders.reduce((sum, obj) => obj.status === "completed" ? sum + obj.amount : sum, 0)
// console.log(total)

// let arr = [
//   { id: 1, value: "A" },
//   { id: 2, value: "B" },
//   { id: 1, value: "C" }
// ];

// let arrIdsObject = arr.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.id]: acc[obj.id] ? [...acc[obj.id], obj.value] : [obj.value]
//   }
// }, {})
// console.log(arrIdsObject)




