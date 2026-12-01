const weatherApi = {
    key: "502e0e63fc34eab57f5352b5539ec415",
    baseUrl: "https://api.openweathermap.org/data/2.5/weather"
};

const txtInput = document.getElementById("input-box");
const btnWeather = document.getElementById("button");

const hTemp = document.getElementById("temp");
const hCity = document.getElementById("city");

const divWeatherBody = document.getElementById("weather-body");
const divErrorMessage = document.getElementById("error-message");
const divLoadingSpinner = document.getElementById("loading-spinner");

const pDate = document.getElementById("date");
const pMinMax = document.getElementById("min-max");
const pWeather = document.getElementById("weather");
const pHumidity = document.getElementById("humidity");
const pWind = document.getElementById("wind");
const pPressure = document.getElementById("pressure");

txtInput.addEventListener("keypress", async (event) => {
    if (event.key === "Enter") {
        await getWeatherReport(event.target.value);
    }
});

btnWeather.addEventListener("click", async () => {
    await getWeatherReport(txtInput.value);
});

async function getWeatherReport(city) {
    try {
        // Show loading state
        btnWeather.disabled = true;
        divWeatherBody.classList.add("d-none");
        divErrorMessage.classList.add("d-none");
        divLoadingSpinner.classList.remove("d-none");

        const response = await fetch(`${weatherApi.baseUrl}?q=${city}&appid=${weatherApi.key}&units=metric`);
        if (!response.ok) {
            throw new Error("City not found!");
        }

        const data = await response.json();
        showWeatherReport(data);
        divWeatherBody.classList.remove("d-none");

    } catch (error) {
        console.log(`Error: ${error}`);
        divWeatherBody.classList.add("d-none");
        divErrorMessage.classList.remove("d-none");
        clearWeatherDisplay();

    } finally {
        // Hide loading state
        divLoadingSpinner.classList.add("d-none");
        btnWeather.disabled = false;
    }
}

function showWeatherReport(weather) {
    hCity.innerText = `${weather.name}, ${weather.sys.country}`;
    pDate.innerText = formatDate(new Date());
    hTemp.innerHTML = `${Math.round(weather.main.temp)}&deg;C`;
    pMinMax.innerHTML = `${Math.floor(weather.main.temp_min)}&deg;C (min) | ${Math.ceil(weather.main.temp_max)}&deg;C (max)`;
    pWeather.innerText = `${weather.weather[0].main}`;
    pHumidity.innerText = `${weather.main.humidity}%`;

    const windSpeedKmph = (weather.wind.speed * 3.6).toFixed(1);
    pWind.innerText = `${windSpeedKmph} km/h`;
    pPressure.innerText = `${weather.main.pressure} hPa`;
    updateBackground(weather.weather[0].main);
}

function formatDate(date) {
    const obj = {
        weekDay: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };
    return date.toLocaleDateString(undefined, obj);
}

function updateBackground(weatherType) {
    const backgrounds = {
        Clear: "images/clear.jpg",
        Clouds: "images/clouds.jpg",
        Haze: "images/haze.jpg",
        Rain: "images/rain.jpg",
        Thunderstorm: "images/thunder.jpg",
        Sunny: "images/sunny.jpg",
        Snow: "images/snow.jpg"
    };
    document.body.style.backgroundImage = `url(${backgrounds[weatherType] || "images/sunny.jpg"})`;
}

function clearWeatherDisplay() {
    hCity.innerText = "";
    hTemp.innerText = "";
    pDate.innerText = "";
    pMinMax.innerText = "";
    pWeather.innerText = "";
    pHumidity.innerText = "";
    pWind.innerText = "";
    pPressure.innerText = "";
}