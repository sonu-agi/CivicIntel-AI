"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default Leaflet icons in Next.js
const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// A high-severity icon
const urgentIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function CivicMap({ complaints }: { complaints: any[] }) {
  useEffect(() => {
    // This forces a re-render of Leaflet to prevent broken map tiles on first load
    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 200);
  }, []);

  // Default to a central coordinate for Chennai
  const defaultCenter: [number, number] = [13.0827, 80.2707];

  // Example Hotspots in Chennai
  const hotspots = [
    { center: [12.967, 80.25] as [number, number], radius: 1500, color: "red", label: "High Frequency: Potholes (OMR)" },
    { center: [13.04, 80.23] as [number, number], radius: 1000, color: "orange", label: "Moderate Frequency: Garbage (T Nagar)" }
  ];

  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-sm border border-border z-0">
      <MapContainer
        center={defaultCenter}
        zoom={11}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Render Hotspot Circles */}
        {hotspots.map((h, i) => (
          <Circle
            key={`hotspot-${i}`}
            center={h.center}
            radius={h.radius}
            pathOptions={{ color: h.color, fillColor: h.color, fillOpacity: 0.2 }}
          >
            <Popup>
              <strong>Hotspot</strong><br/>
              {h.label}
            </Popup>
          </Circle>
        ))}

        {/* Render Complaint Markers */}
        {complaints?.map((c, i) => {
          // If the API returns actual coords, use them. Otherwise, scatter them randomly around Mumbai for demo
          const lat = c.lat || (defaultCenter[0] + (Math.random() - 0.5) * 0.2);
          const lng = c.lng || (defaultCenter[1] + (Math.random() - 0.5) * 0.2);
          
          return (
            <Marker 
              key={c.id || i} 
              position={[lat, lng]} 
              icon={c.priority === 'High Priority' ? urgentIcon : customIcon}
            >
              <Popup>
                <div className="font-sans">
                  <h4 className="font-bold text-gray-800">{c.title}</h4>
                  <p className="text-xs text-gray-500 mb-1">{c.location}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${c.priority === 'High Priority' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                    {c.priority || 'Standard'}
                  </span>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
