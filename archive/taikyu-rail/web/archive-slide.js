const images = ["catch1.png", "catch2.png"];
let current = 0;
function move(delta) { current = (current + delta + images.length) % images.length; document.querySelector("#banner").src = images[current]; }
document.querySelector("#prev").addEventListener("click", () => move(-1));
document.querySelector("#next").addEventListener("click", () => move(1));
