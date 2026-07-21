/* ==========================================
   MediCare Plus - Main JavaScript
========================================== */

// ===========================
// Navbar Shadow on Scroll
// ===========================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("shadow");
    } else {
        navbar.classList.remove("shadow");
    }

});


// ===========================
// Smooth Scroll
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ===========================
// Scroll To Top Button
// ===========================

// Create Button

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);


// Style Button

topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#0d6efd";
topButton.style.color = "white";
topButton.style.fontSize = "22px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";
topButton.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";


// Show Button

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});


// Scroll To Top

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ===========================
// Fade-in Animation
// ===========================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

});

document.querySelectorAll(".card, section, img").forEach(el => {

    observer.observe(el);

});


// ===========================
// Counter Animation
// ===========================

const counters = document.querySelectorAll(".stats-box h2");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = Number(counter.innerText.replace(/\D/g, ""));

        let count = Number(counter.getAttribute("data-count")) || 0;

        const increment = Math.ceil(target / 80);

        if (count < target) {

            count += increment;

            counter.setAttribute("data-count", count);

            counter.innerText = count + (counter.innerText.includes("+") ? "+" : "");

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target + (counter.innerText.includes("+") ? "+" : "");

        }

    };

    updateCounter();

});


// ===========================
// Appointment Form Validation
// ===========================

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Your appointment request has been submitted successfully!");

        appointmentForm.reset();

    });

}


// ===========================
// Contact Form Validation
// ===========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been sent.");

        contactForm.reset();

    });

}


// ===========================
// Welcome Message
// ===========================

window.onload = function () {

    console.log("Welcome to MediCare Plus");

};