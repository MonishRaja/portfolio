
// =================================
// MONISH RAJA - PORTFOLIO JAVASCRIPT
// =================================


// PORTFOLIO TAB NAVIGATION

const tabButtons = document.querySelectorAll("[data-tab]");
const tabContents = document.querySelectorAll(".tab-content");

function activateTab(tabName) {

    // Hide all tab contents
    tabContents.forEach(content => {
        content.classList.remove("active");
    });

    // Remove active status from tab buttons
    document.querySelectorAll(".tab-btn").forEach(button => {
        button.classList.remove("active");
    });

    // Show selected content
    const selectedContent = document.getElementById(tabName);

    if (selectedContent) {
        selectedContent.classList.add("active");
    }

    // Highlight selected tab buttons
    document.querySelectorAll(
        `.tab-btn[data-tab="${tabName}"]`
    ).forEach(button => {
        button.classList.add("active");
    });

    // Close mobile navigation
    navigation.classList.remove("open");

    // Scroll to portfolio
    document.getElementById("portfolio").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// Attach click events to navigation and tab buttons

tabButtons.forEach(button => {

    button.addEventListener("click", function() {

        const tabName = this.getAttribute("data-tab");

        activateTab(tabName);

    });

});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("open");

});


// Close navigation after clicking Home

document.querySelectorAll('.header nav a[href="#home"]').forEach(link => {

    link.addEventListener("click", function() {

        navigation.classList.remove("open");

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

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
