// deep copy
 let obj = {
    name : "kanishk",
    age : 18 ,
    email : "test@test.com",
    address : {
        city : "saharanpur",
    },
};
// When an object is a nested object and it is copied then the nested objects start passing refrences due to which any  change made in the copied object reflects in the original nested object 
let obj1 = {...obj};
console.log(obj1);
// obj1.address.city = "delhi"; // The change made in the copied object also shows in the original object 
// console.log(obj1);
// console.log(obj);

// To solve this we use deep clone
let obj2 = JSON.parse(JSON.stringify(obj)) ; // First the object is converted into string and then we parse  it so that it comes in its real form
console.log(obj2);  // This is the exact copy  of the object

obj2.address.city = "delhi";
console.log(obj2); // This does not make changes in the original object 
console.log(obj);