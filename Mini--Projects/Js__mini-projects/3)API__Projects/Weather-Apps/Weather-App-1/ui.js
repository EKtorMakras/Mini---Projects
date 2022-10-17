class UI {

    constructor() {
        this.location = document.querySelector('#w-location');
        this.desc = document.querySelector('#w-desc');
        this.string = document.querySelector('#w-string');
        this.icon = document.querySelector('#w-icon');
        this.details = document.querySelector('#w-details');
        this.humidity = document.querySelector('#w-humidity');
        this.pressure = document.querySelector('#w-pressure');
        this.feelsLike = document.querySelector('#w-feels-like');
        this.wind = document.querySelector('#w-wind');


    }


    paint(weather) {
        this.location.textContent = `${weather.name},${weather.sys.country}`
        this.desc.textContent = weather.weather[0].main
        this.string.textContent = `${weather.main.temp} C`
        this.feelsLike.textContent = `Feels like: ${weather.main.feels_like} C`
        this.icon.setAttribute('src', `http://openweathermap.org/img/wn/${weather.weather[ 0 ].icon}@2x.png`)
        this.humidity.textContent = `Relative Humidity: ${weather.main.humidity} %`
        this.pressure.textContent = `Pressure: ${weather.main.pressure} hPa`
        this.wind.textContent = `Wind: ${weather.wind.speed}`
    }
}