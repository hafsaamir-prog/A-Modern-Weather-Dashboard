const userLocation = document.getElementById("user_location");
const converter = document.getElementById("converter");
const weatherIcon = document.querySelector(".weather-icon");
const temperature = document.querySelector(".temperature");
const feelsLike = document.querySelector(".feelslike");
const description = document.querySelector(".description");
const city = document.querySelector(".city");
const forecast = document.getElementById("forecast");
const errorMsg = document.getElementById("error-msg");
const clearBtn = document.getElementById("clear-btn");

const API_KEY = "09c07697b8d8b4d95c61f1b7ec9b5f60";

converter.addEventListener("change", () => {
    if (userLocation.value) {
        fetchWeatherData(userLocation.value);
    }
});

clearBtn.addEventListener("click", function () {
    userLocation.value = "";
    errorMsg.textContent = "";
});

function clearInput() {
    userLocation.value = "";
}
/* MAIN SEARCH */
async function findUserLocation() {
    const location = userLocation.value.trim();

    if (!location) {
        errorMsg.textContent = "City name cannot be empty!";
        return;
    }

    errorMsg.textContent = "";

    fetchWeatherData(location);
    saveToHistory(location);
}

/* FETCH WEATHER */
async function fetchWeatherData(cityName) {

    temperature.innerHTML = "Loading...";

    try {
        // CURRENT WEATHER
        const currentRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
        );

        const currentData = await currentRes.json();

        if (currentData.cod !== 200) {
            errorMsg.textContent = "City not found!";
            return;
        }

        // CITY + TEMP
        city.innerHTML = currentData.name + ", " + currentData.sys.country;
        temperature.innerHTML = tempConverter(currentData.main.temp);
        feelsLike.innerHTML = "Feels like: " + tempConverter(currentData.main.feels_like);
        description.innerHTML = currentData.weather[0].description;

        // ICON
        const icon = currentData.weather[0].icon;
        weatherIcon.style.backgroundImage =
            `url(https://openweathermap.org/img/wn/${icon}@4x.png)`;

        // EXTRA DATA
        document.getElementById("h_value").innerHTML = currentData.main.humidity + "%";
        document.getElementById("w_value").innerHTML = currentData.wind.speed + " m/s";
        document.getElementById("c_value").innerHTML = currentData.clouds.all + "%";

        // PRESSURE
        document.getElementById("p_value").innerHTML = currentData.main.pressure + " hPa";

        // VISIBILITY (meters → km)
        const visibility = currentData.visibility
            ? (currentData.visibility / 1000).toFixed(1) + " km"
            : "N/A";

        document.getElementById("v_value").innerHTML = visibility;

        // PRECIPITATION (rain/snow)
        let precipitation = 0;

        if (currentData.rain && currentData.rain["1h"]) {
            precipitation = currentData.rain["1h"];
        } else if (currentData.snow && currentData.snow["1h"]) {
            precipitation = currentData.snow["1h"];
        }
        const precipElement = document.getElementById("precip_value");
        

        if (precipElement) {
            precipElement.innerHTML = precipitation + " mm";
        }

        // FORECAST (5 days)
        const forecastRes = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${API_KEY}`
        );

        const forecastData = await forecastRes.json();
        if (forecastData.cod !== "200") {
        errorMsg.textContent = "Forecast data not available!";
        return;
        }
        forecast.innerHTML = "";

        for (let i = 0; i < forecastData.list.length; i += 8) {
            const item = forecastData.list[i];

            const div = document.createElement("div");

            const date = new Date(item.dt * 1000).toDateString();

            div.innerHTML = `
                <p>${date}</p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
                <p>${item.weather[0].description}</p>
                <p>${tempConverter(item.main.temp)}</p>
                <p>Humidity: ${item.main.humidity}%</p>
            `;

            forecast.appendChild(div);
        }

    } catch (error) {
        errorMsg.textContent = "Error fetching data!";
        console.error(error);
    }
}

/* TEMPERATURE CONVERTER */
function tempConverter(temp) {
    if (converter.value === "°F") {
        return Math.round((temp * 9 / 5) + 32) + "°F";
    }
    return Math.round(temp) + "°C";
}

/* SAVE HISTORY */
function saveToHistory(cityName) {
    let history = JSON.parse(localStorage.getItem("history")) || [];

    if (!history.map(c => c.toLowerCase()).includes(cityName.toLowerCase())){
        history.push(cityName);
        localStorage.setItem("history", JSON.stringify(history));
    }

    displayHistory();
}

/* SHOW HISTORY */
function displayHistory() {
    const list = document.getElementById("history-list");
    list.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.forEach(city => {
        const li = document.createElement("li");
        li.textContent = city;

        li.onclick = () => {
            userLocation.value = city;
            findUserLocation();
        };

        list.appendChild(li);
    });
}

/* CLEAR HISTORY */
function clearHistory() {
    localStorage.removeItem("history");
    displayHistory();
}

/* ENTER KEY SUPPORT */
userLocation.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        findUserLocation();
    }
});

/* LOAD HISTORY ON START */
window.onload = displayHistory;