const slideCard = document.getElementById("slideCard");
const focusOverlay = document.getElementById("focusOverlay");
const exploreBtn = document.getElementById("exploreBtn");

/* Show popup after 4 seconds */
window.addEventListener("load", () => {
  setTimeout(() => {
    slideCard.classList.add("active");
    focusOverlay.classList.add("active");
  }, 4000);
});

/* Close popup on Explore click */
exploreBtn.addEventListener("click", () => {
  slideCard.classList.remove("active");
  focusOverlay.classList.remove("active");
});
