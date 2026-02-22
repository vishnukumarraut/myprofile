const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.getElementById("hireBtn").addEventListener("click", () => {
    alert("Contact feature coming soon.");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message sent (not really, backend needed).");
});