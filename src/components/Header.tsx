import React from 'react';
import { User, Menu, Car, MapPin } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function Header() {
  const { state, dispatch } = useApp();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Car className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">RideNow</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => dispatch({ type: 'TOGGLE_DRIVER_MODE' })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                state.isDriverMode
                  ? 'bg-green-100 text-green-800 hover:bg-green-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {state.isDriverMode ? (
                <>
                  <Car className="h-4 w-4 inline mr-2" />
                  Driver Mode
                </>
              ) : (
                <>
                  <MapPin className="h-4 w-4 inline mr-2" />
                  Rider Mode
                </>
              )}
            </button>

            <div className="flex items-center space-x-3">
              {state.user?.avatar ? (
                <img
                  src={state.user.avatar}
                  alt={state.user.name}
                  className="h-8 w-8 rounded-full"
                />
              ) : (
                <User className="h-8 w-8 text-gray-400" />
              )}
              <span className="hidden sm:block text-sm font-medium text-gray-700">
                {state.user?.name}
              </span>
            </div>

            <button className="p-2 rounded-md text-gray-400 hover:text-gray-500">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}