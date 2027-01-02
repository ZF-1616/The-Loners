const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load saved theme
let currentTheme = localStorage.getItem("theme") || "light";

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        themeIcon.innerHTML = '<i class="fa-regular fa-sun"></i>';
    } else {
        themeIcon.innerHTML = '<i class="fa-regular fa-moon"></i>';
    }
}

// Initial theme
applyTheme(currentTheme);

// Toggle theme
themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";

    localStorage.setItem("theme", currentTheme);

    applyTheme(currentTheme);
});
