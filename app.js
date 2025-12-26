let arr = [1, 2, 2, 6, 5, 3, 4, 5]
let set = new Set(arr)

// console.log("arr:", arr)
// console.log("set:", set)

let uniqueArr = [...set]
console.log("uniqueArr:", uniqueArr)

// METHODS

set.add(10)
set.add({name: "bilal"})
set.add([8, 1, 2])
console.log(set)

set.delete(5)
console.log(set)

// set.clear()
// console.log(set)

console.log(set.has(1))
console.log(set.size)

// SET IS UNORDERED AND UNIQUE

let map = new Map([["name", "kashif"], ["age", 13]])
console.log(map)

// PROBLEM USING OBJECTS IN JS
let myObj = new Object()
let a = new Object()
let b = new Object()

myObj[a] = "a";
myObj[b] = "b";
console.log(myObj) // a is completely overwritten by b

// SOLUITON
a = new Object()
b = new Object()

let myMap = new Map([[a, 'a'], [b, 'b']])
console.log(myMap) // Map keeps track of all key value pair entries!

// METHODS

myMap.set('c', 78)
console.log(myMap)

myMap.delete('c')
console.log(myMap)

console.log(myMap.has('c'))
console.log(myMap.size)