// ===============================
// PORTFOLIO WEBSITE JAVASCRIPT
// ===============================

// -------------------------------
// DARK / LIGHT MODE
// -------------------------------

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

const applyTheme = (theme) => {
    body.classList.toggle("dark-mode", theme === "dark");

    const icon = themeToggle?.querySelector("i");

    if (icon) {
        icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
};

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {
    applyTheme(savedTheme);
} else {
    applyTheme("light");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = body.classList.contains("dark-mode");
        const nextTheme = isDark ? "light" : "dark";

        applyTheme(nextTheme);
        localStorage.setItem("portfolio-theme", nextTheme);
    });
}

// -------------------------------
// SMOOTH SCROLLING
// -------------------------------

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

// -------------------------------
// HEADER SHADOW ON SCROLL
// -------------------------------

const header = document.querySelector(".header");

const updateHeaderShadow = () => {
    if (!header) {
        return;
    }

    header.style.boxShadow = window.scrollY > 30
        ? "0 10px 25px rgba(0,0,0,.15)"
        : "0 10px 30px rgba(0,0,0,.08)";
};

window.addEventListener("scroll", updateHeaderShadow);
updateHeaderShadow();

// -------------------------------
// MOBILE MENU TOGGLE
// -------------------------------

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

const closeMobileMenu = () => {
    if (!navLinks) {
        return;
    }

    navLinks.classList.remove("show-menu");
    navLinks.style.display = "";
    if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
    }
};

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("show-menu");
        navLinks.style.display = isOpen ? "flex" : "";
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        closeMobileMenu();
    }
});

// -------------------------------
// ACTIVE NAVIGATION HIGHLIGHTING
// -------------------------------

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

const setActiveNavLink = () => {
    let currentId = "home";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {
            currentId = section.getAttribute("id") || "home";
        }
    });

    navItems.forEach((link) => {
        const href = link.getAttribute("href");
        const isActive = href === `#${currentId}`;

        link.classList.toggle("active", isActive);
        link.style.color = isActive ? "#2563eb" : "";
        link.style.fontWeight = isActive ? "600" : "";
    });
};

window.addEventListener("scroll", setActiveNavLink);
setActiveNavLink();

// -------------------------------
// FADE-IN ON SCROLL
// -------------------------------

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .skill-card, .project-card, .contact-info"
);

revealElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const revealOnScroll = () => {
    const triggerPoint = window.innerHeight - 120;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerPoint) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// -------------------------------
// FLOATING PROFILE IMAGE
// -------------------------------

const profileImage = document.querySelector(".hero-image img");

if (profileImage) {
    let startTime = null;

    const animateProfile = (timestamp) => {
        if (!startTime) {
            startTime = timestamp;
        }

        const progress = (timestamp - startTime) / 1000;
        const offset = Math.sin(progress) * 8;
        const rotate = Math.sin(progress * 0.7) * 1.2;

        profileImage.style.transform = `translateY(${offset}px) rotate(${rotate}deg)`;
        requestAnimationFrame(animateProfile);
    };

    requestAnimationFrame(animateProfile);
}

// -------------------------------
// CURRENT YEAR IN FOOTER
// -------------------------------

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.innerHTML = `© ${new Date().getFullYear()} Sabahudin Shinwari. All Rights Reserved.`;
}

console.log("Portfolio Loaded Successfully 🚀");