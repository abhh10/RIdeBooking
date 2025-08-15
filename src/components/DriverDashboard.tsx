import React, { useState, useEffect } from 'react';
import { Car, MapPin, DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Ride } from '../types';

export function DriverDashboard() {
  const { state, dispatch } = useApp();
  const [availableRides, setAvailableRides] = useState<Ride[]>([]);
  const [earnings, setEarnings] = useState(145.50);
  const [tripsToday, setTripsToday] = useState(8);

  useEffect(() => {
    // Simulate incoming ride requests
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newRide: Ride = {
          id: Date.now().toString(),
          userId: 'user-' + Math.floor(Math.random() * 1000),
          pickup: {
            lat: 40.7128 + (Math.random() - 0.5) * 0.05,
            lng: -74.0060 + (Math.random() - 0.5) * 0.05,
            address: '123 Main St, New York, NY'
          },
          destination: {
            lat: 40.7128 + (Math.random() - 0.5) * 0.1,
            lng: -74.0060 + (Math.random() - 0.5) * 0.1,
            address: '456 Broadway, New York, NY'
          },
          status: 'requested',
          fare: Math.round((Math.random() * 20 + 10) * 100) / 100,
          distance: Math.round((Math.random() * 15 + 2) * 10) / 10,
          duration: Math.round(Math.random() * 30 + 10),
          createdAt: new Date()
        };

        setAvailableRides(prev => [newRide, ...prev.slice(0, 2)]);

        // Auto-remove ride after 30 seconds
        setTimeout(() => {
          setAvailableRides(prev => prev.filter(r => r.id !== newRide.id));
        }, 30000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleAcceptRide = (ride: Ride) => {
    const acceptedRide = {
      ...ride,
      status: 'accepted' as const,
      driverId: 'current-driver',
      acceptedAt: new Date(),
      driver: {
        id: 'current-driver',
        name: 'Alex Johnson',
        email: 'alex@example.com',
        phone: '+1 234 567 8901',
        vehicleType: 'Honda Civic',
        licensePlate: 'ABC 123',
        rating: 4.8,
        location: {
          lat: 40.7128,
          lng: -74.0060,
          address: 'Current Location'
        },
        isAvailable: false,
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
      }
    };

    dispatch({ type: 'SET_CURRENT_RIDE', payload: acceptedRide });
    setAvailableRides(prev => prev.filter(r => r.id !== ride.id));
  };

  const handleDeclineRide = (rideId: string) => {
    setAvailableRides(prev => prev.filter(r => r.id !== rideId));
  };

  if (!state.isDriverMode) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Driver Stats */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Driver Dashboard</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-900">Today's Earnings</p>
                <p className="text-2xl font-bold text-green-600">${earnings.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center">
              <Car className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-900">Trips Today</p>
                <p className="text-2xl font-bold text-blue-600">{tripsToday}</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-purple-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-purple-900">Online Time</p>
                <p className="text-2xl font-bold text-purple-600">5h 23m</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Available Rides */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Available Rides</h3>
        
        {availableRides.length === 0 ? (
          <div className="text-center py-8">
            <Car className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No rides available right now</p>
            <p className="text-sm text-gray-400">New rides will appear here automatically</p>
          </div>
        ) : (
          <div className="space-y-4">
            {availableRides.map((ride) => (
              <div key={ride.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <MapPin className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="text-sm font-medium text-gray-900">Pickup</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">{ride.pickup.address}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">${ride.fare.toFixed(2)}</p>
                    <p className="text-sm text-gray-500">{ride.distance.toFixed(1)} km</p>
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  <MapPin className="h-4 w-4 text-green-600 mr-2" />
                  <span className="text-sm font-medium text-gray-900">Destination</span>
                </div>
                <p className="text-sm text-gray-600 ml-6 mb-4">{ride.destination.address}</p>

                <div className="flex justify-between items-center">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {ride.duration} min trip
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleDeclineRide(ride.id)}
                      className="flex items-center px-4 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Decline
                    </button>
                    <button
                      onClick={() => handleAcceptRide(ride)}
                      className="flex items-center px-4 py-2 text-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Accept
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}