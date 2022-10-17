// Init weather object 
const storage = new Storage();
const locationData = storage.getLocationData()
console.log(locationData);
const weather = new Weather(locationData.city)
const ui = new UI();




// ====== Functions ======= //
function getWeather() {
    weather.getWeather()
        .then(function (data) {
            console.log(data);
            ui.paint(data)
            console.log(ui, data.weather[0].main);
        })
        .catch(err => console.log(err))
}




// ====== Events ======= //

// DOM Load
document.addEventListener('DOMContentLoaded', getWeather)


// Change location
const changeBtn = document.querySelector('#w-change-btn');

changeBtn.addEventListener('click', (e) => {
    const city = document.querySelector('#city').value;
    // const state = document.querySelector('state').value;

    weather.changeLocation(city, state)

    storage.setLocationData(city)

    getWeather();

    $('#locModal').modal('hide');
})