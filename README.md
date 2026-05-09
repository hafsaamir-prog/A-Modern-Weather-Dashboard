#  Weather Dashboard

A modern, responsive weather application that provides real-time updates and a 5-day forecast for cities worldwide. This project was built to practice asynchronous API handling, LocalStorage for persistent data, and advanced CSS layouts.

##  Built With

* **HTML5** – Structured the dashboard into a dual-panel interface.
* **CSS3** – Applied custom styling using Linear Gradients, Flexbox, and CSS Grid for a responsive experience.
* **JavaScript (ES6+)** – Handled asynchronous data fetching from the OpenWeatherMap API and managed the search history logic.
* **OpenWeatherMap API** – Integrated for retrieving both current weather and 5-day forecast data.
* **Font Awesome** – Used for weather-related iconography.

##  Key Features

* **Real-Time Search** – Enter any city name to get instant weather updates including temperature, humidity, wind speed, and visibility.
* **5-Day Forecast** – Displays a secondary panel with predicted weather conditions, descriptions, and icons for the upcoming week.
* **Dual-Unit Support** – Includes a built-in converter to switch between Celsius (°C) and Fahrenheit (°F).
* **Persistent Search History** – Saves your recent searches to `localStorage`, allowing you to re-fetch data with a single click even after refreshing the page.
* **Error Handling** – Provides user feedback for empty inputs or invalid city names.


### Prerequisites
The API key is from [OpenWeatherMap](https://openweathermap.org/api).

##  Project Structure

* `index.html` – The core layout and structure of the dashboard.
* `style.css` – Contains all the visual styling and layout logic.
* `script.js` – Manages API calls, DOM updates, and search history.
