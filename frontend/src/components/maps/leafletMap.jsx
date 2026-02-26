import { MapContainer, TileLayer, FeatureGroup } from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import * as turf from "@turf/turf";
import { useState } from "react";

import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import "../../styles/dashboard.css";

export default function LeafletMap() {
  const [result, setResult] = useState(null);
  const [locationName, setLocationName] = useState("");

  // reverse geocode
  const getLocationName = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await res.json();

      const name =
        data.address?.road ||
        data.address?.suburb ||
        data.address?.city ||
        data.display_name;

      setLocationName(name || "Unknown location");
    } catch {
      setLocationName("Unknown location");
    }
  };

  // when rooftop drawn
  const onCreated = async (e) => {
    const layer = e.layer;
    const geo = layer.toGeoJSON();

    const areaMeters = turf.area(geo);

    if (!areaMeters || areaMeters < 1) return;

    const center = layer.getBounds().getCenter();

    try {
      const response = await fetch("http://localhost:8080/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roofArea: areaMeters,
          runoffCoefficient: 0.8,
          latitude: center.lat,
          longitude: center.lng
        })
      });

      if (!response.ok) {
        throw new Error("Backend not responding");
      }

      const data = await response.json();

      // use backend-calculated values
      setResult({
        area: areaMeters.toFixed(2),
        yearlyLiters: Math.round(data.harvestPotential || 0),
        tankSize: Math.round(data.tankSize || (data.harvestPotential || 0) * 0.3),
        cost: Math.round(data.cost || (data.harvestPotential || 0) * 0.15),
        rainfall: Math.round(data.rainfall || 0)
      });

      getLocationName(center.lat, center.lng);

    } catch (err) {
      console.error("Backend error:", err);
    }
  };

  return (
    <div className="layout">

      {/* MAP */}
      <div className="map">
        <MapContainer
          center={[19.0461, 73.1195]}
          zoom={17}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <FeatureGroup>
            <EditControl
              position="topright"
              onCreated={onCreated}
              draw={{
                rectangle: true,
                polygon: true,
                circle: false,
                marker: false,
                polyline: false,
                circlemarker: false,
              }}
            />
          </FeatureGroup>
        </MapContainer>
      </div>

      {/* PANEL */}
      <div className="panelWrapper">
        <div className="panel">

          <div className="title">
            Rainwater Assessment 🌧️
          </div>

          {!result && (
            <p className="hint">
              Draw rooftop on map to start.
            </p>
          )}

          {result && (
            <>
              <div className="location">📍 {locationName}</div>

              <div className="card">
                <div className="label">Roof Area</div>
                <div className="big">{result.area} m²</div>
              </div>

              <div className="card">
                <div className="label">Annual Rainfall Used</div>
                <div className="big">{result.rainfall} mm</div>
              </div>

              <div className="card">
                <div className="label">Harvest Potential</div>
                <div className="big">{result.yearlyLiters} L/year</div>
              </div>

              <div className="card">
                <div className="label">Tank Size</div>
                <div className="big">{result.tankSize} L</div>
              </div>

              <div className="card">
                <div className="label">Estimated Cost</div>
                <div className="big">₹{result.cost}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}