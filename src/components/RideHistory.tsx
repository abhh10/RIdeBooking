import React, { useState } from 'react';
import { MapPin, Navigation, Calendar, DollarSign, Star } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function RideHistory() {
  const { state } = useApp();
  const [rides] = useState([
    {
      id: '1',
      date: '2024-01-15',
      pickup: 'Times Square, NY',
      destination: 'Central Park, NY',
      fare: 18.50,
      distance: 3.2,
      duration: 15,
      driver: 'Sarah Wilson',
      rating: 5,
      status: 'completed'
    },
    {
      id: '2',
      date: '2024-01-14',
      pickup: 'Brooklyn Bridge, NY',
      destination: 'Wall Street, NY',
      fare: 25.75,
      distance: 4.8,
      duration: 22,
      driver: 'Mike Chen',
      rating: 4,
      status: 'completed'
    },
    {
      id: '3',
      date: '2024-01-13',
      pickup: 'LaGuardia Airport, NY',
      destination: 'Manhattan Hotel, NY',
      fare: 45.20,
      distance: 12.5,
      duration: 35,
      driver: 'Emma Davis',
      rating: 5,
      status: 'completed'
    }
  ]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Ride History</h2>
      
      <div className="space-y-4">
        {rides.map((ride) => (
          <div key={ride.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm text-gray-600">{formatDate(ride.date)}</span>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-green-600">${ride.fare.toFixed(2)}</p>
                <p className="text-sm text-gray-500">{ride.distance} km • {ride.duration} min</p>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-600 rounded-full mr-3"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">From</p>
                  <p className="text-sm text-gray-600">{ride.pickup}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-600 rounded-full mr-3"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">To</p>
                  <p className="text-sm text-gray-600">{ride.destination}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-900">Driver: {ride.driver}</p>
              </div>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < ride.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button className="text-blue-600 hover:text-blue-700 font-medium">
          Load more rides
        </button>
      </div>
    </div>
  );
}