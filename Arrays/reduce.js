// reduce
// When we want a single  value after perform sevral actions on ann array then we use reduce 

let arr = [11,34,5,4,1,12];
let ans = arr.reduce(function(accumulator,val){  // accumulator is the variable that remember its values after very function run
    return accumulator + val;
},0); // Here , we give the initial value  to accumulator
console.log(ans);
