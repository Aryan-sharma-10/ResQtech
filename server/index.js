import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Mock Data for now
let activeVehicles = [
  { id: 'v1', driverName: 'Ramesh Singh', type: 'Ambulance Van', lat: 28.6139, lng: 77.2090, available: true },
  { id: 'v2', driverName: 'Suresh Kumar', type: 'Auto', lat: 28.6200, lng: 77.2100, available: true }
];

// Socket Architecture
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Driver emits their location
  socket.on('driver:location', (data) => {
    const { driverId, lat, lng } = data;
    const vehicle = activeVehicles.find(v => v.id === driverId);
    if(vehicle) {
      vehicle.lat = lat;
      vehicle.lng = lng;
      // Broadcast to map/admin
      io.emit('map:update', activeVehicles);
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// REST ENDPOINTS

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'ResQtech API Running' });
});

app.post('/api/sos/trigger', (req, res) => {
  const { lat, lng, emergencyType, description } = req.body;
  
  // Mock AI Triage response
  const aiTriage = {
    priorityScore: 8,
    advice: "High priority case. Dispatch oxygen-equipped vehicle immediately."
  };

  // Mock Haversine Match
  const driver = activeVehicles[0];

  res.json({
    success: true,
    triage: aiTriage,
    assignedDriver: driver,
    eta: '5 mins',
    distance: '2.4 km'
  });

  // Alert all dashboards
  io.emit('sos:new', { lat, lng, emergencyType, driverAssigned: driver.id });
});

app.get('/api/vehicles/nearest', (req, res) => {
  res.json({ vehicles: activeVehicles });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
