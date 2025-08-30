
// Theme toggle (Dark/Light)

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";

});

// Smooth scroll for navigation

document.querySelectorAll("nav a").forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});

