

let counter = document.getElementById("counter");
let incrementBtn = document.getElementById("incrementBtn");
let decrementBtn = document.getElementById("decrementBtn");
let resetBtn = document.getElementById("resetBtn");


let count = 0;

// updating count

function updateCounter () {
    counter.textContent = count;
}

// Incrementing count

incrementBtn.addEventListener("click",() => {
    count++;
    updateCounter();
});


// for decrement count
decrementBtn.addEventListener("click", () => {
    count--;
    updateCounter();
});


// for reset
resetBtn.addEventListener("click", () => {
    count = 0;
    updateCounter();
});