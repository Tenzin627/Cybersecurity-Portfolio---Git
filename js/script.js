/**
 * Cybersecurity Portfolio
 * Client-side behavior
 */

document.addEventListener("DOMContentLoaded", () => {
    setYear();
    setupMobileNav();
    setupSmoothScroll();
    setupThemeToggle();
    setupProjectFilter();
    setupContactForm();
});


// Footer year

function setYear() {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}


// Mobile navigation

function setupMobileNav() {
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    if (!navToggle || !navLinks) return;

    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("is-open");

        navToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("is-open");

            navToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        });
    });
}


// Smooth scrolling

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });
}


// Theme toggle

function setupThemeToggle() {
    const toggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");
    const body = document.body;

    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem("theme");

    const theme =
        savedTheme === "light" || savedTheme === "dark"
            ? savedTheme
            : "dark";

    applyTheme(theme);

    toggleBtn.addEventListener("click", () => {

        const currentTheme =
            body.getAttribute("data-theme");

        const nextTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        applyTheme(nextTheme);

        localStorage.setItem(
            "theme",
            nextTheme
        );

    });


    function applyTheme(theme) {

        const isDark = theme === "dark";

        body.setAttribute(
            "data-theme",
            theme
        );

        if (themeIcon) {
            themeIcon.textContent =
                isDark ? "\u263D" : "\u2600";
        }

        if (themeLabel) {
            themeLabel.textContent =
                isDark ? "Dark" : "Light";
        }

        toggleBtn.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light theme"
                : "Switch to dark theme"
        );

    }
}


// Project filtering

function setupProjectFilter() {
    const filterBar =
        document.getElementById("filterBar");

    const projectGrid =
        document.getElementById("projectGrid");

    if (!filterBar || !projectGrid) {
        return;
    }

    const filterButtons =
        filterBar.querySelectorAll(".filter-btn");

    const projectCards =
        projectGrid.querySelectorAll(".project-card");


    filterBar.addEventListener("click", (event) => {

        const button =
            event.target.closest(".filter-btn");

        if (!button) {
            return;
        }

        const selectedFilter =
            button.dataset.filter;


        filterButtons.forEach((btn) => {

            const isActive =
                btn === button;

            btn.classList.toggle(
                "is-active",
                isActive
            );

            btn.setAttribute(
                "aria-selected",
                String(isActive)
            );

        });


        projectCards.forEach((card) => {

            const matches =
                selectedFilter === "all" ||
                card.dataset.category === selectedFilter;

            card.classList.toggle(
                "is-hidden",
                !matches
            );

        });

    });
}


// Contact form

function setupContactForm() {
    const form =
        document.getElementById("contactForm");

    if (!form) {
        return;
    }

    const nameInput =
        document.getElementById("name");

    const emailInput =
        document.getElementById("email");

    const messageInput =
        document.getElementById("message");

    const formStatus =
        document.getElementById("formStatus");


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    form.addEventListener("submit", (event) => {

        event.preventDefault();


        if (!validateForm()) {
            return;
        }


        const name =
            nameInput.value.trim();

        const email =
            emailInput.value.trim();

        const message =
            messageInput.value.trim();


        const subject =
            encodeURIComponent(
                "Cybersecurity Portfolio Contact"
            );


        const body =
            encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`
            );


        window.location.href =
            `mailto:fnutengyal@gmail.com?subject=${subject}&body=${body}`;

    });


    function validateForm() {

        let isValid = true;


        isValid =
            validateField(
                nameInput,
                "nameError",
                nameInput.value.trim().length > 0,
                "Please enter your name."
            ) && isValid;


        isValid =
            validateField(
                emailInput,
                "emailError",
                emailPattern.test(
                    emailInput.value.trim()
                ),
                "Please enter a valid email address."
            ) && isValid;


        isValid =
            validateField(
                messageInput,
                "messageError",
                messageInput.value.trim().length > 0,
                "Please enter a message."
            ) && isValid;


        return isValid;
    }


    function validateField(
        input,
        errorId,
        condition,
        errorMessage
    ) {

        const error =
            document.getElementById(errorId);

        const row =
            input.closest(".form-row");


        if (condition) {

            row.classList.remove(
                "has-error"
            );

            error.textContent = "";

            return true;
        }


        row.classList.add(
            "has-error"
        );

        error.textContent =
            errorMessage;

        return false;
    }

}