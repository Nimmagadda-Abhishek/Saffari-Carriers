export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  rating: number;
  totalDeliveries: number;
  totalSent: number;
  isVerified: boolean;
  createdAt: string;
}

export interface Address {
  id: string;
  userId: string;
  type: "home" | "office" | "shop" | "other";
  name: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  mobile: string;
  isDefault: boolean;
}

export interface Package {
  id: string;
  name: string;
  description?: string;
  weight: number;
  dimensions: string;
  value: number;
  images: string[];
  pickupAddress: string;
  deliveryAddress: string;
  status: 'created' | 'in-transit' | 'delivered' | 'cancelled';
  carrier?: Carrier;
  pickupOTP?: string;
  deliveryOTP?: string;
  price: number;
  insurance?: boolean;
  createdAt: string;
  estimatedDelivery?: string;
  paymentMethod?: 'online' | 'offline';
  paymentStatus?: 'pending' | 'paid';
  otpVerified?: {
    pickup: boolean;
    delivery: boolean;
  };
}

export interface Carrier {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    verified: boolean;
    phone: string;
  };
  vehicleType: string;
  carrierType: 'commercial' | 'private';
  capacity: number;
  currentLoad: number;
  location: {
    latitude: number;
    longitude: number;
  };
  route: string;
  pricePerKm: number;
  availability: 'available' | 'busy' | 'offline';
  distance: number;
  realTimeLocationEnabled: boolean;
}

export interface Trip {
  id: string;
  carrierId: string;
  route: string;
  date: string;
  time: string;
  vehicleType: string;
  carrierType: 'commercial' | 'private';
  totalCapacity: number;
  currentLoad: number;
  packageCount: number;
  maxPackages: number;
  status: 'active' | 'completed' | 'cancelled';
  packages: Package[];
  requests: any[];
  realTimeLocationEnabled: boolean;
  commissionStatus: 'pending' | 'paid';
  commissionAmount: number;
  totalEarnings: number;
  estimatedEarnings?: number;
}

export interface Issue {
  id: string;
  category: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: string;
  packageId?: string;
}

export interface Route {
  id: string;
  carrierId: string;
  from: {
    city: string;
    state: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  to: {
    city: string;
    state: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  departureDate: string;
  departureTime: string;
  arrivalTime?: string;
  vehicle: {
    type: "car" | "bike" | "truck" | "bus" | "train" | "flight";
    registration?: string;
    capacity: number;
    photos: string[];
  };
  pricing: {
    commercial: number;
    private: number;
    public: number;
  };
  availableCapacity: number;
  status: "active" | "full" | "completed" | "cancelled";
  createdAt: string;
}

export interface DeliveryRequest {
  id: string;
  senderId: string;
  carrierId: string;
  routeId: string;
  packages: Package[];
  pickupAddress: Address;
  deliveryAddress: Address;
  totalWeight: number;
  totalValue: number;
  pricing: {
    basePrice: number;
    platformFee: number;
    totalAmount: number;
  };
  status: "pending" | "accepted" | "rejected" | "pickup_scheduled" | "picked_up" | "in_transit" | "delivered" | "cancelled";
  otp: {
    pickup: string;
    delivery: string;
  };
  tracking: {
    currentLocation?: {
      latitude: number;
      longitude: number;
    };
    estimatedDelivery?: string;
    updates: TrackingUpdate[];
  };
  payment: {
    method: "upi" | "card" | "wallet" | "cod";
    status: "pending" | "paid" | "failed" | "refunded";
    transactionId?: string;
  };
  rating?: {
    senderRating?: number;
    carrierRating?: number;
    senderReview?: string;
    carrierReview?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TrackingUpdate {
  id: string;
  status: DeliveryRequest["status"];
  message: string;
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: "request" | "status_update" | "payment" | "rating" | "promotion";
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  createdAt: string;
}

export interface PaymentMethod {
  id: string;
  userId: string;
  type: "upi" | "card" | "wallet";
  details: {
    upiId?: string;
    cardLast4?: string;
    cardType?: string;
    walletProvider?: string;
  };
  isDefault: boolean;
  createdAt: string;
}