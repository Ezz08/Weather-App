const APIKEY = "d54b108e96c80d6717d844eba8dad9a6";
const URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function fetchWeather(city) {

    try {
        // SHOW LOADING

        document.querySelector('.weather').
            innerHTML = `<p class="loading">Searching...</p>`;

        const apiUrl = `${URL}${city}&appid=${APIKEY}`;

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();

        console.log(data);

        displayResponse(data);

    } catch (error) {
        console.error(error);
        document.querySelector('.weather').innerHTML = `
            <p class="error">City not found. Try again!</p>`;
    }

}

function displayResponse(data) {
    const weather = document.querySelector('.weather');

    let html = '';

    html += `
        <img src="${getWeatherIcon(data)}" alt="${data.weather[0].description}" class="weather-icon">

        <h1 class="temperature">${Math.round(data.main.temp)}°C</h1>

        <h2 class="city-name">${data.name}</h2>

        <p class="weather-description">${data.weather[0].description}</p>

        <div class="details">
            <div class="col">
                <img src="./img/weather.png" alt="Humidity">
                <div>
                    <p>Humidity</p>
                    <h3 class="humidity">${data.main.humidity}%</h3>
                </div>
            </div>

            <div class="col">
                <img src="./img/wind.png" alt="Wind">
                <div>
                    <p>Wind Speed</p>
                    <h3 class="wind">${data.wind.speed} m/s</h3>
                </div>
            </div>
        </div>
    `;

    weather.innerHTML = html;

    gsap.fromTo('.weather-icon',
        {
            
            y: -550,
            opacity: 0
        },
        {
            rotation: 0,
            y: 0,
            opacity: 1,
            duration: 1.7,
            ease: "bounce.out"
        }
    );
}

function getWeatherIcon(data) {

    const weatherId = data.weather[0].id;

    if (weatherId >= 200 && weatherId < 300) {
        return './img/storm.png';

    } else if (weatherId >= 300 && weatherId < 600) {
        return './img/weather1.png';

    } else if (weatherId >= 600 && weatherId < 700) {
        return './img/snowfall.png';

    } else if (weatherId >= 700 && weatherId < 800) {
        return './img/weather1.png';

    } else if (weatherId >= 800 && weatherId < 900) {
        return './img/sun.png';
    }

    return './img/sun.png';
}

// SEARCH

const searchInput = document.querySelector('.search input');
const searchButton = document.querySelector('.search button');

searchButton.addEventListener('click', () => {

    const city = searchInput.value.trim();

    if (city) {
        fetchWeather(city);
    }

});

searchInput.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {
        const city = searchInput.value.trim();

        if (city) {
            fetchWeather(city);
        }
    }

});

// GSAP Search button

searchButton.addEventListener('mouseenter', () => {
    gsap.to(searchButton, {
        scale: 1.1,
        duration: 0.2,
        ease: "power3.in"
    });
});

searchButton.addEventListener('mouseleave', () => {
    gsap.to(searchButton, {
        scale: 1,
        duration: 0.2,
        ease: "elastic.out"
    });
});