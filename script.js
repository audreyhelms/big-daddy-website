function toggleOtherBrand() {
    const brand = document.getElementById("brand");
    const otherBrand = document.getElementById("other-brand");

    if (brand.value === "Other") {
        otherBrand.style.display = "block";
        otherBrand.disabled = false;
        otherBrand.required = true;
    } else {
        otherBrand.style.display = "none";
        otherBrand.disabled = true;
        otherBrand.required = false;
        otherBrand.value = "";
    }
}
const menuButton = document.getElementById("menuButton");
const primaryNav = document.getElementById("primaryNav");

if (menuButton && primaryNav) {
    menuButton.addEventListener("click", function () {
        const isOpen = primaryNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", isOpen);
    });
}