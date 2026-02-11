const apikey = "68cddfe0440d2b68a8ca74b6514748a4";

const apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q="

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");

async function checkweather(city)
{
    const response = await fetch(apiurl + city + `&appid=${apikey}`);

    if (response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    
    else{
        var data = await response.json();
    
    console.log(data);
    
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =  Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
    
    if (data.weather[0].main == "Clouds"){ 
        weathericon.src = "img/Clouds.png";
    }
    else if (data.weather[0].main == "Clear"){
        weathericon.src = "img/clear.png";
    }
    else if (data.weather[0].main == "Rain"){
        weathericon.src = "img/rain.png";
    }
    else if (data.weather[0].main == "Drizzle"){
        weathericon.src = "img/drizzle.png";
    }
    else if (data.weather[0].main == "Mist"){
        weathericon.src = "img/mist.png";
    }
    else if (data.weather[0].main == "Snow"){
        weathericon.src = "img/snow.png";    
    }
    else if (data.weather[0].main == "haze"){
        weathericon.src = "img/haze.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
        
    }

}

    
searchbtn.addEventListener("click", () => {
    checkweather(searchbox.value);
    console.log("Button clicked");
})

document.addEventListener("keypress", (event) => {
    if (event.key === "Enter"){
         console.log("Enter key pressed");
        checkweather(searchbox.value);
    }});

 

// document.addEventListener("keydown", function(event) {
//   if (event.key === "Enter") {
//     console.log("Enter key pressed");
//     checkweather(searchbox.value);
//   }
// });