// filter
// filter also  makes new array like map 
// In filter we return only  true or false 

let arr = [11,34,5,4,1,12];

// arr.filter(function(val){
//     return true ;   // If the return is true then  only the val  will go into the new array otherwise val will not go in the new arrat
// })

let newarr = arr.filter(function(val){
    if(val>4) return true ;
})
console.log(newarr); // this arr does not  contains undefined