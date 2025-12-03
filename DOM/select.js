// DOM - Document object model
// dom manipulation
// For dom manipulation we have to  learn 1)how to select element from html
// 2) changing text
// 3) changing html
// 4) changing css
// 5) Attributes
// 6) event listeners

// Selecting elements : getElementById,
// getElementByClassName , querySelector,querySelectorAll

// getElementByID (for id)
let abcd = document.getElementById("abcd"); // Here we can select the element by their id
console.dir(abcd); // For showing  internal properties of the node we use console.dir
console.log(abcd); // For getting tags we use console.log()

// getElementsByClassName (for class)
let x = document.getElementsByClassName("aaa");
console.log(x);

// querySelecter
let y = document.querySelector("h1");  // It selects the first element
console.dir(y);

let z = document.querySelectorAll("h1");
console.dir(z);  // It gives the node list 

// getElementById -> in this we can select only id
// querySeletor -> this is multi purpose , we can select id,tag,class,attributes,etc.
// getElementsByClassName actually return html collection list (looks very very similar to array but it is not array).

