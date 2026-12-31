
document.addEventListener("DOMContentLoaded", function () {
    var menuButton = document.getElementById("mobileNavToggle");
    var navigationMenu = document.getElementById("navigationMenu");

    if (!menuButton || !navigationMenu) {
        return;
    }

    menuButton.addEventListener("click", function () {
        var menuIsOpen = navigationMenu.classList.contains(
            "mobile-nav-visible"
        );

        if (menuIsOpen) {
            navigationMenu.classList.remove("mobile-nav-visible");
            menuButton.setAttribute("aria-expanded", "false");
        } else {
            navigationMenu.classList.add("mobile-nav-visible");
            menuButton.setAttribute("aria-expanded", "true");
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 700) {
            navigationMenu.classList.remove("mobile-nav-visible");
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
});
