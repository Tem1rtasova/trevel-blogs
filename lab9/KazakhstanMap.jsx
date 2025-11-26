"use client";

import { MapContainer, TileLayer, useMapEvents, Marker, Popup } from "react-leaflet";
import { useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const customIcon = new L.Icon({
  iconUrl: "/images/marker.png",
  iconSize: [30, 40],
});

export default function KazakhstanMap({ setWeather }) {
  function MapClickHandler() {
    useMapEvents({
      async click(e) {
        const { lat, lng } = e.latlng;

        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=4ebb8fcc0231600c1599db12f5d08e5a`;

        try {
          const res = await fetch(url);
          const data = await res.json();

          setWeather(data); // даже если ошибка — передаём, UI обработает
        } catch (err) {
          console.error("Weather API error:", err);
          setWeather(null);
        }
      }
    });
    return null;
  }

  return (
    <MapContainer
      center={[48.0196, 66.9237]}
      zoom={5}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <MapClickHandler />
    </MapContainer>
  );
}
