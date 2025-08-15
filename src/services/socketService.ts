import { io, Socket } from 'socket.io-client';
import { Ride, Driver } from '../types';

class SocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();

  connect() {
    this.socket = io('http://localhost:3001');
    
    this.socket.on('connect', () => {
      console.log('Connected to server');
    });

    this.socket.on('rideUpdate', (ride: Ride) => {
      this.emit('rideUpdate', ride);
    });

    this.socket.on('driverLocationUpdate', (data: { driverId: string; location: { lat: number; lng: number } }) => {
      this.emit('driverLocationUpdate', data);
    });

    this.socket.on('nearbyDrivers', (drivers: Driver[]) => {
      this.emit('nearbyDrivers', drivers);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  off(event: string, callback: Function) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      const index = eventListeners.indexOf(callback);
      if (index > -1) {
        eventListeners.splice(index, 1);
      }
    }
  }

  emit(event: string, data?: any) {
    if (this.socket) {
      this.socket.emit(event, data);
    }
    
    // Also emit to local listeners
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.forEach(callback => callback(data));
    }
  }

  requestRide(rideRequest: any) {
    this.emit('requestRide', rideRequest);
  }

  updateLocation(location: { lat: number; lng: number }) {
    this.emit('updateLocation', location);
  }

  acceptRide(rideId: string, driverId: string) {
    this.emit('acceptRide', { rideId, driverId });
  }

  completeRide(rideId: string) {
    this.emit('completeRide', rideId);
  }
}

export const socketService = new SocketService();