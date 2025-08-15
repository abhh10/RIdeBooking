import React, { useEffect, useState } from 'react';
import { MapPin, Navigation, Phone, MessageCircle, X, Car, Clock, DollarSign } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { socketService } from '../services/socketService';

export function RideStatus() {
  const { state, dispatch } = useApp();
  const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [estimatedArrival, setEstimatedArrival] = useState(5);

  useEffect(() => {
    const handleDriverLocationUpdate = (data: { driverId: string; location: { lat: number; lng: number } }) => {
      if (state.currentRide?.driverId === data.driverId) {
        setDriverLocation(data.location);
      }
    };

    socketService.on('driverLocationUpdate', handleDriverLocationUpdate);

    // Simulate driver assignment and status updates
    if (state.currentRide?.status === 'requested') {
      const timer = setTimeout(() => {
        const mockDriver = {
          id: 'driver-1',
          name: 'Alex Johnson',
          email: 'alex@example.com',
          phone: '+1 234 567 8901',
          vehicleType: 'Honda Civic',
          licensePlate: 'ABC 123',
          rating: 4.8,
          location: {
            lat: 40.7128 + (Math.random() - 0.5) * 0.02,
            lng: -74.0060 + (Math.random() - 0.5) * 0.02,
            address: 'Nearby'
          },
          isAvailable: false,
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
        };

        const updatedRide = {
          ...state.currentRide,
          status: 'accepted' as const,
          driverId: mockDriver.id,
          driver: mockDriver,
          acceptedAt: new Date()
        };

        dispatch({ type: 'UPDATE_RIDE', payload: updatedRide });
      }, 3000);

      return () => clearTimeout(timer);
    }

    return () => {
      socketService.off('driverLocationUpdate', handleDriverLocationUpdate);
    };
  }, [state.currentRide, dispatch]);

  // Simulate arrival countdown
  useEffect(() => {
    if (state.currentRide?.status === 'accepted') {
      const timer = setInterval(() => {
        setEstimatedArrival(prev => Math.max(0, prev - 1));
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [state.currentRide?.status]);

  const handleCancelRide = () => {
    dispatch({ type: 'SET_CURRENT_RIDE', payload: null });
  };

  const handleStartTrip = () => {
    if (state.currentRide) {
      const updatedRide = {
        ...state.currentRide,
        status: 'in_progress' as const
      };
      dispatch({ type: 'UPDATE_RIDE', payload: updatedRide });
    }
  };

  const handleCompleteTrip = () => {
    if (state.currentRide) {
      const updatedRide = {
        ...state.currentRide,
        status: 'completed' as const,
        completedAt: new Date()
      };
      dispatch({ type: 'UPDATE_RIDE', payload: updatedRide });
      
      setTimeout(() => {
        dispatch({ type: 'SET_CURRENT_RIDE', payload: null });
      }, 3000);
    }
  };

  if (!state.currentRide) {
    return null;
  }

  const getStatusColor = () => {
    switch (state.currentRide?.status) {
      case 'requested':
        return 'text-yellow-600 bg-yellow-100';
      case 'accepted':
        return 'text-blue-600 bg-blue-100';
      case 'in_progress':
        return 'text-green-600 bg-green-100';
      case 'completed':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = () => {
    switch (state.currentRide?.status) {
      case 'requested':
        return 'Finding Driver...';
      case 'accepted':
        return 'Driver Assigned';
      case 'in_progress':
        return 'On The Way';
      case 'completed':
        return 'Trip Completed';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </div>
          {state.currentRide.status === 'requested' && (
            <button
              onClick={handleCancelRide}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {state.currentRide.status === 'requested' && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Searching for nearby drivers...</p>
          </div>
        )}

        {state.currentRide.driver && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <img
                  src={state.currentRide.driver.avatar}
                  alt={state.currentRide.driver.name}
                  className="h-12 w-12 rounded-full mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {state.currentRide.driver.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {state.currentRide.driver.vehicleType} • {state.currentRide.driver.licensePlate}
                  </p>
                  <div className="flex items-center">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm text-gray-600 ml-1">
                      {state.currentRide.driver.rating}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                  <Phone className="h-5 w-5" />
                </button>
                <button className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200">
                  <MessageCircle className="h-5 w-5" />
                </button>
              </div>
            </div>

            {state.currentRide.status === 'accepted' && (
              <div className="mt-4 flex items-center justify-between bg-blue-50 rounded-lg p-3">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-blue-900">
                    Arriving in {estimatedArrival} minutes
                  </span>
                </div>
                <Car className="h-5 w-5 text-blue-600" />
              </div>
            )}
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-3 h-3 bg-blue-600 rounded-full"></div>
            <div className="ml-4 flex-1">
              <p className="text-sm font-medium text-gray-900">Pickup</p>
              <p className="text-sm text-gray-600">{state.currentRide.pickup.address}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="flex-shrink-0 w-3 h-3 bg-green-600 rounded-full"></div>
            <div className="ml-4 flex-1">
              <p className="text-sm font-medium text-gray-900">Destination</p>
              <p className="text-sm text-gray-600">{state.currentRide.destination.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between items-center bg-gray-50 rounded-lg p-4">
          <div>
            <p className="text-sm text-gray-600">Total Fare</p>
            <p className="text-xl font-bold text-green-600">${state.currentRide.fare.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">{state.currentRide.distance.toFixed(1)} km</p>
            <p className="text-sm text-gray-600">{state.currentRide.duration} min</p>
          </div>
        </div>

        {state.isDriverMode && state.currentRide.status === 'accepted' && (
          <button
            onClick={handleStartTrip}
            className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Start Trip
          </button>
        )}

        {state.isDriverMode && state.currentRide.status === 'in_progress' && (
          <button
            onClick={handleCompleteTrip}
            className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Complete Trip
          </button>
        )}

        {state.currentRide.status === 'completed' && (
          <div className="mt-4 text-center">
            <div className="text-green-600 mb-2">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                ✓
              </div>
            </div>
            <p className="text-lg font-semibold text-gray-900">Trip Completed!</p>
            <p className="text-sm text-gray-600">Thank you for riding with us</p>
          </div>
        )}
      </div>
    </div>
  );
}