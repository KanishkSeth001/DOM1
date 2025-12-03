//  Hoisting differences between declaration and expressions
// Hoisting -> We can call the  function before its declaration 

abcd();
function abcd(){  // Function statement
    console.log("Hoisting with function ");
}

x();  
let x = function(){  // Function expression
    console.log("hoisting");
}
// So , Hoisting only  works in function statements , not works in function expressions 