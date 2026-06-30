# Weather Application

A responsive weather app that fetches real-time weather data using the OpenWeatherMap API.

## Features

- Search weather by city name
- Displays temperature, humidity, wind speed, pressure, visibility, sunrise & sunset
- Search history (last 5 cities) stored in localStorage
- Error handling for invalid cities, empty input, and API errors
- Responsive design — works on mobile and desktop

## Project Structure

```
Weather-Application/
├── index.html
├── style.css
├── script.js
├── assets/
├── README.md
└── .gitignore
```

## How to Run

1. Get a free API key from [openweathermap.org](https://openweathermap.org/api)
2. Open `script.js` and replace `YOUR_API_KEY_HERE` with your key
3. Open `index.html` in any browser — done

No installations or build tools needed.

## Tech Stack

- HTML, CSS, JavaScript
- OpenWeatherMap API
- Fetch API (async/await)
- localStorage

## Skills Demonstrated

- REST API Integration
- Asynchronous JavaScript (async/await)
- JSON Parsing
- Dynamic DOM Manipulation
- Local Storage
- Error Handling
- Responsive UI Design

## Future Improvements

- 5-day forecast view
- Geolocation (auto-detect user city)
- Dark/light theme toggle
- Unit toggle (°C / °F)
