
// Destructuring and spread  operator

// Destructuring
let arr = [1,2,3,4,5];
let [a,b,,c] = arr;
console.log(a);
console.log(b);
console.log(c);

// Spread operator 
let arr2 = arr ; // arr2  is not the  copy of  arr , but actually the arr2 is the refrence to arr , means any changes make in arr2 will refelect in arr.

// Now, to copy the  array  we use spread  operator
let arr3 = [...arr]; // Any changes made in arr3 does not reflect in arr.
console.log(arr3); 
