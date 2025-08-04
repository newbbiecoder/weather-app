import "./styles.css"

const container = document.querySelector('.container');
const searchIcon = document.querySelector('.icon.right > svg');
const errorMessage = document.querySelector('.errorMessage');
const locationUserInput = document.querySelector('.location');
const weatherIcons = document.querySelector('.weatherIcons');

weatherIcons.style.display = "none";

searchIcon.addEventListener('click', () => {
    async function showWeather(){

        try{
            const userInput = document.getElementById('userInput').value.trim();
            const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${userInput}?unitGroup=us&key=9MPX2R43QWRTC4NMH2D2Q5AGZ&contentType=json`);
            const weather = await response.json();
            console.log(weather);
            locationUserInput.remove();
            rainyWeather(weather)

        }catch(error){
            console.log(error)
            locationUserInput.remove();
            errorMessage.innerHTML = "Failed to fetch."
        }
        
    }
    showWeather();
})

function rainyWeather(weather){
    // debugger
    document.querySelector('.container').classList.add('rainy');
    document.querySelector('.container').style.background = "none";

    const weatherContainer = document.querySelector(".weatherContainer");
    const blurredBackground = document.querySelector(".blurred-background");

    weatherContainer.style.display = "block";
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
    
    function addZero(i) {
        if (i < 10) {i = "0" + i}
        return i;
    }

    const newDate = new Date();

    const h = addZero(newDate.getHours());
    const m = addZero(newDate.getMinutes());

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

            timelyTemp.textContent = `${weather.days[0].hours[num].temp}F`;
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

            timelyTemp.textContent = `${weather.days[1].hours[num].temp}F`;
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
    const nextDayForecast = document.querySelector('.nextDayForecast');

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

        const border = document.querySelector('.border');
        const cloneBorder = border.cloneNode(true);
        cloneBorder.classList.remove('border');
        cloneBorder.classList.add('verticalBorder');
        weatherCard.appendChild(cloneBorder);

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

        minTemp.textContent = weather.days[i].tempmin;
        maxTemp.textContent = weather.days[i].tempmax;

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