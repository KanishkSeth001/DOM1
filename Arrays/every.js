// some
// It return true or false according to the given  condition 
let arr = [10,30,32,90];
let any = arr.some(function(val){
    return val>85; // It returns true if any one of the element will satify the given condition 
})
console.log(any);

// Every
// It also return true or false if the elements in the array passes the condition
let eve = arr.every(function(val){
    return val>5;
})
console.log(eve);
// for getting true all the elements must  satifies the given condition