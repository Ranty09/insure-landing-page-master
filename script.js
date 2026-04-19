const menuBtn = document.querySelector(".menu");
const openMenu = document.querySelector(".navbar");
const closeMenu = document.querySelector(".close-menu");

//toggle menu open
menuBtn.addEventListener("click", toggleMenu);

//toglle menu close
closeMenu.addEventListener("click", toggleMenu);

function toggleMenu() {
  openMenu.classList.toggle("open");
  document.body.classList.toggle("menu-flow");
}
