// ========================================
// Mouse PANEL
// ========================================

document.addEventListener("click", (event) => {

    const mouseButton = event.target.closest("#mouseButton");
    const mousePanel = document.getElementById("mouse-panel");

    if (!mousePanel) return;


    // Start button clicked
    if (mouseButton) {

        event.stopPropagation();

        mousePanel.classList.toggle("open");

        return;
    }


    // mouse option clicked
    const mouseOption = event.target.closest(".mouse-option");

    if (mouseOption) {
        const oldmouse = localStorage.getItem("mouse");
        const mouse = mouseOption.dataset.mouse;

        console.log("Selected mouse:", mouse);
        localStorage.setItem("mouse", mouse);
        

        

        if (mouse === "classic") {
            document.body.classList.add("classic-mouse");
        }
        else if (mouse === "vista") {
            document.body.classList.add("vista-mouse");
        }
        else if (mouse === "christmas") {
            document.body.classList.add("christmas-mouse");
        }
        else if (mouse === "fortnite") {
            document.body.classList.add("fortnite-mouse");
        }
        else if (mouse === "halo") {
            document.body.classList.add("halo-mouse");
        }
        else if (mouse === "minecraft") {
            document.body.classList.add("minecraft-mouse");
        }
        else if (mouse === "winter") {
            document.body.classList.add("winter-mouse");
        }
        if(oldmouse !== mouse) {
            document.body.classList.remove(oldmouse+"-mouse");
        }
        return;
    }

    // Click anywhere outside the panel
    if (!mousePanel.contains(event.target)) {

        mousePanel.classList.remove("open");

    }

});