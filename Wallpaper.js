// LOADING WALLPAPER
const savedWallpaper = localStorage.getItem("wallpaper");

if (savedWallpaper) {
    console.log("yes in wallpaper.js");
    document.body.classList.add(savedWallpaper.toLowerCase() + "-wallpaper");
}
else {
    console.log("no in wallpaper.js");
    localStorage.setItem("wallpaper", "classic");
    document.body.classList.add("classic-wallpaper");
}
