import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";

// Fix Leaflet default icon (best method for Vite/React)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Component that flies to location
const FlyToLocation = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 12, { duration: 1.5 });
    }
  }, [position, map]);

  return null;
};

const MapView = ({ serviceCenter = [] }) => {
  const [search, setSearch] = useState("");
  const [targetPosition, setTargetPosition] = useState(null);
  const markerRefs = useRef({}); // Store marker refs by district

  // When we find a district → fly + open its popup
  useEffect(() => {
    if (targetPosition && markerRefs.current[targetPosition.district]) {
      const marker = markerRefs.current[targetPosition.district];
      setTimeout(() => marker.openPopup(), 700); // Open after fly animation
    }
  }, [targetPosition]);

  const handleSearch = () => {
    if (!search.trim()) return;

    const found = serviceCenter.find((center) =>
      center.district.toLowerCase().includes(search.toLowerCase().trim())
    );

    if (found) {
      setTargetPosition(found);
      setSearch("");
    } else {
      alert("District not found!");
    }
  };

  return (
    <div className="w-full h-[700px] rounded-xl overflow-hidden shadow-lg mt-8 relative">
      {/* Search Box */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] flex gap-3 bg-white p-4 rounded-lg shadow-xl border">
        <input
          type="text"
          placeholder="Search district..."
          className="input input-bordered w-80"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button className="btn text-black btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      <MapContainer
        center={[23.8103, 90.4125]}
        zoom={7}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Fly to selected district */}
        {targetPosition && (
          <FlyToLocation
            position={[targetPosition.latitude, targetPosition.longitude]}
          />
        )}

        {/* All Markers with refs */}
        {serviceCenter.map((center) => (
          <Marker
            key={center.district}
            position={[center.latitude, center.longitude]}
            ref={(ref) => {
              if (ref) markerRefs.current[center.district] = ref;
            }}
          >
            <Popup>
              <div className="text-center font-medium">
                <strong className="text-lg">{center.district}</strong>
                <br />
                <small>{center.covered_area.join(", ")}</small>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;