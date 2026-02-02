// A Set is a built-in object that stores unique values of any type.
const mySet = new Set();

// Stores Only Unique Values, Duplicate values are automatically ignored.
const s = new Set([1, 2, 2, 3]);
console.log(s); // Set {1, 2, 3}

// Maintains Insertion Order
const staff = new Set();
staff.add("Manager");
staff.add("Developer");
staff.add("Designer");
staff.add("Developer"); // Duplicate, will be ignored

console.log(staff); // Set {'Manager', 'Developer', 'Designer'}

// Check if a value exists
console.log(staff.has("Manager")); // true
console.log(staff.has("Intern")); // false

// Can Store Any Data Type
const sx = new Set();
sx.add(10);
sx.add("hello");
sx.add({name: "Nayem"});

console.log(sx); // Set {10, 'hello', {name: 'Nayem'}}

// Objects Are Compared by Reference, Not Value
const sa = new Set();
sa.add({a:1});
sa.add({a:1});
console.log(sa.size); // 2 (different references)

// Main Methods You Must Know
/**
 * add(value)
 * delete(value)
 * has(value)
 * clear()
 * size
 */

// Looping Through a Set
const ss = new Set([1,2,3]);

for (const val of ss) {
  console.log(val);
}

// Convert Between Array ↔ Set
const nums = [1,2,2,3,4,4];
const unique = [...new Set(nums)];
console.log(unique); // [1,2,3,4]



// Real-World Use Cases

// 1. Removing Duplicates from an Array
const emails = ["a@mail.com", "b@mail.com", "a@mail.com"];
const uniqueEmails = [...new Set(emails)];

// Fast Existence Checking (Better than Array.includes)
const blockedUsers = new Set([101, 102, 103]);

if (blockedUsers.has(userId)) {
  console.log("Access denied");
} // Set.has() is O(1) on average, faster than Array.includes().

// 3. Track Unique Visitors / IDs
const visitors = new Set();

function registerVisit(userId) {
  visitors.add(userId);
}

console.log(visitors.size); // total unique visitors


/** When NOT to Use Set
 * Need key → value pairs = Map or Object
 * Need indexed access = Array
 * Need duplicates = Array
 */