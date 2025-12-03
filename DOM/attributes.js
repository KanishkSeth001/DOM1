
// let a =  document.querySelector("a");
// console.dir(a);
// a.href = "https://www.google.com";

// For doing the  above things we can also use set attributes and  get attributes

// setAttribute
// a.setAttribute("href","https://www.google.com"); // first we have to give which property we have to change and second what value we want to  give to it 

let img = document.querySelector("img");
img.setAttribute("src","https://images.unsplash.com/photo-1762410281376-dd08221e8cfe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=765");

//  getAttribute
let a = document.querySelector("a");
console.log(a.getAttribute("href"));

// removeAttribute
a.removeAttribute("href");
