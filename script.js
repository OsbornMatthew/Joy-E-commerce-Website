// Mobile side-navigation toggle
var sidenav = document.querySelector(".side-navbar");
var backdrop = document.querySelector(".side-navbar-backdrop");

function showNavbar(){
  sidenav.classList.add("is-open");
  backdrop.classList.add("is-open");
}

function closeNavbar(){
  sidenav.classList.remove("is-open");
  backdrop.classList.remove("is-open");
}
