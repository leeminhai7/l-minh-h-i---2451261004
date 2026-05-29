const images = [
    "https://placehold.co/600x300?text=1",
    "https://placehold.co/600x300?text=2",
    "https://placehold.co/600x300?text=3",
    "https://placehold.co/600x300?text=4",
    "https://placehold.co/600x300?text=5"
];

const image = document.querySelector("#galleryImage");

const palette = document.querySelector("#commandPalette");

let current = 0;

let autoSlide = null;

function showImage(index) {

    image.src = images[index];
}

function nextImage() {

    current++;

    if (current >= images.length) {
        current = 0;
    }

    showImage(current);
}

function prevImage() {

    current--;

    if (current < 0) {
        current = images.length - 1;
    }

    showImage(current);
}

// Buttons
document.querySelector("#nextBtn")
.addEventListener("click", nextImage);

document.querySelector("#prevBtn")
.addEventListener("click", prevImage);

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {

    // Arrow keys
    if (e.key === "ArrowRight") {
        nextImage();
    }

    if (e.key === "ArrowLeft") {
        prevImage();
    }

    // Number keys
    if (e.key >= 1 && e.key <= 5) {

        current = Number(e.key) - 1;

        showImage(current);
    }

    // Space auto slide
    if (e.code === "Space") {

        e.preventDefault();

        if (autoSlide) {

            clearInterval(autoSlide);

            autoSlide = null;
        }
        else {

            autoSlide = setInterval(() => {

                nextImage();

            }, 1000);
        }
    }

    // Ctrl + K
    if (e.ctrlKey && e.key === "k") {

        e.preventDefault();

        palette.classList.remove("hidden");

        document.querySelector("#commandInput").focus();
    }

    // ESC close
    if (e.key === "Escape") {

        palette.classList.add("hidden");
    }
});

// Command click
document.querySelectorAll("#commandList li")
.forEach(item => {

    item.addEventListener("click", () => {

        const text = item.textContent;

        if (text === "Dark Mode") {
            document.body.classList.toggle("dark");
        }

        if (text === "Reset") {

            current = 0;

            showImage(current);
        }

        palette.classList.add("hidden");
    });
});