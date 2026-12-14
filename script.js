const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const counterLabel = document.getElementById("counter");
 let counter = 0;
 document.getElementById("increaseBtn").onclick = function() {
counter++;
counterLabel.textContent = counter;

 };
 document.getElementById("decreaseBtn").onclick = function() {
counter--;
counterLabel.textContent = counter;

 };
 document.getElementById("resetBtn").onclick = function() {
counter = 0;
counterLabel.textContent = counter;
 };

