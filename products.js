// 1. Sidebar Logic
var sidenav = document.getElementById("sidenav");
var menuicon = document.getElementById("menuicon");
var closenav = document.getElementById("closenav");

menuicon.addEventListener("click", function () {
    sidenav.style.right = "0";
});

closenav.addEventListener("click", function () {
    sidenav.style.right = "-60%";
});

// 2. Search Logic
var search = document.getElementById("search");
var productContainer = document.getElementById("product-container");
var productList = productContainer.querySelectorAll(".product-card");

search.addEventListener("keyup", function (event) {
    var enteredValue = event.target.value.toUpperCase();

    for (var i = 0; i < productList.length; i++) {
        // Look for the h1 tag inside each product card
        var productName = productList[i].querySelector("h1").textContent;

        if (productName.toUpperCase().indexOf(enteredValue) < 0) {
            // Hide the card if it doesn't match
            productList[i].style.display = "none";
        } else {
            // Show the card if it matches
            productList[i].style.display = "block";
        }
    }
});