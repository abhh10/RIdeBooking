import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function Map() {
  const { state } = useApp();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 relative">
        {/* Mock Map Interface */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-white" />
            </div>
            <p className="text-gray-600 font-medium">Interactive Map View</p>
            <p className="text-sm text-gray-500">Live tracking coming soon</p>
          </div>
        </div>

        {/* Mock location indicators */}
        {state.currentRide && (
          <>
            <div className="absolute top-20 left-20 w-4 h-4 bg-blue-600 rounded-full shadow-lg animate-pulse">
              <div className="absolute -top-1 -left-1 w-6 h-6 bg-blue-200 rounded-full opacity-75 animate-ping"></div>
            </div>
            
            <div className="absolute bottom-20 right-20 w-4 h-4 bg-green-600 rounded-full shadow-lg">
              <div className="absolute -top-1 -left-1 w-6 h-6 bg-green-200 rounded-full opacity-75 animate-ping"></div>
            </div>

            {state.currentRide.driver && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-yellow-500 rounded-full shadow-lg">
                <div className="absolute -top-1 -left-1 w-8 h-8 bg-yellow-200 rounded-full opacity-75 animate-pulse"></div>
              </div>
            )}
          </>
        )}

        {/* Nearby drivers */}
        {state.nearbyDrivers.length > 0 && !state.currentRide && (
          <>
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-gray-600 rounded-full shadow-sm"
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${20 + Math.random() * 60}%`
                }}
              ></div>
            ))}
          </>
        )}

        {/* Map controls */}
        <div className="absolute top-4 right-4 space-y-2">
          <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
            <span className="text-xl font-bold text-gray-600">+</span>
          </button>
          <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
            <span className="text-xl font-bold text-gray-600">-</span>
          </button>
        </div>

        {/* Current location button */}
        <button className="absolute bottom-4 right-4 w-12 h-12 bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-white hover:bg-blue-700">
          <Navigation className="h-6 w-6" />
        </button>
      </div>

      {/* Map legend */}
      {state.currentRide && (
        <div className="p-4 bg-gray-50 border-t">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-600 rounded-full mr-2"></div>
              <span>Pickup Location</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-600 rounded-full mr-2"></div>
              <span>Destination</span>
            </div>
            {state.currentRide.driver && (
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                <span>Driver</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}