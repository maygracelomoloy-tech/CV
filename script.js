
// ==================================
// MAY GRACE LOMOLOY - CV WEBSITE
// JAVASCRIPT FUNCTIONALITIES
// ==================================


// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    if (navMenu.classList.contains("show")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");
        menuToggle.textContent = "☰";

    });

});


// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeToggle.textContent = "☀";

    } else {

        themeToggle.textContent = "☾";

    }

});


// DOWNLOAD CV / PRINT

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", function () {

    window.print();

});


// ANIMATED SKILL BARS

const skillCards = document.querySelectorAll(".skill-card");

const skillObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            const card = entry.target;
            const level = card.getAttribute("data-level");
            const progressBar = card.querySelector(".skill-line span");

            progressBar.style.width = level + "%";

            card.classList.add("animated");

            skillObserver.unobserve(card);

        }

    });

}, {
    threshold: 0.3
});


skillCards.forEach(function (card) {

    skillObserver.observe(card);

});


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

    anchor.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// CURRENT YEAR IN FOOTER

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        "© " + new Date().getFullYear() +
        " May Grace Lomoloy. All Rights Reserved.";

}
