import React, { useState } from 'react';
import { MapPin, Navigation, DollarSign, Clock } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { socketService } from '../services/socketService';
import { apiService } from '../services/apiService';

export function BookingForm() {
  const { state, dispatch } = useApp();
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [vehicleType, setVehicleType] = useState<'economy' | 'comfort' | 'premium'>('economy');
  const [fareEstimate, setFareEstimate] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const vehicleTypes = [
    {
      id: 'economy',
      name: 'Economy',
      description: 'Affordable rides',
      multiplier: 1.0,
      icon: '🚗'
    },
    {
      id: 'comfort',
      name: 'Comfort',
      description: 'More space',
      multiplier: 1.3,
      icon: '🚙'
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'High-end vehicles',
      multiplier: 1.8,
      icon: '🚐'
    }
  ];

  const calculateFare = async () => {
    if (!pickup || !destination) return;
    
    setIsCalculating(true);
    try {
      // Mock fare calculation
      const basePrice = 12.50;
      const distance = Math.random() * 15 + 2; // 2-17 km
      const duration = Math.random() * 30 + 10; // 10-40 minutes
      
      const selectedVehicle = vehicleTypes.find(v => v.id === vehicleType);
      const fare = basePrice + (distance * 1.2 * (selectedVehicle?.multiplier || 1));
      
      setFareEstimate({
        fare: fare.toFixed(2),
        distance: distance.toFixed(1),
        duration: Math.round(duration)
      });
    } catch (error) {
      console.error('Error calculating fare:', error);
    } finally {
      setIsCalculating(false);
    }
  };

  React.useEffect(() => {
    if (pickup && destination) {
      calculateFare();
    }
  }, [pickup, destination, vehicleType]);

  const handleRequestRide = () => {
    if (!pickup || !destination) return;

    dispatch({ type: 'SET_LOADING', payload: true });

    const rideRequest = {
      pickup: {
        lat: 40.7128 + (Math.random() - 0.5) * 0.01,
        lng: -74.0060 + (Math.random() - 0.5) * 0.01,
        address: pickup
      },
      destination: {
        lat: 40.7128 + (Math.random() - 0.5) * 0.05,
        lng: -74.0060 + (Math.random() - 0.5) * 0.05,
        address: destination
      },
      vehicleType,
      userId: state.user?.id
    };

    socketService.requestRide(rideRequest);

    // Simulate ride being created
    setTimeout(() => {
      const newRide = {
        id: Date.now().toString(),
        userId: state.user?.id || '',
        pickup: rideRequest.pickup,
        destination: rideRequest.destination,
        status: 'requested' as const,
        fare: parseFloat(fareEstimate?.fare || '0'),
        distance: parseFloat(fareEstimate?.distance || '0'),
        duration: parseInt(fareEstimate?.duration || '0'),
        createdAt: new Date()
      };

      dispatch({ type: 'SET_CURRENT_RIDE', payload: newRide });
      dispatch({ type: 'SET_LOADING', payload: false });
    }, 1500);
  };

  if (state.currentRide) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Book a Ride</h2>
      
      <div className="space-y-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-5 w-5 text-blue-600" />
          <input
            type="text"
            placeholder="Pickup location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="relative">
          <Navigation className="absolute left-3 top-3 h-5 w-5 text-green-600" />
          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {vehicleTypes.map((vehicle) => (
            <button
              key={vehicle.id}
              onClick={() => setVehicleType(vehicle.id as any)}
              className={`p-4 border rounded-lg text-center transition-all duration-200 ${
                vehicleType === vehicle.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="text-2xl mb-2">{vehicle.icon}</div>
              <div className="font-medium text-sm">{vehicle.name}</div>
              <div className="text-xs text-gray-500">{vehicle.description}</div>
            </button>
          ))}
        </div>

        {fareEstimate && (
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center">
                <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-semibold">Estimated Fare</span>
              </div>
              <span className="text-xl font-bold text-green-600">
                ${fareEstimate.fare}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Distance: {fareEstimate.distance} km</span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {fareEstimate.duration} min
              </span>
            </div>
          </div>
        )}

        <button
          onClick={handleRequestRide}
          disabled={!pickup || !destination || state.isLoading || isCalculating}
          className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200"
        >
          {state.isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Finding Driver...
            </div>
          ) : (
            'Request Ride'
          )}
        </button>
      </div>
    </div>
  );
}