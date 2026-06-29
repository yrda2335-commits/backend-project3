let counter = 0;

const button = document.getElementById("btn");
const resetButton = document.getElementById("reset");
const count = document.getElementById("count");

// زرار الزيادة
button.addEventListener("click", function () {
    counter++;
    count.textContent = counter;
});

// زرار الريست
resetButton.addEventListener("click", function () {
    counter = 0;
    count.textContent = counter;
});

// زرار تغيير اللون
const changeColorBtn = document.getElementById("changeColor");

changeColorBtn.addEventListener("click", function () {
    const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

    const randomIndex = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[randomIndex];
});
const decreaseButton = document.getElementById("decrease");

decreaseButton.addEventListener("click", function () {
    counter--;
    count.textContent = counter;
});
