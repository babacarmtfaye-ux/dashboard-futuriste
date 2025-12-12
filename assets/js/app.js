/**
 * APP.JS
 * Point d'entrée global du dashboard
 * - Initialisation du thème (déjà géré dans theme.js)
 * - Initialisation du sidebar (sidebar.js)
 * - Initialisation des icônes Lucide
 * - Code prêt à évoluer pour ton dashboard
 */

document.addEventListener("DOMContentLoaded", () => {

    // --- Initialisation des icônes Lucide ---
    if (window.lucide) {
        lucide.createIcons();
    } else {
        console.warn("Lucide n'a pas été chargé !");
    }

    // --- Console debug ---
    console.log("Dashboard chargé avec succès !");
});
