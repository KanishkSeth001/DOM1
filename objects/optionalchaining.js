
// optional chaining , computed properties 

 let obj = {
    name : "kanishk",
    age : 18 ,
    email : "test@test.com",
    addresss : {
        city : "saharanpur",
    },
};

// optional chaining
console.log(obj?.address?.city); // If the any of the key does not available it gives undefined instead of giving Error

//computed properties
let role =  "admin";
let obj1 = {
    name : "kanishk",
    age : 18 ,
    email : "test@test.com",
    addresss : {
        city : "saharanpur",
    },
    [role] : "abcd",
};
console.log(obj1);
