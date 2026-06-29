let counter = 0;

const button = document.getElementById("btn");
const count = document.getElementById("count");

button.addEventListener("click", function () {
    counter++;
    count.textContent = counter;
});