const guestbookForm = document.getElementById("guestbook-form");
const guestbookEntries = document.getElementById("guestbook-entries");
const guestbookStatus = document.getElementById("guestbook-status");
const formStatus = document.getElementById("guestbook-form-status");

const guestbookApi = "/enclave/api/guestbook.php";

async function loadGuestbook() {
    guestbookStatus.textContent = "Loading guestbook entries...";
    guestbookEntries.replaceChildren();

    try {
        const response = await fetch(guestbookApi + "?action=list");
        console.log("Guestbook HTTP status:", response.status);
        if (!response.ok) {
            throw new Error("Could not load guestbook entries.");
        }

        const entries = await response.json();
        console.log("Guestbook entries:", entries);
        console.log("Guestbook entries length:", entries.length);

        if (entries.length === 0) {
            guestbookStatus.textContent = "No entries yet";
            return;
        }

        guestbookStatus.textContent = "";

        for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];

            const entryContainer = document.createElement("div");
            entryContainer.className = "guestbook-entry";

            const entryName = document.createElement("h3");
            entryName.textContent = entry.name;

            const entryDate = document.createElement("p");
            entryDate.className = "guestbook-date";
            entryDate.textContent = entry.created_at;

            const entryMessage = document.createElement("p");
            entryMessage.className = "guestbook-message";
            entryMessage.textContent = entry.message;

            entryContainer.appendChild(entryName);
            entryContainer.appendChild(entryDate);
            entryContainer.appendChild(entryMessage);

            guestbookEntries.appendChild(entryContainer);
        }
    } catch (error) {
        console.error("Guestbook loading error:", error);
        guestbookStatus.textContent =
            "Unable to load entries. Please try again later.";
    }
}

guestbookForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    formStatus.textContent = "Submitting...";
    const formData = new FormData(guestbookForm);

    try {
        const response = await fetch(guestbookApi, {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Submission failed.");
        }

        formStatus.textContent = "Your entry has been submitted!";
        guestbookForm.reset();

        await loadGuestbook();
    } catch (error) {
        formStatus.textContent =
            error.message || "Unable to submit your entry.";
    }
});

loadGuestbook();
