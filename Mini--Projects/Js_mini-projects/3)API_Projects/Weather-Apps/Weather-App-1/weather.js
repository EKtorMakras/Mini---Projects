class Weather {

    constructor(city) {
        this.apiKey = 'd8734f36e5414725b41a10559836f6c1';
        this.city = city;
    }

    async getWeather() {

        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${this.city}&appid=${this.apiKey}&units=metric`)

            const responseData = await response.json()

            return responseData;
        } catch (err) {
            console.log(err);
        }

    }


    changeLocation(city, state) {
        this.city = city;
        this.state = state
    }
}