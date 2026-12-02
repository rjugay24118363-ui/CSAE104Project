
// ==========================================
// UNION CHRISTIAN COLLEGE - CAMPUS PORTAL
// JAVASCRIPT FUNCTIONALITIES
// ==========================================


// ==========================================
// 1. SPLASH SCREEN
// ==========================================

// SPLASH SCREEN
window.addEventListener("load", function () {

    const splash = document.querySelector("#splash");

    if (!splash) {
        console.log("Splash screen not found!");
        return;
    }

    setTimeout(function () {
        splash.classList.add("hide");
        document.body.classList.remove("splash-active");

        setTimeout(function () {
            splash.style.display = "none";
        }, 600);

    }, 2000);

});


// ==========================================
// 2. HEADER BUTTONS
// Create dark mode and mobile menu buttons
// ==========================================

const header = document.querySelector(".header");
const navbar = document.querySelector(".navbar");

const headerActions = document.createElement("div");
headerActions.className = "header-actions";

headerActions.innerHTML = `
    <button
        type="button"
        class="header-action-button"
        id="themeToggle"
        aria-label="Switch to dark theme"
        title="Toggle dark mode">
        ☾
    </button>

    <button
        type="button"
        class="header-action-button menu-toggle"
        id="menuToggle"
        aria-label="Open navigation"
        aria-expanded="false">
        ☰
    </button>
`;

header?.appendChild(headerActions);


// ==========================================
// 3. DARK MODE
// ==========================================

const themeToggle = document.querySelector("#themeToggle");

const savedTheme = localStorage.getItem("uccTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

function updateThemeButton() {
    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
}

updateThemeButton();

themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const currentTheme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";

    localStorage.setItem("uccTheme", currentTheme);

    updateThemeButton();
});


// ==========================================
// 4. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector("#menuToggle");

menuToggle?.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

navbar?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }
    });
});


// ==========================================
// 5. CAMPUS IMAGE CAROUSEL
// ==========================================

const slides = document.querySelectorAll(".carousel-slide");

const indicators = document.querySelectorAll(".carousel-indicator");

const previousButton = document.querySelector(".carousel-previous");

const nextButton = document.querySelector(".carousel-next");

const carousel = document.querySelector("#campusCarousel");

let currentSlide = 0;

let carouselTimer;

function showSlide(index) {
    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        const isActive = i === currentSlide;

        slide.classList.toggle("is-active", isActive);

        slide.setAttribute("aria-hidden", String(!isActive));
    });

    indicators.forEach((indicator, i) => {
        const isActive = i === currentSlide;

        indicator.classList.toggle("is-active", isActive);

        indicator.setAttribute("aria-pressed", String(isActive));
    });
}

function startCarousel() {
    clearInterval(carouselTimer);

    if (slides.length > 1) {
        carouselTimer = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }
}

previousButton?.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startCarousel();
});

nextButton?.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startCarousel();
});

indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
        showSlide(index);
        startCarousel();
    });
});

// Pause the carousel while the user interacts with it.
carousel?.addEventListener("mouseenter", () => {
    clearInterval(carouselTimer);
});

carousel?.addEventListener("mouseleave", startCarousel);

carousel?.addEventListener("focusin", () => {
    clearInterval(carouselTimer);
});

carousel?.addEventListener("focusout", startCarousel);

// Keyboard controls
carousel?.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") {
        showSlide(currentSlide + 1);
        startCarousel();
    }

    if (event.key === "ArrowLeft") {
        showSlide(currentSlide - 1);
        startCarousel();
    }
});

showSlide(0);
startCarousel();


// ==========================================
// 6. ANNOUNCEMENTS
// ==========================================

const noticeList = document.querySelector("#noticeList");

const searchInput = document.querySelector("#search");

const noticeForm = document.querySelector("#noticeForm");

const titleInput = document.querySelector("#title");

const messageInput = document.querySelector("#message");


// Default announcements
const defaultNotices = [
    {
        id: "notice-1",
        title: "Welcome to Union Christian College",
        message: "Welcome to the UCC Campus Portal! Stay updated with school announcements, academic information, and campus activities.",
        date: new Date().toISOString(),
        userCreated: false
    },
    {
        id: "notice-2",
        title: "Important Academic Reminder",
        message: "Students are encouraged to check their academic schedules and stay informed about important school activities.",
        date: new Date().toISOString(),
        userCreated: false
    },
    {
        id: "notice-3",
        title: "Campus Community Updates",
        message: "Visit the campus portal regularly to stay informed about upcoming events and announcements.",
        date: new Date().toISOString(),
        userCreated: false
    }
];


// Load saved announcements
function loadNotices() {
    try {
        const savedNotices = localStorage.getItem("uccAnnouncements");

        if (savedNotices) {
            const parsed = JSON.parse(savedNotices);

            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (error) {
        console.error("Unable to load announcements:", error);
    }

    return [...defaultNotices];
}

let notices = loadNotices();


// Save announcements
function saveNotices() {
    try {
        localStorage.setItem(
            "uccAnnouncements",
            JSON.stringify(notices)
        );
    } catch (error) {
        console.error("Unable to save announcements:", error);
    }
}


// Safely display user-submitted text
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, character => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}


// Format announcement date
function formatDate(date) {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date unavailable";
    }

    return parsedDate.toLocaleString();
}


// Display announcements
function displayNotices(searchText = "") {
    if (!noticeList) return;

    const searchValue = searchText.trim().toLowerCase();

    const filteredNotices = notices.filter(notice => {
        return (
            notice.title.toLowerCase().includes(searchValue) ||
            notice.message.toLowerCase().includes(searchValue)
        );
    });

    if (filteredNotices.length === 0) {
        noticeList.innerHTML = `
            <p class="empty-message">
                No announcements found.
            </p>
        `;

        return;
    }

    noticeList.innerHTML = filteredNotices.map(notice => `
        <article class="notice-card">

            <h3>${escapeHTML(notice.title)}</h3>

            <p>${escapeHTML(notice.message)}</p>

            <time class="notice-date">
                Posted: ${escapeHTML(formatDate(notice.date))}
            </time>

            ${notice.userCreated ? `
                <button
                    type="button"
                    class="delete-notice"
                    data-id="${escapeHTML(notice.id)}">
                    Delete Notice
                </button>
            ` : ""}

        </article>
    `).join("");
}


// Show initial announcements
displayNotices();


// ==========================================
// 7. SEARCH ANNOUNCEMENTS
// ==========================================

searchInput?.addEventListener("input", () => {
    displayNotices(searchInput.value);
});


// ==========================================
// 8. POST NEW ANNOUNCEMENT
// ==========================================

noticeForm?.addEventListener("submit", event => {
    event.preventDefault();

    const title = titleInput.value.trim();

    const message = messageInput.value.trim();

    if (title === "" || message === "") {
        return;
    }

    const newNotice = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: title,
        message: message,
        date: new Date().toISOString(),
        userCreated: true
    };

    notices.unshift(newNotice);

    saveNotices();

    displayNotices(searchInput?.value || "");

    noticeForm.reset();

    showFeedback("Announcement posted successfully!");
});


// ==========================================
// 9. DELETE ANNOUNCEMENT
// ==========================================

noticeList?.addEventListener("click", event => {
    const deleteButton = event.target.closest(".delete-notice");

    if (!deleteButton) return;

    const noticeId = deleteButton.dataset.id;

    notices = notices.filter(notice => {
        return notice.id !== noticeId;
    });

    saveNotices();

    displayNotices(searchInput?.value || "");

    showFeedback("Announcement deleted.");
});


// ==========================================
// 10. FORM FEEDBACK MESSAGE
// ==========================================

function showFeedback(message) {
    let feedback = document.querySelector("#formFeedback");

    if (!feedback && noticeForm) {
        feedback = document.createElement("p");

        feedback.id = "formFeedback";

        feedback.className = "form-feedback";

        feedback.setAttribute("role", "status");

        noticeForm.insertAdjacentElement("afterend", feedback);
    }

    if (feedback) {
        feedback.textContent = message;
    }
}


// ==========================================
// 11. LOGIN WINDOW
// Demonstration only - no real authentication
// ==========================================

// Create login dialog
const loginDialog = document.createElement("dialog");

loginDialog.className = "login-dialog";

loginDialog.id = "loginDialog";

loginDialog.innerHTML = `
    <h2>UCC Campus Portal</h2>

    <p>Welcome! Enter your details to access the demonstration login.</p>

    <form id="loginForm">

        <label for="loginEmail">Email Address</label>

        <input
            type="email"
            id="loginEmail"
            placeholder="Enter your email"
            required
        >

        <label for="loginPassword">Password</label>

        <input
            type="password"
            id="loginPassword"
            placeholder="Enter your password"
            required
        >

        <button type="submit">Log In</button>

        <button
            type="button"
            class="close-login"
            id="closeLogin">
            Close
        </button>

        <p
            id="loginFeedback"
            class="login-feedback"
            role="status">
        </p>

    </form>
`;

document.body.appendChild(loginDialog);


// Open login window
const loginLink = document.querySelector("#loginLink");

loginLink?.addEventListener("click", event => {
    event.preventDefault();

    loginDialog.showModal();
});


// Close login window
document.querySelector("#closeLogin")?.addEventListener("click", () => {
    loginDialog.close();
});


// Demonstration login form
const loginForm = document.querySelector("#loginForm");

loginForm?.addEventListener("submit", event => {
    event.preventDefault();

    const feedback = document.querySelector("#loginFeedback");

    feedback.textContent =
        "This is a demonstration only. A secure server-side login system is required for real accounts.";
});


// Close dialog by clicking outside it
loginDialog.addEventListener("click", event => {
    if (event.target === loginDialog) {
        loginDialog.close();
    }
});


// ==========================================
// 12. INITIALIZE WEBSITE
// ==========================================

console.log("UCC Campus Portal JavaScript loaded successfully!");
