const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

// Initialize Express and HTTP Server
const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Initialize WebSocket Server for Real-Time Data Streaming
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Mock Election Data State
let electionData = {
    totalVotes: 1250430,
    districtsReporting: 45,
    candidates: [
        { id: 1, name: "Candidate Alpha", votes: 650200, color: "#3B82F6" },
        { id: 2, name: "Candidate Beta", votes: 580100, color: "#EF4444" },
        { id: 3, name: "Other", votes: 20130, color: "#10B981" }
    ],
    lastUpdated: new Date().toISOString()
};

// WebSocket Connection Logic
io.on('connection', (socket) => {
    console.log(`[+] Client connected: ${socket.id}`);
    
    // Send initial data state immediately upon connection
    socket.emit('electionUpdate', electionData);

    socket.on('disconnect', () => {
        console.log(`[-] Client disconnected: ${socket.id}`);
    });
});

// Simulate Live Data Ingestion (Updates every 3 seconds)
setInterval(() => {
    // Simulate incoming vote streams
    const newVotes = Math.floor(Math.random() * 500) + 100;
    electionData.totalVotes += newVotes;
    
    // Distribute votes arbitrarily for simulation
    electionData.candidates[0].votes += Math.floor(newVotes * 0.52);
    electionData.candidates[1].votes += Math.floor(newVotes * 0.45);
    electionData.candidates[2].votes += Math.floor(newVotes * 0.03);
    
    electionData.lastUpdated = new Date().toISOString();

    // Broadcast the updated state to ALL connected React clients instantly
    io.emit('electionUpdate', electionData);
}, 3000);

// Standard REST Endpoint for historical data
app.get('/api/v1/election/history', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Historical data retrieved successfully',
        data: electionData
    });
});

// Start the server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`🚀 Real-Time Election API running on port ${PORT}`);
    console.log(`📡 WebSocket server active and broadcasting data...`);
});