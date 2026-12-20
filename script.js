
// Welcome message
console.log("Welcome to CYBERCORE!");

// Check whether the website is loaded
document.addEventListener("DOMContentLoaded", function() {
    console.log("CYBERCORE website is ready!");
});

// CYBERCORE WEBSITE JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation
    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen =
            navLinks.classList.contains("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuToggle.innerHTML = isOpen ? "✕" : "☰";

    });

    // Close menu after clicking a link
    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.innerHTML = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

    // Contact Form
    const contactForm =
        document.querySelector(".contact-form");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert(
            "Thank you for connecting with CYBERCORE!"
        );

        contactForm.reset();

    });

    console.log("CYBERCORE website is ready!");

});
