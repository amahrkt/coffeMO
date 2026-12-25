// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika steak menu diklik
document.querySelector("#steak-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// klik diluar sidebar untuk menghilangkan nav
const steak = document.querySelector("#steak-menu");

document.addEventListener("click", function (e) {
  if (!steak.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
