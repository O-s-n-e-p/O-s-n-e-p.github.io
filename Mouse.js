// LOADING MOUSE
const savedMouse = localStorage.getItem("mouse");

if (savedMouse) {
    console.log("yes in mouse.js");
    document.body.classList.add(savedMouse.toLowerCase() + "-mouse");
}
else {
    console.log("no in mouse.js");
    localStorage.setItem("mouse", "classic");
    document.body.classList.add("classic-mouse");
}