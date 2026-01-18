import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import io from 'socket.io-client';
import L from 'leaflet';

// Fix for default Leaflet marker icons not showing in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Connect to Server
const socket = io.connect("http://localhost:3000");

function App() {
  // Default position: Mumbai
  const [position, setPosition] = useState([19.0760, 72.8777]);
  const [alert, setAlert] = useState("");

  useEffect(() => {
    // Listen for incoming ambulance data
    socket.on('ambulance-location', (data) => {
      console.log("New Ambulance Location:", data);
      
      // Update the map marker
      setPosition([data.lat, data.lng]);
      
      // Show an alert banner
      setAlert("⚠️ AMBULANCE NEARBY! PLEASE CLEAR RIGHT LANE ⚠️");
      
      // Clear alert after 5 seconds (optional)
      setTimeout(() => setAlert(""), 5000);
    });
  }, []);

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>
      
      {/* The Alert Overlay */}
      {alert && (
        <div style={{
          position: "absolute",
          top: "20px",
          left: "50%",
          transform: "translate(-50%, 0)",
          backgroundColor: "red",
          color: "white",
          padding: "15px 30px",
          borderRadius: "10px",
          fontSize: "20px",
          fontWeight: "bold",
          zIndex: 1000, // Make sure it sits ON TOP of the map
          boxShadow: "0px 4px 10px rgba(0,0,0,0.3)"
        }}>
          {alert}
        </div>
      )}

      {/* The Map */}
      <MapContainer center={[19.0760, 72.8777]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* The Ambulance Marker */}
        <Marker position={position}>
          <Popup>
            🚑 Ambulance is here!
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default App;