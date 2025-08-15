export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface Driver extends User {
  vehicleType: string;
  licensePlate: string;
  rating: number;
  location: Location;
  isAvailable: boolean;
}

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface Ride {
  id: string;
  userId: string;
  driverId?: string;
  pickup: Location;
  destination: Location;
  status: 'requested' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  fare: number;
  distance: number;
  duration: number;
  createdAt: Date;
  acceptedAt?: Date;
  completedAt?: Date;
  driver?: Driver;
}

export interface RideRequest {
  pickup: Location;
  destination: Location;
  vehicleType: 'economy' | 'comfort' | 'premium';
}