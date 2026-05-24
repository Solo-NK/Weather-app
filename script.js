const apiKey = "bd5e378503939ddaee76f12ad7a97608";

async function getWeather() {

  const city = document.getElementById("cityInput").value;

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await fetch(url);

    if(!response.ok){
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("city").innerText = data.name;

    document.getElementById("temp").innerText =
    data.main.temp + "°C";

    document.getElementById("humidity").innerText =
    data.main.humidity + "%";

    document.getElementById("wind").innerText =
    data.wind.speed + " km/h";

    document.getElementById("condition").innerText =
    data.weather[0].main;

    document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherSuggestion(data.weather[0].main);

    changeBackground(data.weather[0].main);

  }

  catch(error){
    alert(error.message);
  }
}

function weatherSuggestion(weather){

  let message = "";

  if(weather === "Rain"){
    message = "☔ Carry an umbrella";
  }

  else if(weather === "Clear"){
    message = "😎 Perfect day outside";
  }

  else if(weather === "Clouds"){
    message = "☁ Weather looks calm";
  }

  else{
    message = "🌤 Have a nice day";
  }

  document.getElementById("suggestion").innerText = message;
}

function changeBackground(weather){

  if(weather === "Rain"){
    document.body.style.background =
    "linear-gradient(135deg,#4e54c8,#8f94fb)";
  }

  else if(weather === "Clear"){
    document.body.style.background =
    "linear-gradient(135deg,#f7971e,#ffd200)";
  }

  else if(weather === "Clouds"){
    document.body.style.background =
    "linear-gradient(135deg,#757f9a,#d7dde8)";
  }

  else{
    document.body.style.background =
    "linear-gradient(135deg,#4facfe,#00f2fe)";
  }
}

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", ()=>{
  document.body.classList.toggle("dark");
});

function voiceSearch(){

  const recognition =
  new webkitSpeechRecognition();

  recognition.onresult = function(event){

    const city =
    event.results[0][0].transcript;

    document.getElementById("cityInput").value = city;

    getWeather();
  };

  recognition.start();
}