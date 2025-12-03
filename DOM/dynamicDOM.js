// Create element
// append/prepend karo jaha bhi element chahiya waha

let h1 = document.createElement("h1"); // Here, first we create the element
h1.textContent = "hello DOM"; // Here , we add content to the h1 tag
document.querySelector("body").prepend(h1); // prepend start the element in the starting