const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const cors = require('cors');

const app = express();
app.use(cors());

// Create the HTTP server
const server = http.createServer(app);

// Initialize Socket.io (The Real-time Engine)
const io = new Server(server, {
    cors: {
        origin: "*", // Allow any frontend to connect for now (simplifies testing)
        methods: ["GET", "POST"]
    }
});

// 1. Listen for connection events
io.on('connection', (socket) => {
    console.log(`User Connected: ${socket.id}`);

    // Listen for "driver-location" events from civilians
    socket.on('driver-location', (data) => {
        console.log("Driver data received:", data);
        // Later, we will store this to check for collisions
    });

    // Listen for "ambulance-location" events from the ambulance
    socket.on('ambulance-location', (data) => {
        console.log("AMBULANCE REPORTING:", data);
        // Later, this will trigger the alert logic
        // io.emit('alert', { message: 'Ambulance approaching!' });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
        console.log(`User Disconnected: ${socket.id}`);
    });
});

// Start the server on port 3000
server.listen(3000, () => {
    console.log("SERVER RUNNING ON PORT 3000");
});