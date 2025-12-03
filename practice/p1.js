

// function runTwice(fun){
//     fun();
//     fun();
// }
// runTwice(function (){
//     console.log("Hello");
// })

// let global = 0;
// function impure(a){
//     global++;
//     console.log(a+global);
// }
// impure(2);
// impure(2);


// function abcd({name,age}){
//     console.log(name);
//     console.log(age);
// }

// abcd({
//     name : "kk",
//     age : 18 ,
// })

// this keyword
// this is dynamic keyword 
// console.log(this);
// let obj = {
//     name : "harsh",
//     fnc : function(){
//         // console.log(this); // Here this represents the object itself
//         fnc2 : ()=>{
//             console.log(this);
//         }
//         fnc2();
//     }
//     // fnc2 : ()=>{
//     //     console.log(this); // arrow function this ki value parent se leta hai 
//     // }
// }
// obj.fnc();
// // obj.fnc2();

// let arr = [1,2,3,4,5,6];
// let newarr = arr.map(function (val){
//     return val*val;
// })
// console.log(newarr);


// let arr = [1,2,3,4,5,6,7,8,9];
// let newarr = arr.filter(function (val){
//     return val%2 === 0;
// })
// console.log(newarr);

// let salary = [1000,2000,3000];
// let total = salary.reduce(function(acc,val){
//     return acc+val;
// },0);
// console.log(total);

// let names = ["a","b","c","d","f","c"];
// let x =names.some(function(val){
//     return val === "c" ;
// })
// console.log(x);

// let obj = {
//     name : "kk",
//     age : 27 ,
//     email : "abc@gmail.com",
// };
// Object.freeze(obj);  // We cannot make changes or add values to the object 
// obj.age = 44 ;
// console.log(obj.age);
// Object.seal(obj); // We can change values but  we cannot add new values 

let obj = {
    user : {
        name : "kk",
        address : {
            city : "saharanpur",
        },
    },
};
let {city} = obj.user.address;
console.log(city);



