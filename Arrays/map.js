// Note
// map() , filter() , reduce() , forEach , sort  all this will accept a function 

// forEach loop
// forEach loop runs for every value  present in the array and perform  the tasks for each value 
let arr = [11,34,545,4,1,12];

arr.forEach(function(val){
    console.log(val);   // foreach does not have return statement as it now return any type of element
})

// map -> map sirf tab use karna hai jab apko ek  naya array banana hai  pichle array ke data ke basis par.
// map dikhte hi  saath  maan mein ek  blank array bana liya karo
let newarr = arr.map(function(val){
    return 12;   // return statement is necessary in map as if we do not write return statement the  new array  will contain undefined
})
console.log(newarr);

let arr2 = arr.map(function(val){
    if(val>10) return val ;
})
console.log(arr2); 
// Also the size of array that we get form  map has same size as the  given array
