// forin loop
let obj = {
    name : "kanishk",
    age : 18 ,
    email : "test@test.com",
};

for(let key in obj){
    console.log(key); // Gives the  keys present in the object
}

// for(let key in obj){
//     console.log(obj.key); // But  we cannot access values by using this way because here , key is the variable so to access it we use square parameters
// }

for(let key in obj){
    console.log(obj[key]); 
}
