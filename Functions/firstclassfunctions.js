// First class functions -> In this type of functions , we treat the functions as values 
// let abcd = function(){
    
// }
// We can store the values in  the variable , From above we also we see that we can also store functions in the  variable
// So this means that , the way we can pass values in functions, so in the same way we can pass the  functions (Jaha jaha value  likha sakta ho wha wha function bhi  likha sakta hai)

function abcd(val){
    console.log("I am abcd  function");
    val();  // Here we can val  as a function 
}

abcd(function(){  // Here we can send values,so we can also able to send function
     console.log("hello first class function") ;          
});  