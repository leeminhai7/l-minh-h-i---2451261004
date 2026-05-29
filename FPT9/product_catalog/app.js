const products = [
    {
        id: 1,
        name: "iPhone 16",
        price: 25990000,
        category: "phone",
        image: "https://placehold.co/200"
    },
    {
        id: 2,
        name: "Samsung S24",
        price: 22990000,
        category: "phone",
        image: "https://placehold.co/200"
    },
    {
        id: 3,
        name: "MacBook Pro",
        price: 45990000,
        category: "laptop",
        image: "https://placehold.co/200"
    },
    {
        id: 4,
        name: "Dell XPS",
        price: 35990000,
        category: "laptop",
        image: "https://placehold.co/200"
    },
    {
        id: 5,
        name: "iPad Air",
        price: 16990000,
        category: "tablet",
        image: "https://placehold.co/200"
    },
    {
        id: 6,
        name: "Xiaomi Pad 6",
        price: 7990000,
        category: "tablet",
        image: "https://placehold.co/200"
    }
];

const productList = document.querySelector("#productList");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");

let currentCategory = "all";

function renderProducts(items) {

    productList.innerHTML = "";

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p class="price">${product.price.toLocaleString()}đ</p>
            <p>${product.category}</p>
        `;

        productList.appendChild(card);
    });
}

function filterProducts() {

    let filtered = [...products];

    // search
    const keyword = searchInput.value.toLowerCase();

    filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    // category
    if (currentCategory !== "all") {
        filtered = filtered.filter(
            product => product.category === currentCategory
        );
    }

    // sort
    if (sortSelect.value === "priceAsc") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "priceDesc") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortSelect.value === "name") {
        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    renderProducts(filtered);
}

// Search realtime
searchInput.addEventListener("input", filterProducts);

// Category buttons
document.querySelectorAll("[data-category]").forEach(btn => {

    btn.addEventListener("click", () => {

        currentCategory = btn.dataset.category;

        filterProducts();
    });
});

// Sort
sortSelect.addEventListener("change", filterProducts);

renderProducts(products);