import { Route, User, Address, DeliveryRequest } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sambath',
    email: 'sambath@example.com',
    phone: '+91 9876543210',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    rating: 4.85,
    totalDeliveries: 125,
    totalSent: 45,
    isVerified: true,
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '2',
    name: 'Ashok',
    email: 'ashok@example.com',
    phone: '+91 9876543211',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 4.92,
    totalDeliveries: 89,
    totalSent: 23,
    isVerified: true,
    createdAt: '2024-02-01T00:00:00Z',
  },
];

export const mockAddresses: Address[] = [
  {
    id: '1',
    userId: '1',
    type: 'home',
    name: 'Ananth S',
    street: '52/228, Saron Street, Kuberan Nagar, Madurai',
    city: 'Madurai',
    state: 'Tamil Nadu',
    pincode: '625001',
    mobile: '7598214577, 8458652214',
    isDefault: true,
  },
  {
    id: '2',
    userId: '1',
    type: 'office',
    name: 'Sarathkumar S',
    street: '52/228, Saron Street, Kuberan Nagar, Madurai',
    city: 'Madurai',
    state: 'Tamil Nadu',
    pincode: '625001',
    mobile: '7598214577, 8458652214',
    isDefault: false,
  },
];

export const mockRoutes: Route[] = [
  {
    id: '1',
    carrierId: '1',
    from: {
      city: 'Chennai',
      state: 'Tamil Nadu',
      coordinates: { latitude: 13.0827, longitude: 80.2707 },
    },
    to: {
      city: 'Madurai',
      state: 'Tamil Nadu',
      coordinates: { latitude: 9.9252, longitude: 78.1198 },
    },
    departureDate: '2024-06-17',
    departureTime: '01:00',
    arrivalTime: '09:30',
    vehicle: {
      type: 'car',
      capacity: 50,
      photos: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop'],
    },
    pricing: {
      commercial: 80,
      private: 70,
      public: 60,
    },
    availableCapacity: 45,
    status: 'active',
    createdAt: '2024-06-15T00:00:00Z',
  },
  {
    id: '2',
    carrierId: '2',
    from: {
      city: 'Chennai',
      state: 'Tamil Nadu',
      coordinates: { latitude: 13.0827, longitude: 80.2707 },
    },
    to: {
      city: 'Madurai',
      state: 'Tamil Nadu',
      coordinates: { latitude: 9.9252, longitude: 78.1198 },
    },
    departureDate: '2024-06-17',
    departureTime: '23:59',
    arrivalTime: '09:30',
    vehicle: {
      type: 'car',
      capacity: 30,
      photos: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop'],
    },
    pricing: {
      commercial: 50,
      private: 40,
      public: 30,
    },
    availableCapacity: 25,
    status: 'active',
    createdAt: '2024-06-15T00:00:00Z',
  },
  {
    id: '3',
    carrierId: '2',
    from: {
      city: 'Chennai',
      state: 'Tamil Nadu',
      coordinates: { latitude: 13.0827, longitude: 80.2707 },
    },
    to: {
      city: 'Madurai',
      state: 'Tamil Nadu',
      coordinates: { latitude: 9.9252, longitude: 78.1198 },
    },
    departureDate: '2024-06-17',
    departureTime: '13:00',
    arrivalTime: '22:30',
    vehicle: {
      type: 'bus',
      capacity: 100,
      photos: ['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop'],
    },
    pricing: {
      commercial: 200,
      private: 180,
      public: 160,
    },
    availableCapacity: 80,
    status: 'active',
    createdAt: '2024-06-15T00:00:00Z',
  },
];

export const popularCities = [
  'Chennai',
  'Madurai',
  'Bangalore',
  'Mumbai',
  'Delhi',
  'Kolkata',
  'Hyderabad',
  'Pune',
  'Coimbatore',
  'Trichy',
  'Salem',
  'Tirunelveli',
];

export const transportTypes = [
  { id: 'all', label: 'All', icon: 'Package' },
  { id: 'car', label: 'Car', icon: 'Car' },
  { id: 'bike', label: 'Bike', icon: 'Bike' },
  { id: 'truck', label: 'Truck', icon: 'Truck' },
  { id: 'bus', label: 'Bus', icon: 'Bus' },
  { id: 'train', label: 'Train', icon: 'Train' },
  { id: 'flight', label: 'Flight', icon: 'Plane' },
];

export const productTypes = [
  'Electronics',
  'Documents',
  'Clothing',
  'Books',
  'Food Items',
  'Medicines',
  'Gifts',
  'Furniture',
  'Others',
];

export const mockDeliveryRequests: DeliveryRequest[] = [
  {
    id: '1',
    senderId: '1',
    carrierId: '1',
    routeId: '1',
    packages: [
      {
        id: '1',
        name: 'Mobile Display',
        description: 'Electronic item',
        value: 15000,
        type: 'private',
        weight: 0.5,
        dimensions: { length: 14, width: 7, height: 1 },
        photos: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop'],
      },
    ],
    pickupAddress: mockAddresses[0],
    deliveryAddress: mockAddresses[1],
    totalWeight: 0.5,
    totalValue: 15000,
    pricing: {
      basePrice: 35,
      platformFee: 5,
      totalAmount: 40,
    },
    status: 'delivered',
    otp: {
      pickup: '1234',
      delivery: '5678',
    },
    tracking: {
      estimatedDelivery: '2024-06-17T09:30:00Z',
      updates: [
        {
          id: '1',
          status: 'delivered',
          message: 'Package delivered successfully',
          location: {
            latitude: 9.9252,
            longitude: 78.1198,
            address: 'Madurai, Tamil Nadu',
          },
          timestamp: '2024-06-17T09:30:00Z',
        },
      ],
    },
    payment: {
      method: 'upi',
      status: 'paid',
      transactionId: 'TXN123456789',
    },
    rating: {
      senderRating: 5,
      carrierRating: 5,
      senderReview: 'Excellent service!',
      carrierReview: 'Great customer!',
    },
    createdAt: '2024-06-15T00:00:00Z',
    updatedAt: '2024-06-17T09:30:00Z',
  },
];