// Highlight nav active link on scroll
const sections = document.querySelectorAll(".content-section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const top = window.scrollY;
        const offset = section.offsetTop - 120;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
        if (top >= offset && top < offset + height) {
            current = id;
        }
    });
    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Simple contact form message
const contactForm = document.getElementById("contactForm");
const formStatus = document.querySelector(".form-status");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        formStatus.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();
        setTimeout(() => { formStatus.textContent = ""; }, 4000);
    });
}
