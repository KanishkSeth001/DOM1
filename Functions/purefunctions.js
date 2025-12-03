// Pure vs impure functions
// Function that does not change the value of the outside variable is called pure function
let a = 12 ;
function pure(){  // This is pure as it does not the outside  value
    console.log(a);
}
pure();
// The function which change the value of the outside variable is called impure  function
function impure(){
    a++;
    console.log(a);
}
impure();
