// Arrays in javascript
// let arr = [1,2,3,4,5,6];
// console.log(arr);  // This simply print  the array 
// console.log(arr[5]);
// console.log(arr[7]); // If we try to access the element that is out  of index then we get undefined 

// let arr = new Array(); // We can also make array in this way

//  Array Methods
let arr = [1,2,3,4,5,6];
arr.push(700);  // push()
console.log(arr);

arr.pop();  // pop remove the value from the end
console.log(arr);  // pop()

arr.shift(); // Shift remove the value from the front 
console.log(arr);

arr.unshift(0);
console.log(arr); // unshift add the value in the front 

arr.splice(2,1); // In splice the first parameter takes the index from where we have to remove the value and the second parameter take number of element we want to remove from that index 
console.log(arr);

let newarr = arr.slice(0,3);  // slice does make changes in the given array , but it returns a new array that contain the element from the index we mentioned in the slice  function
console.log(newarr);

let a = [9,8,7,6,5,4,3,2,1];
a.reverse(); // reversre() reverses the given array
console.log(a); 

let b = [9,8,77,6,15,24,336,62,1];
// The sort() accepts a function
let sr = b.sort(function(a,b){
    return a-b;  // If we write a-b then we get  array in ascending order and if we write b-a then we get array in descending order
})
console.log(sr);



