// Object.keys
 let obj = {
    name : "kanishk",
    age : 18 ,
    email : "test@test.com",
};

console.log(Object.keys(obj)); // Makes an array that contains all keys of object

console.log(Object.entries(obj)); // Makes array of array that contains key-values 
let obj2 = {...obj};
console.log(obj2);  // Using spread operator in copying the array

// We can also use Object.assign to copy  the object
let obj3 = Object.assign({},obj);
console.log(obj3);
let obj4 = Object.assign({price : 23231},obj); //This adds an extra key-value pair
console.log(obj4);