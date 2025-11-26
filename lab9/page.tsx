"use client";

import { useState } from "react";
import KazakhstanMap from "./KazakhstanMap"; // предполагается, что этот файл у тебя есть и он вызывает setWeather(lat, lon) или делает fetch и вызывает setWeather(data)

type WeatherType = {
  name?: string;
  main?: {
    temp?: number;
    feels_like?: number;
    [key: string]: any;
  };
  weather?: { description?: string }[];
  [key: string]: any;
};

export default function Lab9() {
  const [weather, setWeather] = useState<WeatherType | null>(null);

  return (
    <div className="max-w-4xl mx-auto p-6 pt-24">
      <h1 className="text-4xl font-bold mb-6 text-pink-600">Lab 9 — Weather Map</h1>

      {/* Map component (client component, uses leaflet inside) */}
      {/* KazakhstanMap должен принимать проп setWeather и внутри вызывать setWeather(data) после fetch */}
      <div className="h-[520px] rounded-lg overflow-hidden shadow-lg">
        <KazakhstanMap setWeather={setWeather} />
      </div>

      {/* Weather card — показываем только если weather определён */}
      {weather && weather.main && (
        <div className="mt-6 p-4 bg-pink-100 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-2">{weather.name ?? "Location"}</h2>
          <p>Temperature: {typeof weather.main.temp === "number" ? `${weather.main.temp}°C` : "—"}</p>
          <p>Feels like: {typeof weather.main.feels_like === "number" ? `${weather.main.feels_like}°C` : "—"}</p>
          <p>Weather: {weather.weather && weather.weather[0] ? weather.weather[0].description : "—"}</p>

          <div className="mt-3">
            <button
              onClick={() => setWeather(null)}
              className="px-3 py-1 bg-pink-600 text-white rounded hover:opacity-90"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Hint when nothing selected */}
      {!weather && (
        <div className="mt-6 p-4 bg-pink-50 rounded-lg text-gray-700">
          <p>Click on the map to see weather for a location in Kazakhstan.</p>
        </div>
      )}
    </div>
  );
}
