
/* TINKASHUB WEBSITE JAVASCRIPT */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// 2. CLOSE MENU WHEN A LINK IS CLICKED

const navLinks = document.querySelectorAll("nav ul a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 3. CONTACT FORM

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("visitor-name").value.trim();

    const email = document.getElementById("visitor-email").value.trim();

    const message = document.getElementById("visitor-message").value.trim();

    if (!name || !email || !message) {

        formStatus.textContent = "Please complete all fields.";

        return;

    }

    const subject = encodeURIComponent("Portfolio enquiry from " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const mailLink = "mailto:wisdom.tinkashub@gmail.com?subject="
        + subject + "&body=" + body;

    formStatus.textContent = "Opening your email application...";

    window.location.href = mailLink;

});


// 4. DYNAMIC COPYRIGHT YEAR

const copyright = document.querySelector(".copyright");

copyright.textContent =
    "© " + new Date().getFullYear() +
    " Wisdom Tinka. All Rights Reserved.";


// Automatically highlight the active navigation link
const pageSections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll('nav a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navigationLinks.forEach((link) => {
                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.4
});

pageSections.forEach((section) => {
    sectionObserver.observe(section);
});
