import React, { useState }  from "react";
import './App.css';
import Searchbar from "./components/Searchbar";
function App() {
  const[selectedCity , setSelectedCity]=useState(null)
  const[weather , setWeather]=useState(null)
  const fetchWeather=async(city)=>{
   const response = await fetch( `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`)
  const data=await response.json()
  setWeather(data.current)
  }
  const getWeatherDescription = (code) => {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if ([45, 48].includes(code)) return 'Fog';
  if ([51, 53, 55, 61, 63, 65].includes(code)) return 'Rain';
  if ([71, 73, 75].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';

  return 'Unknown weather';
};
  return (
    <div className="App">
    <header className='header'>
    <h1>Weatherly</h1>
    <p>Your Personal Weather Dashboard</p>
    </header>
    <main className='weather-container'>
    <h2>Discover The Weather</h2>
    <p>Check The Weather In Your Favorite City</p>
    <Searchbar onSearch={(city) => {
  setSelectedCity(city);
  fetchWeather(city);
}}/>
    {selectedCity && 
    <p>{selectedCity.name} - {selectedCity.country}</p>}

     {weather && (
      <div className="weather-info">
        <h1>{weather.temperature_2m}°C</h1>
        <p>{getWeatherDescription(weather.weather_code)}</p>
      <div className="weather-details">
  <div className="weather-detail">
    <h3>Feels Like</h3>
    <p>{weather.apparent_temperature}°C</p>
  </div>

  <div className="weather-detail">
    <h3>Humidity</h3>
    <p>{weather.relative_humidity_2m}%</p>
  </div>

  <div className="weather-detail">
    <h3>Wind Speed</h3>
    <p>{weather.wind_speed_10m} km/h</p>
  </div>
</div>
    
      </div>
     )}

    </main>
    </div>
  );
}

export default App;
