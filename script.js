const themeSwitch = document.getElementById("themeSwitch");
const html = document.documentElement;

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
} else {
  html.setAttribute("data-theme", "light");
}

themeSwitch.addEventListener("click", function () {
  const currentTheme = html.getAttribute("data-theme");

  if (currentTheme === "dark") {
    html.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
  } else {
    html.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});


const headerDate = document.querySelector(".header-date");
const weatherDateTime = document.getElementById("weatherDateTime");

function showDateDayTime(element) {
  const now = new Date();

  const formatted = now.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  element.textContent = formatted;
}

showDateDayTime(headerDate);
showDateDayTime(weatherDateTime);


const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".section");
const headerTitle = document.getElementById("headerTitle");
const weatherApp = document.getElementById("weather");

navItems.forEach(function (item) {
  item.addEventListener("click", function () {
    sections.forEach(function (section) {
      section.classList.remove("active");
    });

    const id = item.dataset.section;

    document.getElementById(id).classList.add("active");
    headerTitle.textContent = id.toUpperCase();
  });
});


const backToDashboardBtns = document.querySelectorAll(".back-btn");

backToDashboardBtns.forEach(function (button) {
  button.addEventListener("click", function () {
    sections.forEach(function (section) {
      section.classList.remove("active");
    });

    weatherApp.classList.add("active");
    headerTitle.textContent = "WEATHER";
  });
});


const apiKey = "4b042ce8a554673affa29b1017b1bbab";
const city = "Karachi";

fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
)
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    console.log(data);

    if (data.cod != 200) {
      alert(data.message);
      return;
    }

    showWeather(data);
    showTimeOfDay();
  });

function showWeather(data) {
  document.getElementById("weatherLocation").textContent =
    data.name + ", " + data.sys.country;

  document.getElementById("weatherTemp").innerHTML =
    Math.round(data.main.temp) + "<sup>°</sup>";

  document.getElementById("weatherDesc").textContent =
    data.weather[0].description;

  document.getElementById("weatherDescSub").textContent =
    "Feels like " + Math.round(data.main.feels_like) + "°C";

  document.getElementById("heatIndex").textContent =
    Math.round(data.main.feels_like) + "°C";

  document.getElementById("humidity").textContent =
    data.main.humidity + "%";

  document.getElementById("windSpeed").textContent =
    data.wind.speed + " km/h";
}

function showTimeOfDay() {
  const hour = new Date().getHours();

  const weatherHero = document.getElementById("weatherHero");

  let timeOfDay = "";

  if (hour >= 5 && hour < 17) {
    timeOfDay = "Day";

    weatherHero.classList.add("day");
    weatherHero.classList.remove("night");
  } else {
    timeOfDay = "Night";

    weatherHero.classList.add("night");
    weatherHero.classList.remove("day");
  }

  document.getElementById("timeOfDayTag").textContent = timeOfDay;
}