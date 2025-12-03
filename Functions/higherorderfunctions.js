// Higher order functions -> The Functions which can return a function or can accept function in its parameters are known as higher order functions
// function abcd(val){  // This is a higher order function 
    
// }
// abcd(function(){
    
// });
// OR
function abcd(){           // This is also a higher order function 
    return function(){
        console.log("Hello Function");
    }
}
abcd()();  // Here the first  bracket is for calling abcd and the second  one is for  calling the (return function) , if we does not put the second bracket the (return function) does not executes