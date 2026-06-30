const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap API key
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// DOM elements
const cityInput     = document.getElementById("cityInput");
const searchBtn     = document.getElementById("searchBtn");
const errorMsg      = document.getElementById("errorMsg");
const loadingMsg    = document.getElementById("loadingMsg");
const weatherCard   = document.getElementById("weatherCard");
const historySection = document.getElementById("historySection");
const historyList   = document.getElementById("historyList");

// Fetch and display weather for a city
async function getWeather(city) {
    if (!city.trim()) {
        showError("Please enter a city name.");
        return;
    }

    showLoading(true);
    hideAll();

    try {
        const response = await fetch(
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 404) throw new Error("City not found.");
            if (response.status === 401) throw new Error("Invalid API key.");
            throw new Error("Something went wrong. Try again.");
        }

        const data = await response.json();
        displayWeather(data);
        saveToHistory(data.name);

    } catch (error) {
        showError(error.message);
    } finally {
        showLoading(false);
    }
}

// Populate the weather card with API data
function displayWeather(data) {
    document.getElementById("cityName").textContent    = `${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("feelsLike").textContent   = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById("humidity").textContent    = `${data.main.humidity}%`;
    document.getElementById("windSpeed").textContent   = `${data.wind.speed} m/s`;
    document.getElementById("pressure").textContent    = `${data.main.pressure} hPa`;
    document.getElementById("visibility").textContent  = `${(data.visibility / 1000).toFixed(1)} km`;
    document.getElementById("sunrise").textContent     = formatTime(data.sys.sunrise);
    document.getElementById("sunset").textContent      = formatTime(data.sys.sunset);

    // Weather icon from OpenWeatherMap
    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherCard.classList.remove("hidden");
}

// Convert Unix timestamp to readable time
function formatTime(unix) {
    const date = new Date(unix * 1000);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// Save city to localStorage history (max 5)
function saveToHistory(city) {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];
    history = history.filter(c => c.toLowerCase() !== city.toLowerCase());
    history.unshift(city);
    if (history.length > 5) history.pop();
    localStorage.setItem("weatherHistory", JSON.stringify(history));
    renderHistory();
}

// Render history chips
function renderHistory() {
    const history = JSON.parse(localStorage.getItem("weatherHistory")) || [];
    if (history.length === 0) return;

    historyList.innerHTML = "";
    history.forEach(city => {
        const chip = document.createElement("span");
        chip.className = "history-item";
        chip.textContent = city;
        chip.addEventListener("click", () => {
            cityInput.value = city;
            getWeather(city);
        });
        historyList.appendChild(chip);
    });

    historySection.classList.remove("hidden");
}

// Show error message
function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove("hidden");
}

// Toggle loading text
function showLoading(show) {
    loadingMsg.classList.toggle("hidden", !show);
}

// Hide card and error before a new search
function hideAll() {
    weatherCard.classList.add("hidden");
    errorMsg.classList.add("hidden");
}

// Search on button click
searchBtn.addEventListener("click", () => getWeather(cityInput.value));

// Search on Enter key
cityInput.addEventListener("keydown", e => {
    if (e.key === "Enter") getWeather(cityInput.value);
});

// Load history on page load
renderHistory();
