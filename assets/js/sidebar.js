/**
 * Animation du sidebar (ouvrir/fermer)
 */

const sidebar = document.querySelector(".sidebar");
const menuBtn = document.getElementById("menuToggle");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    sidebar.classList.toggle("closed");
});