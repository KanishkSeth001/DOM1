// --- Your Selectors (all good) ---
let h1 = document.querySelector("h1");
let bt1 = document.querySelector("#bt1");
let bt2 = document.querySelector("#bt2");
let bt3 = document.querySelector("#bt3");
let bt4 = document.querySelector("#bt4");
let bt5 = document.querySelector("#bt5");
let bt6 = document.querySelector("#bt6");
let bt7 = document.querySelector("#bt7");
let bt8 = document.querySelector("#bt8");
let bt9 = document.querySelector("#bt9");
let bt0 = document.querySelector("#bt0");
let bta = document.querySelector("#bta");

// --- NEW Selectors (you need these) ---
let btEquals = document.querySelector("#btEquals");
let btClear = document.querySelector("#btClear");

// --- Variables (changed for new logic) ---
// We build numbers as strings, so '1' + '2' = '12'
let a = '0'; // The first number
let b = '';  // The second number
let c = null; // The operator
h1.textContent = '0'; // Start display at 0

// --- NEW Function to handle resets ---
function clearAll() {
    a = '0';
    b = '';
    c = null;
    h1.textContent = '0';
}

// --- NEW Function to handle number presses ---
// This stops us from repeating code 10 times!
function handleNumberClick(number) {
    if (c === null) { // We are still typing the FIRST number (a)
        if (a === '0') {
            a = number; // Replace '0'
        } else {
            a = a + number; // Append to 'a'
        }
        h1.textContent = a; // Show 'a'
    } else { // An operator has been pressed, so we type the SECOND number (b)
        if (b === '') {
            b = number; // Start 'b'
        } else {
            b = b + number; // Append to 'b'
        }
        h1.textContent = b; // Show 'b'
    }
}

// --- Number Button Listeners ---
// Now they just call our function
bt1.addEventListener("click", function() { handleNumberClick('1'); });
bt2.addEventListener("click", function() { handleNumberClick('2'); });
bt3.addEventListener("click", function() { handleNumberClick('3'); });
bt4.addEventListener("click", function() { handleNumberClick('4'); });
bt5.addEventListener("click", function() { handleNumberClick('5'); });
bt6.addEventListener("click", function() { handleNumberClick('6'); });
bt7.addEventListener("click", function() { handleNumberClick('7'); });
bt8.addEventListener("click", function() { handleNumberClick('8'); });
bt9.addEventListener("click", function() { handleNumberClick('9'); });
bt0.addEventListener("click", function() { handleNumberClick('0'); });

// --- Operator Button Listeners ---
bta.addEventListener("click", function() {
    // Only set operator if 'a' is a valid number
    if (a !== '') {
        c = "+";
        // You could update the display here, but it's
        // clearer to just wait for 'b' to be typed.
    }
});

btEquals.addEventListener("click", function() {
    // Only calculate if we have all three parts
    if (a !== '' && b !== '' && c === '+') {
        // Use parseFloat to turn strings '12' and '5' into numbers 12 and 5
        let result = parseFloat(a) + parseFloat(b);
        
        h1.textContent = result; // Show the result
        
        // This lets you start a new calculation with the result
        a = result.toString();
        b = '';
        c = null;
    }
});

btClear.addEventListener("click", function() {
    clearAll();
});