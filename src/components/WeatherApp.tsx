import { useEffect, useState } from "react";
import { fetchWeather } from "../api/weather";
import { useDebounce } from "../hooks/useDebounce";
import "./WeatherApp.css";

type WeatherData = {
  city: string;
  temperature: number;
};

export function WeatherApp() {
  const [cityInput, setCityInput] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debouncedCity = useDebounce(cityInput, 500);

  useEffect(() => {
    if (!debouncedCity.trim()) { //jika input kosong dan trim menghapus spasi kosong
      setWeatherData(null);
      setError("");
      return; //supaya fetch berhenti
    }

    if (debouncedCity.trim().length < 3) { //minimal huruf itu 3
      setError("City name must be at least 3 characters");
      setWeatherData(null); //tetap mengembalikan data kosong
      return;
    }

    setLoading(true); //loading dimulai
    setError(""); //hilangkan error lama/validasi error yang lama

    fetchWeather(debouncedCity)
      .then((data) => {
        setWeatherData(data); // kalau fetch berhasil, data masuk ke state
      })
      .catch((err: Error) => { // kalau fetch gagal
        setError(err.message);
        setWeatherData(null);
      })
      .finally(() => { // apapun hasilnya loadingnya berhenti
        setLoading(false);
      });
  }, [debouncedCity]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { //  ini fungsi handelChange ketika ada user mengetik
    setCityInput(e.target.value); // ini adalah nilai input dari user
  };

  return (
    <div className="weather-container">
      <div className="weather-card">
        <h1>🌤 Weather App</h1>

        <input
          type="text"
          placeholder="Enter city..."
          value={cityInput} //controlled component
          onChange={handleChange} //controlled component
        />

        {loading && <p className="loading">Loading...</p>}

        {error && !loading && <p className="error">{error}</p>} 

        {weatherData && !loading && !error && ( //kalau ada data baru
          <div className="weather-result">
            <h2>{weatherData.city}</h2> 
            <p>{weatherData.temperature}°C</p>
          </div>
        )}
      </div>
    </div>
  );
}
