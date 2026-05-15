  async function getweather() {
const response = await fetch("https://api.openweathermap.org/data/2.5/weather?q=London&appid=80ce9b1d3d6e68977e5aa945e3e9b4a1");
const data = await response.json();
console.log((data.main.temp - 273.15).toFixed(1));
console.log(data.main.humidity);
console.log(data.weather[0].description);
displayTemperature(data);
}

getweather();       

function displayTemperature(data) {
 const element = document.getElementById("temperature")
 const temperature = ((data.main.temp - 273.15).toFixed(1));
 element.textContent = temperature + "°C";
 }

 const btnCountry = document.getElementById("btnCountry");
 btnCountry.addEventListener("click", function() {
     const nameCountry = document.getElementById("nameCountry").value;
     getWeatherByCountry(nameCountry);
 });    