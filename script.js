// Elements
const btn = document.getElementById("btn");
const card = document.getElementById("card");
const music = document.getElementById("music");

// Open Surprise
btn.addEventListener("click", () => {

    // Hide Button
    btn.style.display = "none";

    // Show Card
    card.style.display = "block";

    // Play Music (if music.mp3 exists)
    if (music) {
        music.play().catch(() => {
            console.log("Music autoplay blocked.");
        });
    }

});

// Optional: Photo Hover Glow
const photo = document.querySelector(".photo img");

photo.addEventListener("mouseenter", () => {
    photo.style.transform = "scale(1.08)";
});

photo.addEventListener("mouseleave", () => {
    photo.style.transform = "scale(1)";
});