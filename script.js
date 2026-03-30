document.addEventListener("DOMContentLoaded", () => {
    // Current Year for Footer
    document.getElementById("year").textContent = new Date().getFullYear();

    // Dark/Light Theme Toggle with LocalStorage
    const themeBtn = document.getElementById("theme-toggle");
    const root = document.documentElement;
    
    // Default to dark theme unless user selected light previously
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        root.setAttribute("data-theme", savedTheme);
    } else {
        // Since dark is our default in CSS and HTML dataset, we just ensure it's set
        root.setAttribute("data-theme", "dark");
    }

    themeBtn.addEventListener("click", () => {
        const currentTheme = root.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    });

    // Mobile Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    // Sticky Navbar styling on scroll
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.padding = "0.5rem 5%";
            header.style.boxShadow = "var(--shadow)";
        } else {
            header.style.padding = "1rem 5%";
            header.style.boxShadow = "none";
        }
    });

    // Contact Form Action
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector("button");
            const originalText = btn.textContent;
            btn.textContent = "Message Sent!";
            btn.style.backgroundColor = "#10b981"; // Success Green border/bg
            contactForm.reset();
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = ""; // revert
            }, 3000);
        });
    }

    // Scroll Fade-in Animation Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll(".fade-in-scroll").forEach(el => {
        fadeObserver.observe(el);
    });

    // Read More Expand/Collapse Logic
    document.querySelectorAll(".read-more-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            const expandedContent = this.nextElementSibling;
            
            if (expandedContent.classList.contains("show")) {
                expandedContent.classList.remove("show");
                this.textContent = "Read More";
            } else {
                expandedContent.classList.add("show");
                this.textContent = "Read Less";
            }
        });
    });
});
