// ===== 1. MOBILE MENU =====
// When the menu button is clicked, add or remove the class "open" on the nav.
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// Close the menu after a link is tapped
const links = document.querySelectorAll("#nav-links a");
links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
    });
});

// ===== 2. OPEN NOW / CLOSED MESSAGE =====
// Reads the current day and time and shows if the gym is open.
const now = new Date();
const day = now.getDay();                           // 0 = Sunday ... 6 = Saturday
const time = now.getHours() + now.getMinutes() / 60; // e.g. 5:30 AM = 5.5

let isOpen = false;
if (day === 0) {
    isOpen = time >= 6 && time < 10;                 // Sunday
} else if (day === 6) {
    isOpen = time >= 5.5 && time < 22;               // Saturday
} else {
    isOpen = (time >= 5.5 && time < 12) || (time >= 16 && time < 22); // Mon-Fri
}

const status = document.getElementById("open-status");
if (isOpen) {
    status.textContent = "We are open right now. Walk in!";
} else {
    status.textContent = "We are closed right now. See our timings below.";
}

// ===== 3. BOOKING FORM -> WHATSAPP =====
// Builds a message from the form and opens WhatsApp with it.
const form = document.getElementById("booking-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading

    const name = document.getElementById("name").value;
    const goal = document.getElementById("goal").value;
    const slot = document.getElementById("time").value;

    const message = "Hi, I am " + name + ". I want to book a session for " +
                    goal + " in the " + slot + ".";

    const url = "https://wa.me/919207931453?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
});
