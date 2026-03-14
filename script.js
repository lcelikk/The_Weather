const apiKey = "292acd7b6d98e01548a0b98c86d657ec"

const searchBtn = document.getElementById("searchBtn")
const cityInput = document.getElementById("cityInput")

searchBtn.addEventListener("click", getWeather)

function getWeather(){

const city = cityInput.value.trim()

if(city === ""){
alert("Şehir gir")
return
}

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=tr`

fetch(url)
.then(res => res.json())
.then(data => {

if(data.cod != 200){
alert("Şehir bulunamadı")
return
}

document.getElementById("city").innerText = data.name
document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C"
document.getElementById("desc").innerText = data.weather[0].description
document.getElementById("humidity").innerText = data.main.humidity + "%"
document.getElementById("wind").innerText = data.wind.speed + " km/s"

const icon = data.weather[0].icon
document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`

})

}