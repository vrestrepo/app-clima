"use client";

import { useState } from "react";

export default function Home() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {

    setError("");
    setWeather(null);

    if (!city) {
      setError("Por favor ingresa una ciudad");
      return;
    }

    try {
      setLoading(true);

      const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`
      );

      if (!res.ok) {
        throw new Error("Ciudad no encontrada");
      }

      const data = await res.json();

      setWeather({
        temp: data.main.temp,
        humidity: data.main.humidity,
        description: data.weather[0].description,
      });

    } 
    catch (err: any) {
      setError(err.message);
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">App de clima</h1>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Ingresa una ciudad"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <button
          onClick={getWeather}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Buscar
        </button>
      </div>

      {loading && <p>Buscando clima...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {weather && (
        <div className="border p-4 rounded">
          <h2 className="text-xl font-semibold">Clima en {city}</h2>
          <p>🌡 Temperatura: {weather.temp} °C</p>
          <p>💧 Humedad: {weather.humidity}%</p>
          <p>☁️ Descripción: {weather.description}</p>
        </div>
      )}
    </div>
  );
}