const usersWidget =
document.querySelector("#usersWidget");

const weatherWidget =
document.querySelector("#weatherWidget");

const dogsWidget =
document.querySelector("#dogsWidget");

const loadTime =
document.querySelector("#loadTime");

async function loadDashboard() {

    const startTime = Date.now();

    usersWidget.innerHTML = "⏳ Loading...";
    weatherWidget.innerHTML = "⏳ Loading...";
    dogsWidget.innerHTML = "⏳ Loading...";

    const results =
    await Promise.allSettled([

        fetch(
            "https://jsonplaceholder.typicode.com/users"
        ).then(r => r.json()),

        fetch(
            "https://wttr.in/Hanoi?format=j1"
        ).then(r => r.json()),

        fetch(
            "https://dog.ceo/api/breeds/image/random/3"
        ).then(r => r.json())
    ]);

    // USERS
    if (results[0].status === "fulfilled") {

        const users = results[0].value;

        usersWidget.innerHTML =
        users.slice(0, 5)
        .map(user => `
            <p>${user.name}</p>
        `)
        .join("");

    } else {

        usersWidget.innerHTML =
        "❌ Error loading users";
    }

    // WEATHER
    if (results[1].status === "fulfilled") {

        const weather =
        results[1].value.current_condition[0];

        weatherWidget.innerHTML = `
            <p>
                Temp:
                ${weather.temp_C}°C
            </p>

            <p>
                ${weather.weatherDesc[0].value}
            </p>
        `;

    } else {

        weatherWidget.innerHTML =
        "❌ Error loading weather";
    }

    // DOGS
    if (results[2].status === "fulfilled") {

        const dogs =
        results[2].value.message;

        dogsWidget.innerHTML =
        dogs.map(dog => `
            <img src="${dog}">
        `)
        .join("");

    } else {

        dogsWidget.innerHTML =
        "❌ Error loading dogs";
    }

    loadTime.textContent =
    `Loaded in ${
        Date.now() - startTime
    } ms`;
}

document.querySelector("#refreshBtn")
.addEventListener("click", loadDashboard);

loadDashboard();