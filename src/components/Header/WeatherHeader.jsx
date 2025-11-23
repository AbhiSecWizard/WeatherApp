import React, { useEffect, useState, useRef } from "react";
import { IoIosSearch } from "react-icons/io";

import clear_icon from "../../assets/images/clear.png";
import cloud_icon from "../../assets/images/cloud.png";
import rain_icon from "../../assets/images/rain.png";
import snow_icon from "../../assets/images/snow.png";
import wind_icon from "../../assets/images/wind.png";
import humidity_icon from "../../assets/images/humidity.png";
import drizzle_icon from "../../assets/images/drizzle.png";

export const WeatherHeader = () => {
  const inputRef = useRef();

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const [weatherApp, setWeatherapp] = useState({
    humidity: "",
    windSpeed: "",
    tempreture: "",
    location: "",
    icon: clear_icon,
  });

  // ----------- SEARCH FUNCTION ------------
  const search = async (city) => {
    if (!city || city.trim() === "") {
      return alert("Please type a city name first!");
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        return alert("City not found! Please enter a valid city.");
      }

      const icon = allIcons[data.weather?.[0]?.icon] || clear_icon;

      setWeatherapp({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        tempreture: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      alert("Something went wrong! Try again.");
    }
  };

  // ----------- ENTER PRESS TO SEARCH ------------
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      search(inputRef.current.value);
    }
  };

  // ❌ NO DEFAULT SEARCH
  useEffect(() => {}, []);

  return (
    <div className="w-full max-w-sm mx-auto mt-10 bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl text-center text-white">

      {/* Search Box */}
      <header className="flex items-center gap-3 mb-6">
        <input
          ref={inputRef}
          type="text"
          placeholder="Type your city name..."
          className="flex-1 px-4 py-2 rounded-lg bg-white/30 text-white placeholder-white/80 outline-none"
          onKeyDown={handleKeyPress}
          autoFocus
        />
        <button
          className="p-3 bg-white/20 rounded-lg hover:bg-white/30 transition"
          onClick={() => search(inputRef.current.value)}
        >
          <IoIosSearch size={22} />
        </button>
      </header>

      <img src={weatherApp.icon} alt="" className="w-24 mx-auto mb-3" />

      <p className="text-5xl font-semibold mb-1">{weatherApp.tempreture}°C</p>

      <p className="text-lg opacity-90 mb-6">{weatherApp.location}</p>

      <div className="weather-data grid grid-cols-2 gap-4 mt-4">
        <div className="col flex items-center bg-white/20 py-3 rounded-xl gap-3 px-3">
          <img src={humidity_icon} className="w-8" />
          <div>
            <p className="text-xl font-medium">{weatherApp.humidity}%</p>
            <span className="text-sm opacity-80">Humidity</span>
          </div>
        </div>

        <div className="col flex items-center bg-white/20 py-3 rounded-xl gap-3 px-3">
          <img src={wind_icon} className="w-8" />
          <div>
            <p className="text-xl font-medium">{weatherApp.windSpeed} km/h</p>
            <span className="text-sm opacity-80">Wind Speed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

