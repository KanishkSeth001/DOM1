// Functions
// We cannot start function name with number , special character  and symbols
// function dance(){                         // function statement 
//     console.log("Dance");
//     console.log("Dance");
//     console.log("Dance");
//     console.log("Dance");
//     console.log("Dance");

// }
// dance();
// console.log();
// dance();

// Another ways to make functions
// First create a variable and make the functions as the value of that variable 
// let fnc = function(){ // Here the variable name is the function name we do not have                    // to write the function name 
//       console.log("Hello function");
// } 
// // To call the function we use the variable name 
// fnc();
// When we save the function in variable it is called function expression

// Arrow functions
// let fnc = ()=>{    // We always save the arrow functions in the variables
//     console.log("hello function");
// }
// fnc();

// function dance(v1){
//     console.log(`${v1} is dancing`);
// }

// dance("a");
// dance("b");
// dance("c");

// add
// function add(a,b){   // here we give parameters
//     console.log(`${a+b} is the  sum of the given numbers`);
// }
// add(1,33);  // here we gives arguments 

// function add(a,b){
//     console.log(a,b);
// }
// add();  // we call add() without giving any arguments  
// so the function will give undefined undefined as when we only initialize the vaiable without giving any  values it will the result undefined


// function add(a,b){
//     console.log(a+b);
// }
// add();
// Here the function will give NaN because undefined + undefined is Not a  number 

// So to avoid this problem we use default parameters
// function add(a=0,b=0){
//     console.log(a,b);
// }
// add();

// When we have many arguments to give to the function , so we have to make many  parameters in the  function , So to avoid this we use  rest(...)
// If ... is in the function parameter space then it is rest operator 
// If ... is use in array and objects then it called spread  operator

// function abcd(...val){    // Here we use rest operator 
//     console.log(val);
// }
// abcd(1,2,3,4,5,6,7,8,9);
// We can also store some parameter in some parameter in variable and some in rest
// function print(a,b,c,...val){
//     console.log(a,b,c,val);
// }
// print(1,2,3,4,5,6,7,8,9);

// Return 
// function abcd(v){
//     return 12 + v ;
// }
// let val = abcd(24);
// console.log(val);

// First class functions -> In this type of functions , we treat the functions as values 
let abcd = function(){
    
}
// We can store the values in  the variable , From above we also we that  we can also store functions in the  variable
// So this means that , the way we can pass  values so in the same way we can pass the  functions (Jaha jaha value  likha sakta ho wha wha function bhi  likha sakta haoo)





