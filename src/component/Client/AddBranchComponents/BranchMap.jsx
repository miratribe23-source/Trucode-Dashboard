 import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Loader from "../../UiComponents/Loader";

const BranchMap = ({ address, setData, latKey, lngKey, addressKey }) => {
  const [position, setPosition] = useState(null);
  const [currentAddress, setCurrentAddress] = useState(address);
console.log("address-->",address)
  useEffect(() => {
    if (!address) {
      setPosition(null);
      setCurrentAddress("");
      return;
    }

    let isCancelled = false;

    const fetchCoordinates = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            address
          )}`
        );
        const data = await res.json();
        if (!isCancelled) {
          if (data && data.length > 0) {
            const { lat, lon } = data[0];
            const coords = [parseFloat(lat), parseFloat(lon)];
            setPosition(coords);
            setCurrentAddress(address);
            setData({
              [latKey]: coords[0],
              [lngKey]: coords[1],
              [addressKey]: address,
            });
          } else {
            // No results found — clear position and current address
            setPosition(null);
            setCurrentAddress("");
            setData({
              [latKey]: null,
              [lngKey]: null,
              [addressKey]: "",
            });
          }
        }
      } catch (error) {
        if (!isCancelled) {
          console.error("Geocoding error:", error);
          setPosition(null);
          setCurrentAddress("");
          setData({
            [latKey]: null,
            [lngKey]: null,
            [addressKey]: "",
          });
        }
      }
    };

    fetchCoordinates();

    return () => {
      isCancelled = true;
    };
  }, [address, latKey, lngKey, addressKey, setData]);

  // Reverse geocode function to update address when marker moves
  const reverseGeocode = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await res.json();
      if (data && data.display_name) {
        setCurrentAddress(data.display_name);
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

  // Update position and address after marker drag
  const handleDragEnd = (e) => {
    const marker = e.target;
    const latLng = marker.getLatLng();
    setPosition([latLng.lat, latLng.lng]);
    reverseGeocode(latLng.lat, latLng.lng);
  };

  if (!position) {
    return <Loader />;
  }

  return (
    <MapContainer
      center={position}
      zoom={15}
      // style={{ height: "400px", width: "100%", marginTop: "20px" }}
       style={{ height: "100%", width: "100%", marginTop: "20px" }}
      scrollWheelZoom={true}

    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <Marker
        position={position}
        draggable={true}
        eventHandlers={{ dragend: handleDragEnd }}
      >
        <Popup>{currentAddress}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default BranchMap;
