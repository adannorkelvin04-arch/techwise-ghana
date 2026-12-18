
// MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// NEWSLETTER FORM VALIDATION
const newsletterForm = document.getElementById("newsletter-form");
const newsletterMessage = document.getElementById("newsletter-message");

newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("newsletter-email").value.trim();

    if (email === "" || !email.includes("@")) {
        newsletterMessage.textContent = "Please enter a valid email address.";
        return;
    }

    newsletterMessage.textContent =
        "Thank you for your interest in TechWise Ghana!";

    newsletterForm.reset();
});



// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contact-form");
const contactMessage = document.getElementById("contact-message");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            contactMessage.textContent =
                "Please complete all the fields.";
            return;
        }

        contactMessage.textContent =
            "Thank you, " + name +
            "! Your message has been validated successfully.";

        contactForm.reset();
    });
}
