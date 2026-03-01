async function getWeather() {
  const county = document.getElementById("county").value;
  const apiKey = "645ff01b498a6e9af14b2e779da19692";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${county},KE&units=metric&appid=${apiKey}`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.main) {
    document.getElementById("result").innerHTML =
      `<h3>${data.name}</h3>
       <p>Temp: ${data.main.temp}°C</p>
       <p>Condition: ${data.weather[0].description}</p>`;
  } else {
    document.getElementById("result").innerHTML = "Location not found.";
  }
}
