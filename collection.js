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

// Live product search
var productContainer = document.getElementById("products");
var search = document.getElementById("search");
var productList = productContainer.querySelectorAll(".products-box");
var emptyState = document.getElementById("products-empty");

search.addEventListener("keyup", function (event) {
  var enteredValue = event.target.value.trim().toUpperCase();
  var visibleCount = 0;

  for (var count = 0; count < productList.length; count++) {
    var productName = productList[count].querySelector("p").textContent;

    if (productName.toUpperCase().indexOf(enteredValue) < 0) {
      productList[count].style.display = "none";
    } else {
      productList[count].style.display = "block";
      visibleCount++;
    }
  }

  emptyState.classList.toggle("hidden", visibleCount !== 0);
});
