
/* =================================
   ANJAL DIGITAL SKILL
   WEBSITE JAVASCRIPT
================================= */


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();


    // VALIDATION

    if (!name || !phone || !email) {

        alert("Please fill in all details.");

        return;

    }


    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10 digit mobile number.");

        return;

    }


    // WHATSAPP MESSAGE

    const message =
        "Hello Anjal Digital Skill!\n\n" +
        "New Website Enquiry\n\n" +
        "Name: " + name + "\n" +
        "Contact Number: " + phone + "\n" +
        "Email ID: " + email + "\n\n" +
        "I am interested in learning digital skills.";


    // WHATSAPP NUMBER

    const whatsappNumber = "917096480052";


    // CREATE WHATSAPP URL

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);


    // OPEN WHATSAPP

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


// APPLY ANIMATION TO ELEMENTS

document.querySelectorAll(

    ".service-card, .about-box, .why-card, .contact-info, .contact-form-box"

).forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});
