import React from 'react';
import { AppProvider } from './contexts/AppContext';
import { Header } from './components/Header';
import { BookingForm } from './components/BookingForm';
import { RideStatus } from './components/RideStatus';
import { DriverDashboard } from './components/DriverDashboard';
import { Map } from './components/Map';
import { RideHistory } from './components/RideHistory';
import { useApp } from './contexts/AppContext';

function AppContent() {
  const { state } = useApp();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {state.isDriverMode ? (
              <DriverDashboard />
            ) : (
              <>
                {!state.currentRide && <BookingForm />}
                <RideStatus />
                {!state.currentRide && <RideHistory />}
              </>
            )}
          </div>
          
          <div className="lg:sticky lg:top-8 lg:self-start">
            <Map />
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;