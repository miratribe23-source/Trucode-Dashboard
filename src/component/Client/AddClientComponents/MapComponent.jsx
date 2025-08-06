 import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import Loader from "../../UiComponents/Loader";

const MapComponent = ({ address, setData,latKey, lngKey, addressKey}) => {
  const [position, setPosition] = useState(null);
  const [currentAddress, setCurrentAddress] = useState(address);
  console.log("address", address);

  useEffect(() => {
    if (!address) return;

    const fetchCoordinates = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`
        );
        const data = await res.json();
        if (data && data.length > 0) {
          const { lat, lon } = data[0];
          const coords = [parseFloat(lat), parseFloat(lon)];
          setPosition(coords);
          setData({
            [latKey]: coords[0],
            [lngKey]: coords[1],
          });
        }
      } catch (error) {
        console.error("Geocoding error:", error);
      }
    };

    fetchCoordinates();
  }, [address, setData]);

  // Reverse geocode function for coordinates → address
  const reverseGeocode = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await res.json();
      if (data && data.display_name) {
        setCurrentAddress(data.display_name);
        console.log("New Address:", data.display_name);
         setData({
          [latKey]: lat,
          [lngKey]: lon,
          [addressKey]: data.display_name,
        });
      }
    } catch (error) {
      console.error("Reverse geocoding error:", error);
    }
  };

  // Handler for drag end event on marker
  const handleDragEnd = (e) => {
    const marker = e.target;
    const latLng = marker.getLatLng();
    setPosition([latLng.lat, latLng.lng]);
    reverseGeocode(latLng.lat, latLng.lng);
  };

  return position ? (
    
    <MapContainer
      center={position}
      zoom={15}
      style={{ height: "400px", width: "100%", marginTop: "20px" }}
      scrollWheelZoom={true}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />
      <Marker
        position={position}
        draggable={true}
        eventHandlers={{ dragend: handleDragEnd }}
      >
        <Popup>{currentAddress}</Popup>
      </Marker>
    </MapContainer>
  ) : (
    <Loader/>
  );
};

export default MapComponent;


// /* HTML: <div class="loader"></div> */
 