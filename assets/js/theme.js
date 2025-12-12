/**
 * Gestion du thème avec sauvegarde dans localStorage
 */

const themeBtn = document.getElementById("themeToggle");
const elementsAnimated = document.querySelectorAll(
    ".overview-card, .analytics-card, .recent-activity, .goals"
);

// --------------------------
// Fonction d’animation futuriste
// --------------------------
function animateElements() {
    elementsAnimated.forEach((el, i) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(12px)";
        setTimeout(() => {
            el.style.transition = "0.6s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, i * 120);
    });
}

// --------------------------
// Charger le thème enregistré
// --------------------------
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Mode clair";
} else {
    themeBtn.textContent = "🌙 Mode sombre";
}

animateElements();

// --------------------------
// Gestion du bouton thème
// --------------------------
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀️ Mode clair" : "🌙 Mode sombre";

    // Sauvegarder le thème
    localStorage.setItem("theme", isDark ? "dark" : "light");

    animateElements();
});
