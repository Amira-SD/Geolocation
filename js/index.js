  // Mobile menu toggle
  document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.toggle("hidden");
  });

  async function search(city) {
    let res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=${city}&days=3`
    );
    if (res.ok && res.status !== 400) {
      let data = await res.json();
      displayCurrent(data.location, data.current);
      displayAnotherDays(data.forecast.forecastday);
    }
  }

  function getWeather() {
    const city = document.getElementById("cityInput").value;
    if (city) search(city);
  }

  document.getElementById("cityInput").addEventListener("change", e => {
    if(e.target.value!=null)
     search(e.target.value);
  });

  const days       = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const monthNames = ["January","February","March","April","May","June","July","August",
                      "September","October","November","December"];

  function displayCurrent(location, current) {
    if (current != null) {
      var e = new Date(current.last_updated.replace(" ", "T"));
      let box = `
      <div class="bg-[#323544]  rounded-2xl shadow-lg">
        <div class="flex justify-between px-4 py-2 items-center bg-[#2d303d] rounded-t-lg ">
          <div class="text-lg font-bold">${days[e.getDay()]}</div>
          <div>${e.getDate()} ${monthNames[e.getMonth()]}</div>
        </div>
        <div class="text-center px-4 py-4">
          <h2 class="text-xl font-semibold">${location.name}</h2>
          <div class="text-4xl font-bold mt-2">${current.temp_c}°C</div>
          <img src="https:${current.condition.icon}" alt="" class="mx-auto mt-2 w-20">
          <p class="mt-2">${current.condition.text}</p>
          <div class="flex justify-around mt-4 text-sm">
         <span>
      <img src="img/icon-umberella@2x.png" alt="humidity" width="20" height="20">
      ${current.humidity}%
      </span>
      <span>
      <img src="img/icon-wind@2x.png" alt="wind speed" width="20" height="20">
        ${current.wind_kph} km/h
      </span>
      <span>
      <img src="img/icon-compass@2x.png" alt="wind direction" width="20" height="20">
      ${current.wind_dir}
      </span>
          </div>
        </div>
      </div>`;
      document.getElementById("weatherCards").innerHTML = box;
    }
  }

  function displayAnotherDays(forecast) {
    let box = "";
    for (let i = 1; i < forecast.length; i++) {
      box += `
        <div class="bg-gray-800  rounded-2xl shadow-lg">
         <div class="  py-2 text-center bg-[#2d303d] rounded-t-lg ">
          <div class="font-bold text-center ">${days[new Date(forecast[i].date).getDay()]}</div></div>
          <img src="https:${forecast[i].day.condition.icon}" alt="" class="mx-auto w-12 mb-2 py-2">
          <div class="text-x mx-auto w-12 mb-2l font-semibold">${forecast[i].day.maxtemp_c}°C</div>
          <small class="block mx-auto w-12 mb-2">${forecast[i].day.mintemp_c}°C</small>
          <p class="mt-2 mx-auto w-12 mb-2">${forecast[i].day.condition.text}</p>
        </div>`;
    }
    document.getElementById("weatherCards").innerHTML += box;
  }

  // Default city
  search("cairo");