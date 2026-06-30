const toggleIn = document.querySelector(".bx-menu");
const toggleOut = document.querySelector(".bx-x");
const nav = document.querySelector(".navlist");

toggleIn.addEventListener("click", () => {
  nav.classList.add("mobile-nav");
  toggleIn.classList.add("inactive");
  toggleOut.classList.add("active");
});

toggleOut.addEventListener("click", () => {
  nav.classList.remove("mobile-nav");
  toggleIn.classList.remove("inactive");
  toggleOut.classList.remove("active");
});
