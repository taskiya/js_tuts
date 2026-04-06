/*
🟦 API Data Practice (Objects & Arrays)
🟢 Level 1 — Basic API formatting
Q1. User list
API Response:
let users = [
  { id: 1, name: "Aman", role: "admin" },
  { id: 2, name: "Sara", role: "user" },
  { id: 3, name: "Ravi", role: "user" }
];

👉 Create:
{
  admin: ["Aman"],
  user: ["Sara", "Ravi"]
}*/
// let users = [
//   { id: 1, name: "Aman", role: "admin" },
//   { id: 2, name: "Sara", role: "user" },
//   { id: 3, name: "Ravi", role: "user" }
// ];

// let roles = users.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.role]: acc[obj.role] ? [...acc[obj.role], obj.name] : [obj.name]
//   }
// }, {})
// console.log(roles)

/*
Q2. Product total
let products = [
  { id: 1, price: 100, quantity: 2 },
  { id: 2, price: 50, quantity: 4 },
  { id: 3, price: 500, quantity: 1 }
];
👉 Calculate total cart value*/
// let products = [
//   { id: 1, price: 100, quantity: 2 },
//   { id: 2, price: 50, quantity: 4 },
//   { id: 3, price: 500, quantity: 1 }
// ];
// let totalCartValue = products.reduce((sum, obj) => sum + obj.price * obj.quantity, 0)
// console.log(totalCartValue)

/*
Q3. Order names
let orders = [
  { id: 1, user: "Aman", status: "delivered" },
  { id: 2, user: "Sara", status: "pending" },
  { id: 3, user: "Ravi", status: "delivered" }
];
👉 Get array of users whose orders are delivered*/
// let orders = [
//   { id: 1, user: "Aman", status: "delivered" },
//   { id: 2, user: "Sara", status: "pending" },
//   { id: 3, user: "Ravi", status: "delivered" }
// ];

// let deliveredOrders = orders.filter((obj) => obj.status === "delivered")
//   .map(obj => obj.user)
// console.log(deliveredOrders)

/*
🟡 Level 2 — Real API logic
Q4. Group by category
let products = [
  { name: "Pen", category: "Stationery" },
  { name: "Book", category: "Stationery" },
  { name: "Mobile", category: "Electronics" }
];
👉 Convert to:
{
  Stationery: ["Pen", "Book"],
  Electronics: ["Mobile"]
}*/
// let products = [
//   { name: "Pen", category: "Stationery" },
//   { name: "Book", category: "Stationery" },
//   { name: "Mobile", category: "Electronics" }
// ];
// let category = products.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.category]: acc[obj.category] ? [...acc[obj.category], obj.name] : [obj.name]
//   }
// }, {})
// console.log(category)

/*
Q5. API to UI format
let users = [
  { id: 1, name: "Aman", active: true },
  { id: 2, name: "Sara", active: false },
  { id: 3, name: "Ravi", active: true }
];
👉 Convert into:
[
  { label: "Aman", value: 1 },
  { label: "Ravi", value: 3 }
]
(only active users)*/
// let users = [
//   { id: 1, name: "Aman", active: true },
//   { id: 2, name: "Sara", active: false },
//   { id: 3, name: "Ravi", active: true }
// ];
// let activeUsers = users.filter((obj) => obj.active)
//   .map((obj) => ({
//     label: obj.name,
//     value: obj.id
//   }))
// console.log(activeUsers)
/*
Q6. Count by status
let orders = [
  { id: 1, status: "completed" },
  { id: 2, status: "pending" },
  { id: 3, status: "completed" },
  { id: 4, status: "cancelled" }
];
👉 Create:
{
  completed: 2,
  pending: 1,
  cancelled: 1
}*/
// let orders = [
//   { id: 1, status: "completed" },
//   { id: 2, status: "pending" },
//   { id: 3, status: "completed" },
//   { id: 4, status: "cancelled" }
// ];
// let statusData = orders.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.status]: acc[obj.status] ? acc[obj.status] + 1 : 1
//   }
// }, {})
// console.log(statusData)

/*
🔴 Level 3 — Interview-grade API problems
Q7. User spend
let orders = [
  { user: "Aman", amount: 100 },
  { user: "Sara", amount: 200 },
  { user: "Aman", amount: 150 }
];
👉 Create:
{
  Aman: 250,
  Sara: 200
}*/
// let orders = [
//   { user: "Aman", amount: 100 },
//   { user: "Sara", amount: 200 },
//   { user: "Aman", amount: 150 }
// ];
// let totalSpend = orders.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.user]: acc[obj.user] ? acc[obj.user] + obj.amount : obj.amount
//   }
// }, {})
// console.log(totalSpend)

/*
Q8. Normalize API data
let apiResponse = [
  { id: 1, title: "React", tag: "frontend" },
  { id: 2, title: "Node", tag: "backend" },
  { id: 3, title: "Vue", tag: "frontend" }
];
👉 Convert to:
{
  frontend: ["React", "Vue"],
  backend: ["Node"]
}*/
// let apiResponse = [
//   { id: 1, title: "React", tag: "frontend" },
//   { id: 2, title: "Node", tag: "backend" },
//   { id: 3, title: "Vue", tag: "frontend" }
// ];
// let devs = apiResponse.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.tag]: acc[obj.tag] ? [...acc[obj.tag], obj.title] : [obj.title]
//   }
// }, {})
// console.log(devs)
/*
Q9. Active users lookup
let users = [
  { id: 1, name: "Aman", active: true },
  { id: 2, name: "Sara", active: false },
  { id: 3, name: "Ravi", active: true }
];
👉 Create:
{
  1: "Aman",
  3: "Ravi"
} */
// let users = [
//   { id: 1, name: "Aman", active: true },
//   { id: 2, name: "Sara", active: false },
//   { id: 3, name: "Ravi", active: true }
// ];
// let activeUsers = users.reduce((acc, obj) => {
//   return obj.active ? { ...acc, [obj.id]: obj.name } : acc
// }, {})
// console.log(activeUsers)

// let users = [
//   { id: 1, name: "Aman", active: true },
//   { id: 2, name: "Sara", active: false },
//   { id: 3, name: "Ravi", active: true }
// ];

// let activeUsers = users.filter((obj) => obj.active)
//   .map((obj) => obj.name)
// console.log(activeUsers)

// let products = [
//   { id: 1, name: "Pen", price: 10 },
//   { id: 2, name: "Book", price: 50 },
//   { id: 3, name: "Bag", price: 500 }
// ];

// let productNames = products.map((obj) => obj.name)
// console.log(productNames)

// let orders = [
//   { id: 1, status: "completed" },
//   { id: 2, status: "pending" },
//   { id: 3, status: "completed" }
// ];

// let groupOrders = orders.reduce((acc, obj) => {
//   return {
//     ...acc,
//     [obj.status]: acc[obj.status] ? [...acc[obj.status], obj.id] : [obj.id]
//   }
// }, {})
// console.log(groupOrders)

let cart = [
  { product: "Pen", price: 10, qty: 2 },
  { product: "Book", price: 50, qty: 1 },
  { product: "Pen", price: 10, qty: 3 }
];

let products = cart.reduce((acc, obj) => {
  return {
    ...acc,
    [obj.product]: acc[obj.product] ? { ...acc[obj.product], qty: obj.qty + acc[obj.product].qty, total: obj.price * obj.qty + acc[obj.product].total } : { qty: obj.qty, total: obj.price * obj.qty }
  }
}, {})
console.log(products)

let apiUsers = [
  { id: 1, name: "Aman", role: "admin" },
  { id: 2, name: "Sara", role: "user" },
  { id: 3, name: "Ravi", role: "user" }
];

let usersById = apiUsers.reduce((acc, obj) => {
  return {
    ...acc,
    ["byId"]: acc["byId"] ? { ...acc["byId"], [obj.id]: { name: obj.name, role: obj.role } } : { [obj.id]: { name: obj.name, role: obj.role } },
    ["allIds"]: acc["allIds"] ? [...acc["allIds"], obj.id] : [obj.id]
  }
}, {})
console.log(usersById)

let users = [{ id: 1, name: "Aman", active: true },
{ id: 2, name: "Sara", active: false },
{ id: 3, name: "Ravi", active: true }];

let activeUsers = users.filter((obj) => obj.active)
  .map((obj) => obj.name);
let activeUserIds = users.reduce((acc, { id, name }) => {
  return {
    ...acc,
    [id]: name
  }
}, {})
let activeUserCount = users.filter((obj) => obj.active)
  .length;
console.log(activeUserIds)