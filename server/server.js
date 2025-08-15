const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// In-memory storage (replace with database in production)
let rides = [];
let drivers = [
  {
    id: 'driver-1',
    name: 'Alex Johnson',
    location: { lat: 40.7128, lng: -74.0060 },
    isAvailable: true,
    vehicleType: 'Honda Civic',
    licensePlate: 'ABC 123',
    rating: 4.8
  },
  {
    id: 'driver-2',
    name: 'Sarah Wilson',
    location: { lat: 40.7589, lng: -73.9851 },
    isAvailable: true,
    vehicleType: 'Toyota Camry',
    licensePlate: 'XYZ 789',
    rating: 4.9
  }
];

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle ride requests
  socket.on('requestRide', (rideData) => {
    const ride = {
      id: uuidv4(),
      ...rideData,
      status: 'requested',
      createdAt: new Date(),
      socketId: socket.id
    };
    
    rides.push(ride);
    
    // Broadcast to available drivers
    socket.broadcast.emit('newRideRequest', ride);
    
    // Simulate driver assignment after 3 seconds
    setTimeout(() => {
      const availableDriver = drivers.find(d => d.isAvailable);
      if (availableDriver) {
        ride.driverId = availableDriver.id;
        ride.status = 'accepted';
        ride.acceptedAt = new Date();
        availableDriver.isAvailable = false;
        
        io.to(socket.id).emit('rideUpdate', ride);
      }
    }, 3000);
  });

  // Handle ride acceptance by driver
  socket.on('acceptRide', ({ rideId, driverId }) => {
    const ride = rides.find(r => r.id === rideId);
    const driver = drivers.find(d => d.id === driverId);
    
    if (ride && driver) {
      ride.driverId = driverId;
      ride.status = 'accepted';
      ride.acceptedAt = new Date();
      driver.isAvailable = false;
      
      io.emit('rideUpdate', ride);
    }
  });

  // Handle location updates
  socket.on('updateLocation', (location) => {
    socket.broadcast.emit('driverLocationUpdate', {
      driverId: socket.id,
      location
    });
  });

  // Handle ride completion
  socket.on('completeRide', (rideId) => {
    const ride = rides.find(r => r.id === rideId);
    if (ride) {
      ride.status = 'completed';
      ride.completedAt = new Date();
      
      // Make driver available again
      const driver = drivers.find(d => d.id === ride.driverId);
      if (driver) {
        driver.isAvailable = true;
      }
      
      io.emit('rideUpdate', ride);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    // Clean up any pending rides for this socket
    rides = rides.filter(ride => ride.socketId !== socket.id);
  });
});

// REST API Routes
app.get('/api/rides/history', (req, res) => {
  const completedRides = rides.filter(r => r.status === 'completed');
  res.json(completedRides);
});

app.get('/api/rides/current', (req, res) => {
  const currentRide = rides.find(r => 
    r.status === 'requested' || r.status === 'accepted' || r.status === 'in_progress'
  );
  res.json(currentRide || null);
});

app.get('/api/drivers/nearby', (req, res) => {
  const { lat, lng } = req.query;
  // Simple distance calculation for demo
  const nearbyDrivers = drivers.filter(d => d.isAvailable);
  res.json(nearbyDrivers);
});

app.post('/api/rides/calculate-fare', (req, res) => {
  const { pickup, destination } = req.body;
  
  // Simple fare calculation (in production, use proper distance calculation)
  const basePrice = 12.50;
  const distance = Math.abs(pickup.lat - destination.lat) + Math.abs(pickup.lng - destination.lng);
  const fare = basePrice + (distance * 100 * 1.2);
  
  res.json({
    fare: Math.round(fare * 100) / 100,
    distance: Math.round(distance * 100 * 10) / 10,
    duration: Math.round(distance * 100 * 20)
  });
});

app.get('/api/user/current', (req, res) => {
  res.json({
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900'
  });
});

app.get('/api/location/geocode', (req, res) => {
  const { address } = req.query;
  // Mock geocoding response
  res.json({
    lat: 40.7128 + (Math.random() - 0.5) * 0.1,
    lng: -74.0060 + (Math.random() - 0.5) * 0.1,
    address: address
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});