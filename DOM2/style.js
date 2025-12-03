let btn = document.querySelector("#btn");
let box = document.querySelector("#d1");

// btn.addEventListener("click",function(){
//     let c1 = Math.floor(Math.random()*256);
//     let c2 = Math.floor(Math.random()*256);
//     let c3 = Math.floor(Math.random()*256);

//     box.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
// })

// let arr = ['a','b','c','d','e','f'];
// let a = Math.floor(Math.random()*arr.length);
// console.log(arr[a]);

let arr = [            // Array of Objects 
    {
        team : "CSK",
        primary : "yellow",
        secondary : "blue"
    },
    {
        team : "RCB",
        primary : "red",
        secondary : "green"
    },
    {
        team : "MI",
        primary : "blue",
        secondary : "gold"
    },
    {
        team : "KKR",
        primary : "purple",
        secondary : "gold"
    }
]

let h1 = document.querySelector("h1");
let body = document.querySelector("body");
btn.addEventListener("click",function(){
    let a = Math.floor(Math.random()*arr.length);
    h1.innerText = arr[a].team;
    box.style.backgroundColor = arr[a].primary;
    body.style.backgroundColor = arr[a].secondary;
})
console.log(arr[a]);