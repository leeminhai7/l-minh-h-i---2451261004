const gallery =
document.querySelector("#gallery");

const loading =
document.querySelector("#loading");

const trigger =
document.querySelector("#load-trigger");

const lightbox =
document.querySelector("#lightbox");

const lightboxImg =
document.querySelector("#lightboxImg");

let page = 1;

let isLoading = false;

async function loadPhotos() {

    if (isLoading) return;

    isLoading = true;

    loading.style.display = "block";

    try {

        const res = await fetch(
            `https://picsum.photos/v2/list?page=${page}&limit=20`
        );

        const photos = await res.json();

        photos.forEach(photo => {

            const img =
            document.createElement("img");

            img.dataset.src =
            photo.download_url;

            img.alt = photo.author;

            // Lazy loading
            imageObserver.observe(img);

            // Lightbox
            img.addEventListener("click", () => {

                lightbox.classList.remove("hidden");

                lightboxImg.src =
                photo.download_url;
            });

            gallery.appendChild(img);
        });

        page++;

    } catch {

        loading.textContent =
        "Lỗi tải ảnh";
    }

    loading.style.display = "none";

    isLoading = false;
}

// Infinite scroll
const observer =
new IntersectionObserver(entries => {

    if (entries[0].isIntersecting) {

        loadPhotos();
    }
});

observer.observe(trigger);

// Lazy loading images
const imageObserver =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const img = entry.target;

            img.src = img.dataset.src;

            imageObserver.unobserve(img);
        }
    });
});

// Close lightbox
document.querySelector("#closeBtn")
.addEventListener("click", () => {

    lightbox.classList.add("hidden");
});

loadPhotos();