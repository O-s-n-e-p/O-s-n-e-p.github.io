// ========================================
// Wallpaper PANEL
// ========================================

document.addEventListener("click", (event) => {

    const startButton = event.target.closest("#start-button");
    const wallpaperPanel = document.getElementById("wallpaper-panel");

    if (!wallpaperPanel) return;


    // Start button clicked
    if (startButton) {

        event.stopPropagation();

        wallpaperPanel.classList.toggle("open");

        return;
    }


    // wallpaper option clicked
    const wallpaperOption = event.target.closest(".wallpaper-option");

    if (wallpaperOption) {
        const oldWallpaper = localStorage.getItem("wallpaper");
        const wallpaper = wallpaperOption.dataset.wallpaper;

        console.log("Selected wallpaper:", wallpaper);
        localStorage.setItem("wallpaper", wallpaper);
        

        

        if (wallpaper === "classic") {
            document.body.classList.add("classic-wallpaper");
        }
        else if (wallpaper === "vista") {
            document.body.classList.add("vista-wallpaper");
        }
        if(oldWallpaper !== wallpaper) {
            document.body.classList.remove(oldWallpaper+"-wallpaper");
        }
        return;
    }

    // Click anywhere outside the panel
    if (!wallpaperPanel.contains(event.target)) {

        wallpaperPanel.classList.remove("open");

    }

});



// CLOCK TIME
function updateTaskbarClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("en-US", {
        timeZone: "America/New_York",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });

    const date = now.toLocaleDateString("en-US", {
        timeZone: "America/New_York",
        month: "numeric",
        day: "numeric",
        
    }) + "/2014";

    document.getElementById("taskbar-time").textContent = time + "\u00A0\u00A0 | \u00A0\u00A0" + date;
}

updateTaskbarClock();

setInterval(updateTaskbarClock, 1000);