const header = document.querySelector("[data-header]");
const year = document.querySelector("[data-year]");

function updateHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

if (year) {
  year.textContent = new Date().getFullYear();
}
