import { useState, useEffect } from "react";
import WeatherForm from "./components/WeatherForm";
import WeatherDisplay from "./components/WeatherDisplay";
import LoadingSpinner from "./components/LoadingSpinner";
import { UnitProvider } from "./context/UnitContext";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchByCoords = async (lat, lon) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m`
      );
      const data = await res.json();
      setWeather({
        temperatureC: data.current_weather.temperature,
        humidity: data.hourly.relativehumidity_2m[0],
        city: `Lat: ${lat.toFixed(2)}, Lon: ${lon.toFixed(2)}`,
      });
    } catch (err) {
      alert("Failed to fetch weather.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (city) => {
    if (!city) return alert("Enter a city!");
    setLoading(true);
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();
      if (!geoData.results) throw new Error("City not found");
      const { latitude, longitude, name } = geoData.results[0];
      await fetchByCoords(latitude, longitude);
      setWeather((w) => ({ ...w, city: name }));
    } catch (err) {
      alert(err.message || "Error searching city");
      setLoading(false);
    }
  };

  const handleLocate = () => {
    if (!navigator.geolocation) {
      return alert("Geolocation not supported");
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
      () => {
        alert("Failed to get location");
        setLoading(false);
      }
    );
  };

  return (
    <UnitProvider>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-center mb-6">Weather App</h1>
          <WeatherForm onSearch={handleSearch} onLocate={handleLocate} />
          {loading && <LoadingSpinner />}
          {weather && <WeatherDisplay weather={weather} />}
        </div>
      </div>
    </UnitProvider>
  );
}

export default App;
