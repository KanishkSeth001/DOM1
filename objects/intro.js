// Objects
let obj = {    // Object 
    name : "kanishk",
    age : 18 ,
    collage : "vit"
};

console.log(obj.name);   // We can access any value of object by using (.)
console.log(obj.collage);
console.log(obj["age"]); // We can also access value of object using this way

let aa = "name";
// obj.aa; // this is wrong , aa would not convert into name and access the object value inside the object 
// If we want to do this we can use square brackets
console.log(obj[aa]);

// Key-value structure
let object = {
    name : "kanishk", // This is key-value structure 
}

// Note 
// An object can has number or boolean as a key