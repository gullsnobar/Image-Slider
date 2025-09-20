// Select elements
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const gallery = document.querySelector(".gallery");

// Amount of pixels to scroll per click
const scrollAmount = 900; // matches gallery width

// Scroll to the right
nextBtn.addEventListener("click", () => {
    gallery.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
    });
});

// Scroll to the left
backBtn.addEventListener("click", () => {
    gallery.scrollBy({
        left: -scrollAmount,
        behavior: "smooth"
    });
});
