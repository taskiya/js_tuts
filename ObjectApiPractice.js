/*🔵 PART 1: API-STYLE IMMUTABILITY PRACTICE
These are real-world backend / frontend API response problems.
🧪 Practice 1: Update API Response (Object + Array)
Given API response
const response = {
  status: "success",
  data: {
    users: [
      { id: 1, name: "Aman", active: true },
      { id: 2, name: "Sara", active: false }
    ]
  }
};

👉 Task
Immutably mark user with id = 2 as active: true.

Rules
❌ No mutation
❌ No push, splice, delete
✅ New object references at every changed level
🧠 Hint: map + spread */
const response = {
  status: "success",
  data: {
    users: [
      { id: 1, name: "Aman", active: true },
      { id: 2, name: "Sara", active: false }
    ]
  }
};

let responseObject = {
  ...response,
  data: {
    ...response.data,
    users:
      response.data.users.map((user) =>
        user.id === 2 ? {
          ...user,
          active: true
        } : user
      )

  }
}
console.log(`Original : ${JSON.stringify(response.data)}`)
console.log(`Changed: ${JSON.stringify(responseObject.data)}`)

/*🧪 Practice 2: Remove item from API array (Immutable delete)
const apiData = {
  products: [
    { id: 1, name: "Pen" },
    { id: 2, name: "Pencil" },
    { id: 3, name: "Eraser" }
  ]
};

👉 Task
Remove product with id = 2 immutably.
🧠 Hint: filter */
const apiData = {
  products: [
    { id: 1, name: "Pen" },
    { id: 2, name: "Pencil" },
    { id: 3, name: "Eraser" }
  ]
};

let apiDataCopy = {
  ...apiData,
  products:
    apiData.products.filter((product) => product.id != 2)
}

console.log(apiDataCopy)

/*🧪 Practice 3: Deep nested update (Very important)
const state = {
  order: {
    id: "ORD1",
    customer: {
      name: "Aman",
      address: {
        city: "Mumbai",
        pincode: 400001
      }
    }
  }
};
👉 Task
Update city to "Pune" immutably.
🧠 Hint: spread at every level */
// const state = {
//   order: {
//     id: "ORD1",
//     customer: {
//       name: "Aman",
//       address: {
//         city: "Mumbai",
//         pincode: 400001
//       }
//     }
//   }
// };

// const stateObject = {
//   ...state,
//   order: {
//     ...state.order,
//     customer: {
//       ...state.order.customer,
//       address: {
//         ...state.order.customer.address,
//         city: "Pune"
//       }
//     }
//   }
// }
// console.log(state.order.customer.address.city)

/*🧪 PRACTICE SET — Arrays & Objects (Progressive)
🟢 Level 1 — Warm-up (Confidence builders)
Q1. Count occurrences
let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

👉 Create this output:
{
  apple: 3,
  banana: 2,
  orange: 1
} */
let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

let countOfFruits = fruits.reduce((acc, val) => {
  return {
    ...acc,
    [val]: acc[val] ? acc[val] + 1 : 1
  }
}, {})
console.log(countOfFruits)

/*
Q2. Extract only names
let users = [
  { id: 1, name: "Aman", age: 25 },
  { id: 2, name: "Sara", age: 22 }
];
👉 Output:
["Aman", "Sara"]*/

let users = [
  { id: 1, name: "Aman", age: 25 },
  { id: 2, name: "Sara", age: 22 }
];
let userNames = users.map(({ name }) => name)
console.log(userNames)

/*
🟡 Level 2 — Immutability (Very important)
Q3. Toggle active user
let state = {
  users: [
    { id: 1, name: "Aman", active: true },
    { id: 2, name: "Sara", active: false }
  ]
};
👉 Toggle active for user with id = 2 immutably. */
let state = {
  users: [
    { id: 1, name: "Aman", active: true },
    { id: 2, name: "Sara", active: false }
  ]
};
let activeUsers = {
  ...state,
  users:
    state.users.map((obj) => obj.id === 2 ? {
      ...obj,
      active: true
    } : obj)
}
console.log(state, activeUsers)
/*
Q4. Remove key immutably
let user = {
  id: 1,
  name: "Aman",
  password: "secret"
};
👉 Remove password without mutating.*/
let user = {
  id: 1,
  name: "Aman",
  password: "secret"
};
let updatedUser = {
  ...user
}
delete updatedUser["password"]
console.log(updatedUser)
/*
🔵 Level 3 — Reduce + Objects (Interview style)
Q5. Group by category
let products = [
  { name: "Pen", category: "Stationery" },
  { name: "Pencil", category: "Stationery" },
  { name: "Apple", category: "Fruit" }
];
👉 Output:
{
  Stationery: ["Pen", "Pencil"],
  Fruit: ["Apple"]
}
🔎 Hint: reduce + dynamic keys */
let products = [
  { name: "Pen", category: "Stationery" },
  { name: "Pencil", category: "Stationery" },
  { name: "Apple", category: "Fruit" }
];
let grouped = products.reduce((acc, { name, category }) => {
  return {
    ...acc,
    [category]: acc[category] ? [...acc[category], name] : [name]
  }
}, {})
console.log(grouped)

/*
Q6. Highest score per player
let scores = [
  { player: "Aman", score: 50 },
  { player: "Sara", score: 80 },
  { player: "Aman", score: 70 }
];
👉 Output:
{
  Aman: 70,
  Sara: 80
}
🔎 Hint: existence check + comparison*/
let scores = [
  { player: "Aman", score: 50 },
  { player: "Sara", score: 80 },
  { player: "Aman", score: 70 }
];
let highestScore = scores.reduce((acc, { player, score }) => {
  return {
    ...acc,
    [player]: acc[player] ? (score > acc[player] ? score : acc[player]) : score
  }
}, {})
console.log(highestScore)
/*
🔴 Level 4 — Deep update (Real-world)
Q7. Update nested city immutably
let profile = {
  user: {
    name: "Aman",
    address: {
      city: "Mumbai",
      zip: 400001
    }
  }
};
👉 Change city to "Pune" immutably.
🧠 Rules (important)
❌ No mutation
❌ No loops (for, forEach)
❌ No direct property assignment
✅ Functional methods only */
let profile = {
  user: {
    name: "Aman",
    address: {
      city: "Mumbai",
      zip: 400001
    }
  }
};

let updatedProfile = {
  ...profile,
  user: {
    ...profile.user,
    address: {
      ...profile.user.address,
      city: "Pune"
    }
  }
}
console.log(profile,updatedProfile)