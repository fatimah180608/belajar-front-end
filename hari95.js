const API_KEY = "your-api-key";

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Kota tidak ditemukan");
        const data = await response.json();
        
        return {
            city: data.name,
            temp: Math.round(data.main.temp),
            desc: data.weather[0].description,
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            wind: data.wind.speed
        };
    } catch (error) {
        throw error;
    }
}