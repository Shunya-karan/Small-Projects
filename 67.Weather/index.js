const weatherform = document.querySelector(".errordisplay");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const Apikeys = "98679cc9376c0750e76d558e4e2f7def";

weatherform.addEventListener("submit", async event => {
    event.preventDefault();

    const city = cityInput.value;

    if (city) {
        try {
            const weatherData = await getweatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            displayError("Could not fetch weather data. Please try again.");
        }
    } else {
        displayError("Please enter a city.");
    }
});

async function getweatherData(city) {
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Apikeys}`;
    const response = await fetch(apiurl);

    if (!response.ok) {
        throw new Error("Could not fetch weather data.");
    }

    return await response.json();
}

function displayWeatherInfo(data) {
    const { name: city, main: { temp, humidity }, weather: [{ description, id }],timezone } = data;

    card.textContent = "";
    card.style.display = "flex";


    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descriptionDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");
    const timeDisplay = document.createElement("p");
   

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descriptionDisplay.textContent = description;
    weatherEmoji.textContent = getweatherEmoji(id);
    timeDisplay.textContent = `${getLocalTime(timezone)}`;


    timeDisplay.classList.add("temperature")
    weatherEmoji.classList.add("weatheremoji");
    descriptionDisplay.classList.add("descriptionDisplay");
    humidityDisplay.classList.add("humidity");
    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("temperature");


    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descriptionDisplay);
    card.appendChild(weatherEmoji);
    card.append(timeDisplay);
}

function getLocalTime(timezone) { 
    const now = new Date(); 
    const localTime = new Date(now.getTime() + timezone * 1000); 
    return localTime.toUTCString().replace(/ GMT$/, ""); 
}

function getweatherEmoji(weatherId) {
    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⚡";
        case (weatherId >= 300 && weatherId < 400): 
            return "🌦️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700): 
            return "❄️";
        case (weatherId >= 700 && weatherId < 800): 
            return "🌫️";
        case (weatherId === 800): 
            return "☀️";
        case (weatherId >= 801 && weatherId < 810): 
            return "🌥️";
        default:
            return "❓"; 
    }
}


function displayError(message) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errordisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);


    setTimeout(() => {
        errorDisplay.style.display = "none";
    }, 3000);
}
