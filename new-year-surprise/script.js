
/* =========================
   PASSWORD SETTINGS
========================= */

// Tukar password dekat sini
const correctPassword = "2027";

let enteredPassword = "";

function pressKey(number) {

    if (enteredPassword.length >= 4) return;

    enteredPassword += number;

    updatePasswordDisplay();

    if (enteredPassword.length === 4) {

        setTimeout(checkPassword, 400);

    }

}

function deleteKey() {

    enteredPassword = enteredPassword.slice(0, -1);

    updatePasswordDisplay();

}

function updatePasswordDisplay() {

    const display = document.querySelectorAll(
        "#passwordDisplay span"
    );

    display.forEach((item, index) => {

        if (index < enteredPassword.length) {

            item.textContent = "♥";
            item.classList.add("filled");

        } else {

            item.textContent = "♡";
            item.classList.remove("filled");

        }

    });

}

function checkPassword() {

    const error = document.getElementById("errorMessage");

    if (enteredPassword === correctPassword) {

        error.textContent = "";

        showPage("welcomePage");

    } else {

        error.textContent = "Password salah, cuba lagi ya ♡";

        enteredPassword = "";

        updatePasswordDisplay();

    }

}


/* =========================
   PAGE NAVIGATION
========================= */

const pages = [
    "message1",
    "message2",
    "message3",
    "message4",
    "finalPage"
];

let currentPage = 0;

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.remove("active");

    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active");

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function nextPage() {

    if (currentPage < pages.length - 1) {

        currentPage++;

        showPage(pages[currentPage]);

    }

}


/* =========================
   REPLAY
========================= */

function replay() {

    currentPage = 0;

    enteredPassword = "";

    updatePasswordDisplay();

    showPage("loginPage");

}


/* =========================
   FLOATING DECORATIONS
========================= */

const decorations = [
    "♡",
    "♥",
    "✨",
    "🎀",
    "⭐",
    "💛"
];

function createDecorations() {

    const container = document.getElementById("decor");

    for (let i = 0; i < 30; i++) {

        const item = document.createElement("span");

        item.classList.add("floating");

        item.textContent =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        item.style.left = Math.random() * 100 + "%";

        item.style.fontSize =
            (12 + Math.random() * 18) + "px";

        item.style.animationDuration =
            (8 + Math.random() * 15) + "s";

        item.style.animationDelay =
            (-Math.random() * 20) + "s";

        container.appendChild(item);

    }

}

createDecorations();
