
const apiKey = '0b8cdeec27614a9bbec142456252206';

const input = document.querySelector(".city-input");
const WorldLocation = document.getElementById("World_Location");

// ✅ Fetch weather data for a given city
async function getdata(cityName) {
  const Data = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`
    );
  return await Data.json();
}

// ✅ Automatically fetch weather for Kolkata on page load
window.addEventListener('DOMContentLoaded', async () => {
  const defaultCity = "Kolkata";
  const result = await getdata(defaultCity);
  console.log("Default City:", result);

  // 💡 Displaying the Weather data :
  document.querySelector(".city-name").textContent = result.location.name
  document.querySelector(".city-temp").textContent = `${result.current.temp_c}℃`;
  document.querySelector(".pressure").textContent = 'Pressure';
  document.querySelector(".city-pressure").textContent = `${result.current.pressure_mb} mb`;
  document.querySelector(".humidity").textContent = 'Humidity';
  document.querySelector(".city-humidity").textContent = `${result.current.humidity} %`;
  document.querySelector(".wind").textContent = 'Wind';
  document.querySelector(".wind-speed").textContent = `${result.current.wind_kph} kph`;
  document.querySelector(".feelslike").textContent = 'Feels Like';
  document.querySelector(".feelslike_temp").textContent = `${result.current.feelslike_c}℃`

  // icon forn the API
  const iconUrl = "https:" + result.current.condition.icon;
  document.getElementById("weather-icon").src = iconUrl;

  // Set day icon based on time
  const localTime = result.location.localtime;
  const hour = parseInt(localTime.split(" ")[1].split(":")[0], 10);
  const DayIcon = document.querySelector(".day_icon");

  if (hour >= 17 && hour <= 18) {
    DayIcon.src = "source/3DEvening.png";
    DayIcon.style.padding = "12px";
    DayIcon.style.borderRadius = "16px";
  } else if (result.current.is_day == 1) {
    DayIcon.src = "source/3DSun.png";
    DayIcon.style.padding = ""
    DayIcon.style.borderRadius = "";
  } else {
    DayIcon.src = "source/3DMoon.png";
    DayIcon.style.padding = ""
    DayIcon.style.borderRadius = "";
  }

});

// ✅ Handle "World_Location" click redirect
if (WorldLocation) {
  WorldLocation.addEventListener('click', (e) => {
    e.preventDefault();
    setTimeout(() => {
      window.location.href = "main.html";
    }, 800);
  });
}
