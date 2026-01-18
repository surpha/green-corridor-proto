import { useState, useEffect } from 'react';
import io from 'socket.io-client';

// Connect to our backend running on port 3000
const socket = io.connect("http://localhost:3000");

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [ambulanceId, setAmbulanceId] = useState("");

  useEffect(() => {
    // Listen for connection success
    socket.on('connect', () => {
      setIsConnected(true);
      setAmbulanceId(socket.id);
      console.log("Connected to server with ID:", socket.id);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      console.log("Disconnected from server");
    });

    // Cleanup listener when app closes
    return () => {
      socket.off('connect');
      socket.off('disconnect');
    };
  }, []);

  const sendLocationUpdate = () => {
    // Simulate sending GPS data
    const fakeLocation = {
      lat: 19.0760, // Mumbai coordinates
      lng: 72.8777,
      status: "EMERGENCY",
      timestamp: Date.now()
    };
    
    // Emit the event to the server
    socket.emit('ambulance-location', fakeLocation);
    alert("Location sent! Check your Server Terminal.");
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>🚑 Ambulance Dashboard</h1>
      
      {/* Status Indicator */}
      <div style={{ 
        marginBottom: '20px', 
        color: isConnected ? 'green' : 'red', 
        fontWeight: 'bold' 
      }}>
        Status: {isConnected ? "ONLINE" : "OFFLINE"}
      </div>

      <p>ID: {ambulanceId}</p>

      {/* The Big Red Button */}
      <button 
        onClick={sendLocationUpdate}
        style={{
          padding: '20px 40px',
          fontSize: '20px',
          backgroundColor: '#ff4444',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          cursor: 'pointer'
        }}
      >
        📢 BROADCAST LOCATION
      </button>
    </div>
  );
}

export default App;