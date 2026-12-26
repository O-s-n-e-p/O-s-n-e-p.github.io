// Bottom Taskbar
class Taskbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        
            <div id="vista-taskbar">
                <button id="start-button">
                    <img src="./Archive_files/logo.png" alt="">
                </button>

                <div id="taskbar-programs">
                    <button id="mouseButton" class="taskbar-icon">
                        <img src="./images/main_100.ico" alt="">
                    </button>
                </div>
                
                <div id="taskbar-programs">
                    <button id="scheduleButton" class="taskbar-icon">
                        <img src="./Archive_files/schedule_icon.png" alt="">
                    </button>
                </div>

                <div id="taskbar-programs">
                    <a href="./wizchan/wizindex.html">
                        <button id="wizchan" class="taskbar-icon">
                            <img src="./images/wizhat.png" alt="">
                        </button>
                    </a>
                </div>

                <div id="taskbar-programs">
                    <a href="./inky/inky.html">
                        <button id="dot is" class="taskbar-icon">
                            <img src="./images/dotisfavcon.ico" alt="">
                        </button>
                    </a>
                </div>

                <div id="taskbar-programs">
                    <a href="./efields/efields.html">
                        <button id="efields" class="taskbar-icon">
                            <img src="./images/efieldsfavcon.png" alt="">
                        </button>
                    </a>
                </div>

                <div id="taskbar-programs">
                    <a href="./neets/neets.html">
                        <button id="neets" class="taskbar-icon">
                            <img src="./images/neetsfavcon.svg" alt="">
                        </button>
                    </a>
                </div>

                <div id="taskbar-programs">
                    <a href="https://www.youtube.com/@Osnp">
                        <button id="youtube" class="taskbar-icon">
                            <img src="./images/youtubefavcon.png" alt="">
                        </button>
                    </a>
                </div>

                <div id="taskbar-clock">
                    <div id="taskbar-time" class="red-glow">2:11 PM</div>
                </div>
            </div>
        
        
        
        
        `;
    }
}
customElements.define("task-bar", Taskbar);




// Sliding Text at top
class Slider extends HTMLElement {
    connectedCallback() {
        fetch("./Shared_btwn_pages_html/scrollingtext.html")
            .then(res => {
                if (!res.ok) {
                    throw new Error("First URL failed: " + res.status);
                }

                return res.text();
            })
            .catch(error => {
                console.warn(error.message);
                return fetch("/enclave/Shared_btwn_pages_html/scrollingtext.html")
                    .then(res => {
                        if (!res.ok) {
                            throw new Error("Fallback URL failed: " + res.status);
                        }

                        return res.text();
                    });
            })
            .then(html => {
                this.innerHTML = html;
            })
            .catch(error => {
                console.error("Could not load scrolling text:", error);
            });
    }
}
customElements.define("scrolling-text", Slider);




// Schedule
class Schedule extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        
            <div id="scheduleWindow" class="schedule-window">

                <div class="schedule-header">
                    <span>schedule.exe</span>

                    <button id="scheduleCloseButton" class="schedule-close">
                        ×
                    </button>
                </div>


                <div style="color: white;" class="schedule-content">
                    Literally fuck schedules.<br>
                    Having a schedule is a fucking miserable way to live your life.<br>
                    I prefer reminders much more.<br>
                    I do what I want, when I want, for however long I want.<br>
                    i dont need [insert soyjack] the gratification of ckecking things off a list JFL<br>
                    I dont want to ckeck my life off a god damn list.
                    jesus.
                    I do like 1 or 2 things a day max.
                    <br>
                    <br>
                    I can't belive i actually had a schedule at one point jesus I was a filthy man.
                </div>

            </div>






        `;
    }
}
customElements.define("schedule-text", Schedule);



// Wallpaper Panel
class WallpaperPanel extends HTMLElement {
    connectedCallback() {
        fetch("./Shared_btwn_pages_html/wallpaper_panel.html")
            .then(res => {
                if (!res.ok) {
                    throw new Error("First URL failed: " + res.status);
                }

                return res.text();
            })
            .catch(error => {
                console.warn(error.message);
                return fetch("/enclave/Shared_btwn_pages_html/wallpaper_panel.html")
                    .then(res => {
                        if (!res.ok) {
                            throw new Error("Fallback URL failed: " + res.status);
                        }

                        return res.text();
                    });
            })
            .then(html => {
                this.innerHTML = html;
            })
            .catch(error => {
                console.error("Could not load scrolling text:", error);
            });
    }
}
customElements.define("wallpaper-panel", WallpaperPanel);



// Mouse Panel
class MousePanel extends HTMLElement {
    connectedCallback() {
        fetch("./Shared_btwn_pages_html/mouse_panel.html")
            .then(res => {
                if (!res.ok) {
                    throw new Error("First URL failed: " + res.status);
                }

                return res.text();
            })
            .catch(error => {
                console.warn(error.message);
                return fetch("/enclave/Shared_btwn_pages_html/mouse_panel.html")
                    .then(res => {
                        if (!res.ok) {
                            throw new Error("Fallback URL failed: " + res.status);
                        }

                        return res.text();
                    });
            })
            .then(html => {
                this.innerHTML = html;
            })
            .catch(error => {
                console.error("Could not load scrolling text:", error);
            });
    }
}
customElements.define("mouse-panel", MousePanel);


//Button Bar on right side
class ButtonBar extends HTMLElement {
    connectedCallback() {
        fetch("./Shared_btwn_pages_html/buttonBar.html")
            .then(res => res.text())
            .then(html => this.innerHTML = html);
    }
}
customElements.define("button-bar", ButtonBar);






//Left GIF area
class LeftGifs extends HTMLElement {
    connectedCallback() {
        fetch("./Shared_btwn_pages_html/leftGifArea.html")
            .then(res => res.text())
            .then(html => this.innerHTML = html);
    }
}
customElements.define("leftgif-area", LeftGifs);