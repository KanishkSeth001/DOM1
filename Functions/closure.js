// Closures and lexical scoping
// Closures -> The function that returns a function and that function which get returned will use any variable that should be present in the parent function is called the  closure .
function abcd(){
    let a = 12;
    return function(){
        console.log(a);
    }
}
abcd()();
// lexical scoping
function abcd(){
    let a = 12; // we can access a inside,but not outside the function , we cannot access b and c here .
    function defg(){
        let b = 13 ; // we can  access b inside  , but not outside  its scope
        function ghij(){
            let c =14 ;
        }
    }
}