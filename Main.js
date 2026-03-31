const apiKey = '0b8cdeec27614a9bbec142456252206';

const SearchButton = document.querySelector(".search-button");
const input = document.querySelector(".city-input");
const CurrentLocation = document.getElementById("Current_Location");
const WeatherDisplay = document.querySelector(".weather-display");
const MessageSection = document.getElementById("message");

async function getdata(cityName) {
  const Data = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`
  );
  return await Data.json();
}

// ✅ On page load show message only
document.addEventListener("DOMContentLoaded", () => {
  WeatherDisplay.style.display = "none";
  MessageSection.textContent =
    "You have the option to search by city, state, or country names.";
  MessageSection.style.display = "block";
});

if (SearchButton && input) {
  SearchButton.addEventListener("click", async () => {
    const value = input.value.trim();
    if (value) {
      try {
        const result = await getdata(value);
        if (result && result.location && result.current) {
          // 🌦 Fill weather data
          document.querySelector(".city-name").textContent = result.location.name;
          document.querySelector(".city-temp").textContent = `${result.current.temp_c}℃`;
          document.querySelector(".pressure").textContent = "Pressure";
          document.querySelector(".city-pressure").textContent = `${result.current.pressure_mb} mb`;
          document.querySelector(".humidity").textContent = "Humidity";
          document.querySelector(".city-humidity").textContent = `${result.current.humidity} %`;
          document.querySelector(".wind").textContent = "Wind";
          document.querySelector(".wind-speed").textContent = `${result.current.wind_kph} kph`;
          document.querySelector(".feelslike").textContent = "Feels Like";
          document.querySelector(".feelslike_temp").textContent = `${result.current.feelslike_c}℃`;

          // 🌤 Icon
          const iconUrl = "https:" + result.current.condition.icon;
          document.getElementById("weather-icon").src = iconUrl;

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

          // Show result
          WeatherDisplay.style.display = "flex";
          MessageSection.style.display = "none";
        } else {
          WeatherDisplay.style.display = "none";
          MessageSection.style.display = "block";
          MessageSection.textContent = "No weather data found for this location.";
        }
      } catch (error) {
        WeatherDisplay.style.display = "none";
        MessageSection.style.display = "block";
        MessageSection.textContent = "Error fetching weather data.";
      }
    } else {
      WeatherDisplay.style.display = "none";
      MessageSection.style.display = "block";
      MessageSection.textContent = "Please enter a valid city name.";
      MessageSection.style.background ="#fff";
      MessageSection.style.color ="#FF0000";
      MessageSection.style.borderRadius = "36px";
      MessageSection.style.padding = "12px";
      MessageSection.style.boxShadow = "0 8px 24px 0 rgba(162,28,175,0.25)";
    }

    // End of SearchButton click event
  });
  // Enter key event (should be outside click handler)
  input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      SearchButton.click();
    }
  });
}

// 🌍 Reload page from Current Location
if (CurrentLocation) {
  CurrentLocation.addEventListener("click", (e) => {
    e.preventDefault();
    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  });
}
