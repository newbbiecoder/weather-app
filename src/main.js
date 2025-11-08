import "./styles.css"
import sunny from "./assets/images/sunny.jpg";
import cloudy from "./assets/images/cloudy.jpg";
import snow from "./assets/images/snow.jpg";
import clearNight from "./assets/images/clear-night.jpg";

const searchIcon = document.querySelector('.icon.right > svg');
const errorMessage = document.querySelector('.errorMessage');
const locationUserInput = document.querySelector('.location');
const weatherIcons = document.querySelector('.weatherIcons');

const loadingComponent = document.querySelector('.loading-component');

weatherIcons.style.display = "none";

searchIcon.addEventListener('click', () => {
    async function showWeather(){

        try{
            loadingComponent.style.display = "block";
            const userInput = document.getElementById('userInput').value.trim();
            const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${userInput}?unitGroup=us&key=9MPX2R43QWRTC4NMH2D2Q5AGZ&contentType=json`);
            const weather = await response.json();
            console.log(weather);
            locationUserInput.remove();
            rainyWeather(weather)
            changeWeatherImage(weather);

        }catch(error){
            console.log(error);
            loadingComponent.style.display = "none";
            errorMessage.innerHTML = "Failed to Fetch. Please enter a different location";
        }
        
    }
    showWeather();
})

function changeWeatherImage(weather){
    const weatherCondition = weather.currentConditions.icon;

    const insideContainer = document.querySelector('.inside-container');
    const blurredBackground = document.querySelector('.blurred-background');
    const weatherContainer = document.querySelector('.weatherContainer');
    const leftWeather = document.querySelector('.left-weather');

    if(weatherCondition == "clear-day"){
        insideContainer.style.backgroundImage = `url(`+sunny+`)`;
        blurredBackground.style.backgroundImage = `url(`+sunny+`)`;
        weatherContainer.style.backgroundImage = `url(`+sunny+`)`;
        leftWeather.style.backgroundImage = `url(`+sunny+`)`;
    }

    else if(weatherCondition == "clear-night"){
        insideContainer.style.backgroundImage = `url(`+clearNight+`)`;
        blurredBackground.style.backgroundImage = `url(`+clearNight+`)`;
        weatherContainer.style.backgroundImage = `url(`+clearNight+`)`;
        leftWeather.style.backgroundImage = `url(`+clearNight+`)`;
    }

    else if(weatherCondition == "cloudy" || weatherCondition == "partly-cloudy-night" || weatherCondition == "partly-cloudy-day"){
        insideContainer.style.backgroundImage = `url(`+cloudy+`)`;
        blurredBackground.style.backgroundImage = `url(`+cloudy+`)`;
        weatherContainer.style.backgroundImage = `url(`+cloudy+`)`;
        leftWeather.style.backgroundImage = `url(`+cloudy+`)`;

        const windIcon = document.querySelector('.wind > svg');
        const windText = document.querySelector('.wind > p');

        windIcon.style.fill = "#f7d4d4";
        windText.style.color = "#f7d4d4";
    }
    else if(weatherCondition == "snow"){
        insideContainer.style.backgroundImage = `url(`+snow+`)`;
        blurredBackground.style.backgroundImage = `url(`+snow+`)`;
        weatherContainer.style.backgroundImage = `url(`+snow+`)`;
        leftWeather.style.backgroundImage = `url(`+snow+`)`;

        const windIcon = document.querySelector('.wind > svg');
        const windText = document.querySelector('.wind > p');
        windIcon.style.fill = "#fce4e4";
        windText.style.color = "#fce4e4";
    }
}


function rainyWeather(weather){
    // debugger
    document.querySelector('.container').classList.add('rainy');
    document.querySelector('.container').style.background = "none";

    const weatherContainer = document.querySelector(".weatherContainer");
    const blurredBackground = document.querySelector(".blurred-background");
    
    weatherContainer.style.display = "flex";
    blurredBackground.style.display = "block";

    const insideContainer = document.querySelector(".inside-container");
    const leftWeather = document.querySelector(".left-weather");

    insideContainer.style.display = "block";
    leftWeather.style.display = "block";

    const leftContainer = document.createElement('div');
    leftContainer.classList.add("leftContainer");
    leftWeather.appendChild(leftContainer);

    const date = document.createElement('div');
    date.classList.add('date');
    leftContainer.appendChild(date);

    const d = weather.days[0].datetime;

    let months =  ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    let todayMonth = months[parseInt(d.split("-")[1]) - 1];
    let todayDate = parseInt(d.split("-")[2]);
    let todayYear = d.split("-")[0];

    const newDate = new Date();

    const h = newDate.getHours();
    const m = newDate.getMinutes();

    const todayTime = h + ":" + m;

    date.textContent = `${todayDate} ${todayMonth} ${todayYear} | ${todayTime}`

    const weatherCondition = document.createElement('div');
    weatherCondition.classList.add('weatherCondition');
    leftContainer.appendChild(weatherCondition);

    const condition = document.createElement('p');
    condition.textContent = weather.currentConditions.conditions;
    weatherCondition.appendChild(condition);

    const weatherChart = document.createElement('div');
    weatherChart.classList.add('weatherChart');
    weatherCondition.appendChild(weatherChart);

    makeWeatherChart(weather, h);
    rightWeather(weather);
}

function makeWeatherChart(weather, hour){
    const weatherChart = document.querySelector('.weatherChart');
    let num = hour;
    let dayChange = false;
    for(let i = 0; i < 10; i++){ 

        const timelyWeather = document.createElement('div');
        timelyWeather.classList.add('timelyWeather');
        weatherChart.appendChild(timelyWeather);

        const time = document.createElement('p');
        const weatherIcon = document.createElement('div');
        const timelyTemp = document.createElement('p');

        timelyWeather.appendChild(time);
        timelyWeather.appendChild(weatherIcon);
        timelyWeather.appendChild(timelyTemp);

        const cloudyWeather = document.querySelector('.cloudyWeather');
        const rainyWeather = document.querySelector('.rainyWeather');
        const snowyWeather = document.querySelector('.snowyWeather');
        const sunnyWeather = document.querySelector('.sunnyWeather');
        const foggyWeather = document.querySelector('.foggyWeather');
        
        
        if(!dayChange){
            console.log(num)
            time.textContent = weather.days[0].hours[num].datetime.substring(0,5);
            
            if(weather.days[0].hours[num].icon == "cloudy"){
                const cloneCloudyWeather = cloudyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneCloudyWeather);
            }
            
            else if(weather.days[0].hours[num].icon == "snow"){
                const cloneSnowyWeather = snowyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneSnowyWeather);
            }

            else if(weather.days[0].hours[num].icon == "rain"){
                const cloneRainyWeather = rainyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneRainyWeather);
            }

            else if(weather.days[0].hours[num].icon == "clear-day" || weather.days[0].hours[num].icon == "clear-night"){
                const cloneSunnyWeather = sunnyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneSunnyWeather);
            }

            else if(weather.days[0].hours[num].icon == "fog"){
                const cloneFogWeather = foggyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneFogWeather);
            }

            else{
                const cloneCloudyWeather = cloudyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneCloudyWeather);
            }

            let fahrenheitTemp = weather.days[0].hours[num].temp;

            timelyTemp.textContent = `${fahrenheitTemp}°F`;

        }
        
        if(dayChange){
            time.textContent = weather.days[1].hours[num].datetime.substring(0,5);
            
            if(weather.days[0].hours[num].icon == "cloudy"){
                const cloneCloudyWeather = cloudyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneCloudyWeather);
            }
            
            else if(weather.days[0].hours[num].icon == "snow"){
                const cloneSnowyWeather = snowyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneSnowyWeather);
            }

            else if(weather.days[0].hours[num].icon == "rain"){
                const cloneRainyWeather = rainyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneRainyWeather);
            }

            else if(weather.days[0].hours[num].icon == "clear-day" || weather.days[0].hours[num].icon == "clear-night"){
                const cloneSunnyWeather = sunnyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneSunnyWeather);
            }

            else if(weather.days[0].hours[num].icon == "fog"){
                const cloneFogWeather = foggyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneFogWeather);
            }

            else{
                const cloneCloudyWeather = cloudyWeather.cloneNode(true);
                weatherIcon.appendChild(cloneCloudyWeather);
            }

            timelyTemp.textContent = `${weather.days[1].hours[num].temp}°F`;
        }

        num++

        if(num === 24){
            num = 0;
            dayChange = true;
        }
    }
}

function rightWeather(weather){
    const weatherPlace = document.querySelector('.weatherPlace');
    const temperature = document.querySelector('.temperature');
    const wind = document.querySelector('.wind > p');

    weatherPlace.textContent = weather.resolvedAddress;
    
    temperature.textContent = `${weather.currentConditions.temp}°F`;

    function getWindDirection(degree) {
        const directions = ['North', 'NorthEast', 'East', 'SouthEast', 'South', 'SouthWest', 'West', 'NorthWest'];
        const index = Math.round(degree / 45) % 8;
        return directions[index];
    }

    wind.textContent = `${getWindDirection(weather.currentConditions.winddir)}, ${weather.currentConditions.windspeed}km/h`;

    for(let i = 0; i < 5; i++){
        const dayWiseTemp = document.querySelector('.dayWiseTemp');

        const weatherCard = document.createElement('div');
        weatherCard.classList.add('weatherCard');
        dayWiseTemp.appendChild(weatherCard);

        const weatherIcon = document.createElement('div');
        weatherIcon.classList.add('rightWeatherIcons');
        weatherCard.appendChild(weatherIcon);

        const dateAndWeatherContainer = document.createElement('div');
        const date = document.createElement('p');
        const weatherCondition = document.createElement('p');

        dateAndWeatherContainer.classList.add('date-weather')
        dateAndWeatherContainer.appendChild(date);
        dateAndWeatherContainer.appendChild(weatherCondition);
        weatherCard.appendChild(dateAndWeatherContainer);

        const minMaxTempContainer = document.createElement('div');
        const minTemp = document.createElement('p');
        const maxTemp = document.createElement('p');

        minMaxTempContainer.appendChild(minTemp);
        minMaxTempContainer.appendChild(maxTemp);
        weatherCard.appendChild(minMaxTempContainer);

        const newDate = weather.days[i].datetime;

        const d = new Date(newDate);
        let getDay = d.toLocaleDateString('en-US', {weekday: 'long'});

        const month = ["January","February","March","April","May","June","July","August","September","October","November","December"];

        let getMonth = month[parseInt(newDate.split("-")[1])];

        let getDate = d.getDate();

        date.textContent = `${getDay}, ${getMonth} ${getDate}`;

        weatherCondition.textContent = weather.days[i].conditions;

        minTemp.textContent = `${weather.days[i].tempmin}`;
        maxTemp.textContent = `${weather.days[i].tempmax}`;

        const cloudyWeather = document.querySelector('.cloudyWeather');
        const rainyWeather = document.querySelector('.rainyWeather');
        const snowyWeather = document.querySelector('.snowyWeather');
        const sunnyWeather = document.querySelector('.sunnyWeather');
        const foggyWeather = document.querySelector('.foggyWeather');


        if(weather.days[i].icon == "cloudy"){
            const cloneCloudyWeather = cloudyWeather.cloneNode(true);
            weatherIcon.appendChild(cloneCloudyWeather);
        }
        
        else if(weather.days[i].icon == "snow"){
            const cloneSnowyWeather = snowyWeather.cloneNode(true);
            weatherIcon.appendChild(cloneSnowyWeather);
        }

        else if(weather.days[i].icon == "rain"){
            const cloneRainyWeather = rainyWeather.cloneNode(true);
            weatherIcon.appendChild(cloneRainyWeather);
        }

        else if(weather.days[i].icon == "clear-day" || weather.days[i].icon == "clear-night"){
            const cloneSunnyWeather = sunnyWeather.cloneNode(true);
            weatherIcon.appendChild(cloneSunnyWeather);
        }

        else if(weather.days[i].icon == "fog"){
            const cloneFogWeather = foggyWeather.cloneNode(true);
            weatherIcon.appendChild(cloneFogWeather);
        }

        else{
            const cloneCloudyWeather = cloudyWeather.cloneNode(true);
            weatherIcon.appendChild(cloneCloudyWeather);
        }
    }

}

function changeTemp(){
    const fahrenheitTempButton = document.querySelector('.temp > svg:first-child');
    const celciusTempButton = document.querySelector('.temp > svg:nth-child(2)');

    fahrenheitTempButton.addEventListener('click', () => {
        console.log("HI");
        const selectTimelyTemp = document.querySelectorAll('.timelyWeather > p:nth-child(3)');
        selectTimelyTemp.forEach((temp) => {
            const roundedCelciusTemp = ((temp.textContent.split("°")[0] - 32) / (9/5)).toFixed(1);
            temp.textContent = `${roundedCelciusTemp}°C`;
        })

        const currentFahrenheitTemp = document.querySelector('.temperature').textContent.split("°")[0];
        
        console.log(currentFahrenheitTemp)

        const currentCelciusTemp = (currentFahrenheitTemp - 32) / (9/5);
        const roundedCurrentCelciusTemp = currentCelciusTemp.toFixed(1);
        document.querySelector('.temperature').textContent = `${roundedCurrentCelciusTemp}°C`;   


        const minTemp = document.querySelectorAll('.weatherCard > div:nth-child(3) > p:first-child');
        const maxTemp = document.querySelectorAll('.weatherCard > div:nth-child(3) > p:nth-child(2)');

        minTemp.forEach((temp) => {
            temp.textContent = ((temp.textContent - 32) / (9/5)).toFixed(1);
        })
        maxTemp.forEach((temp) => {
            temp.textContent = ((temp.textContent - 32) / (9/5)).toFixed(1);
        })
        
        fahrenheitTempButton.style.display = "none";
        celciusTempButton.style.display = "block";
    })

    celciusTempButton.addEventListener('click', () => {
        const selectTimelyTemp = document.querySelectorAll('.timelyWeather > p:nth-child(3)');
        selectTimelyTemp.forEach((temp) => {
            const roundedFahrenheitTemp = ((temp.textContent.split("°")[0] * (9/5)) + 32).toFixed(1);
            temp.textContent = `${roundedFahrenheitTemp}°F`;
        })

        const currentCelciusTemp = document.querySelector('.temperature').textContent.split("°")[0];

        const currentFahrenheitTemp = (currentCelciusTemp * (9/5)) + 32;
        const roundedCurrentFahrenheitTemp = currentFahrenheitTemp.toFixed(1);
        document.querySelector('.temperature').textContent = `${roundedCurrentFahrenheitTemp}°F`;   

        const minTemp = document.querySelectorAll('.weatherCard > div:nth-child(3) > p:first-child');
        const maxTemp = document.querySelectorAll('.weatherCard > div:nth-child(3) > p:nth-child(2)');

        minTemp.forEach((temp) => {
            temp.textContent = ((temp.textContent * (9/5)) + 32).toFixed(1);
        })
        maxTemp.forEach((temp) => {
            temp.textContent = ((temp.textContent * (9/5)) + 32).toFixed(1);
        })
         
        fahrenheitTempButton.style.display = "block";
        celciusTempButton.style.display = "none";
    })

}

changeTemp();