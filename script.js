   // API key and url 
const apiKey = "48320bf07e11917ba75d51b9db67486b"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

// await (expln?)
async function checkweather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    // error on search box (indalid name likhne par error show hoga.)
    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }else{
        var data = await response.json();

        // querySelector (expln?)
    document.querySelector(".city").innerHTML = data.name;  // city name 
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C"; // city temprature 
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%"; // city humidity pata nhi kya hota he
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";  // city wind speed

    // image show on weather condition (expln?)
    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "images/mist.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
    }
}
 // search btn show result on click but how? (expln?)
searchBtn.addEventListener("click", ()=>{
    checkweather(searchBox.value);   
})
