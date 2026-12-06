import {chargeDonnees} from './api.js';
const errorBox = document.getElementById("weather-error");
try {
const data = await chargeDonnees("https://api.open-meteo.com/v1/forecast?latitude=32.2994,34.0132,32.2463,35.1681,33.5883,30.4202,31.6342,33.8935&longitude=-9.2372,-6.8326,-8.5294,-2.9335,-7.6114,-9.5982,-7.9999,-5.5473&daily=uv_index_max&hourly=temperature_2m&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m");

const filter = document.getElementById("city-select");
const current_city = document.getElementById("current-city")
const current_Temp = document.getElementById("current-temp")
const uv_index = document.getElementById("uv-index")
const wind_speed = document.getElementById("wind-speed")
const precipitation = document.getElementById("precipitation")
const humidity = document.getElementById("humidity")
const advice = document.getElementById("weather-advice")
let i = filter.selectedIndex;
current_city.textContent = filter.value;
current_Temp.textContent = `${data[i].current.temperature_2m}°C`;
uv_index.textContent = `${((data[i].daily.uv_index_max.reduce((acc,i)=> acc + i ,0))/8).toFixed(2)}`
wind_speed.textContent = `${data[i].current.wind_speed_10m} km/h`;
precipitation.textContent = `${data[i].current.precipitation} mm`;
humidity.textContent = `${data[i].current.relative_humidity_2m} %`;
advice.textContent = conseilArrosage(data[i].current);
filter.addEventListener("change",() => {
    let i = filter.selectedIndex;
    current_city.textContent = filter.value;
    current_Temp.textContent = `${data[i].current.temperature_2m}°C`;
    uv_index.textContent = `${((data[i].daily.uv_index_max.reduce((acc,i)=> acc + i ,0))/8).toFixed(2)}`
    wind_speed.textContent = `${data[i].current.wind_speed_10m} km/h`;
    precipitation.textContent = `${data[i].current.precipitation} mm`;
    humidity.textContent = `${data[i].current.relative_humidity_2m} %`;
    advice.textContent = conseilArrosage(data[i].current);
    console.log(filter.selectedIndex)
    console.log(data[i].daily.uv_index_max)
})

console.log(data)
} catch (error) {
console.error(error)
errorBox.textContent = "Impossible de récupérer la météo. Vérifiez votre connexion puis réessayez."
errorBox.classList.remove("hidden")
}

function conseilArrosage(current) {
    if (current.precipitation > 0) return "Risque de pluie : réduire l'arrosage extérieur."
    if (current.temperature_2m >= 35) return "Forte chaleur : surveiller l'hydratation."
    if (current.wind_speed_10m >= 40) return "Vent fort : protéger les jeunes plants."
    if (current.relative_humidity_2m >= 80) return "Air très humide : arroser avec modération."
    return "Conditions normales : arrosage habituel."
}