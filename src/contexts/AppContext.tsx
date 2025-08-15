import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, Driver, Ride } from '../types';
import { socketService } from '../services/socketService';

interface AppState {
  user: User | null;
  currentRide: Ride | null;
  nearbyDrivers: Driver[];
  isDriverMode: boolean;
  isLoading: boolean;
  error: string | null;
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_CURRENT_RIDE'; payload: Ride | null }
  | { type: 'UPDATE_RIDE'; payload: Ride }
  | { type: 'SET_NEARBY_DRIVERS'; payload: Driver[] }
  | { type: 'TOGGLE_DRIVER_MODE' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

const initialState: AppState = {
  user: {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
  },
  currentRide: null,
  nearbyDrivers: [],
  isDriverMode: false,
  isLoading: false,
  error: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_CURRENT_RIDE':
      return { ...state, currentRide: action.payload };
    case 'UPDATE_RIDE':
      return { ...state, currentRide: action.payload };
    case 'SET_NEARBY_DRIVERS':
      return { ...state, nearbyDrivers: action.payload };
    case 'TOGGLE_DRIVER_MODE':
      return { ...state, isDriverMode: !state.isDriverMode };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    socketService.connect();

    socketService.on('rideUpdate', (ride: Ride) => {
      dispatch({ type: 'UPDATE_RIDE', payload: ride });
    });

    socketService.on('nearbyDrivers', (drivers: Driver[]) => {
      dispatch({ type: 'SET_NEARBY_DRIVERS', payload: drivers });
    });

    return () => {
      socketService.disconnect();
    };
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}