const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const result = document.querySelector("#result");
const historyDiv = document.querySelector("#history");

let history =
JSON.parse(localStorage.getItem("weatherHistory")) || [];

function renderHistory() {

    historyDiv.innerHTML = "";

    history.forEach(city => {

        const div = document.createElement("div");

        div.textContent = city;

        div.className = "history-item";

        div.addEventListener("click", () => {
            getWeather(city);
        });

        historyDiv.appendChild(div);
    });
}

async function getWeather(city) {

    try {

        result.innerHTML = "⏳ Đang tải...";

        const res = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        if (!res.ok) {
            throw new Error("Không tìm thấy");
        }

        const data = await res.json();

        const current = data.current_condition[0];

        result.innerHTML = `
            <h2>${city}</h2>
            <p>Nhiệt độ:
                ${current.temp_C}°C
            </p>

            <p>Độ ẩm:
                ${current.humidity}%
            </p>

            <p>
                ${current.weatherDesc[0].value}
            </p>
        `;

        history = [
            city,
            ...history.filter(c => c !== city)
        ].slice(0, 5);

        localStorage.setItem(
            "weatherHistory",
            JSON.stringify(history)
        );

        renderHistory();

    } catch (error) {

        result.innerHTML = `
            <p>Lỗi tải dữ liệu</p>
        `;
    }
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (!city) return;

    getWeather(city);
});

renderHistory();