import axios from 'axios';
import { RideRequest, User, Driver } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const apiService = {
  // User endpoints
  async getCurrentUser(): Promise<User> {
    const response = await api.get('/user/current');
    return response.data;
  },

  async updateUserProfile(data: Partial<User>): Promise<User> {
    const response = await api.put('/user/profile', data);
    return response.data;
  },

  // Ride endpoints
  async requestRide(rideRequest: RideRequest) {
    const response = await api.post('/rides/request', rideRequest);
    return response.data;
  },

  async getRideHistory() {
    const response = await api.get('/rides/history');
    return response.data;
  },

  async getCurrentRide() {
    const response = await api.get('/rides/current');
    return response.data;
  },

  async cancelRide(rideId: string) {
    const response = await api.post(`/rides/${rideId}/cancel`);
    return response.data;
  },

  // Driver endpoints
  async getNearbyDrivers(lat: number, lng: number): Promise<Driver[]> {
    const response = await api.get(`/drivers/nearby?lat=${lat}&lng=${lng}`);
    return response.data;
  },

  async getDriverRides() {
    const response = await api.get('/driver/rides');
    return response.data;
  },

  async acceptRide(rideId: string) {
    const response = await api.post(`/driver/rides/${rideId}/accept`);
    return response.data;
  },

  // Location endpoints
  async geocodeAddress(address: string) {
    const response = await api.get(`/location/geocode?address=${encodeURIComponent(address)}`);
    return response.data;
  },

  async reverseGeocode(lat: number, lng: number) {
    const response = await api.get(`/location/reverse?lat=${lat}&lng=${lng}`);
    return response.data;
  },

  async calculateFare(pickup: { lat: number; lng: number }, destination: { lat: number; lng: number }) {
    const response = await api.post('/rides/calculate-fare', { pickup, destination });
    return response.data;
  }
};