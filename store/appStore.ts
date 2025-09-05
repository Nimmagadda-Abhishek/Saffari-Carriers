import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Address, DeliveryRequest, Route } from '@/types';

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // Search state
  searchHistory: SearchHistoryItem[];
  recentSearches: SearchHistoryItem[];
  
  // Location state
  currentLocation: string;
  userLocation: {
    latitude: number;
    longitude: number;
    address: string;
    city: string;
  } | null;

  // From/To selections for search
  fromLocation: Place | null;
  toLocation: Place | null;
  
  // Addresses
  addresses: Address[];
  selectedAddress: Address | null;
  
  // Routes and requests
  routes: Route[];
  deliveryRequests: DeliveryRequest[];
  
  // UI state
  isLoading: boolean;
  error: string | null;
}

export interface Place {
  description: string;
  place_id: string;
}

interface SearchHistoryItem {
  id: string;
  from: string;
  to: string;
  date: string;
  transportType?: string;
  createdAt: string;
}

interface AppActions {
  // User actions
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  
  // Search actions
  addSearchHistory: (search: Omit<SearchHistoryItem, 'id' | 'createdAt'>) => void;
  clearSearchHistory: () => void;
  
  // Location actions
  setCurrentLocation: (location: string) => void;
  setUserLocation: (loc: { latitude: number; longitude: number; address: string; city: string } | null) => void;
  setFromLocation: (place: Place | null) => void;
  setToLocation: (place: Place | null) => void;
  
  // Address actions
  setAddresses: (addresses: Address[]) => void;
  addAddress: (address: Address) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setSelectedAddress: (address: Address | null) => void;
  
  // Route actions
  setRoutes: (routes: Route[]) => void;
  addRoute: (route: Route) => void;
  
  // Request actions
  setDeliveryRequests: (requests: DeliveryRequest[]) => void;
  addDeliveryRequest: (request: DeliveryRequest) => void;
  updateDeliveryRequest: (id: string, request: Partial<DeliveryRequest>) => void;
  
  // UI actions
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Persistence actions
  loadPersistedData: () => Promise<void>;
  persistData: () => Promise<void>;
}

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  searchHistory: [],
  recentSearches: [],
  currentLocation: 'Chennai, Tamil Nadu',
  userLocation: null,
  addresses: [],
  selectedAddress: null,
  routes: [],
  deliveryRequests: [],
  isLoading: false,
  error: null,
  fromLocation: null,
  toLocation: null,
};

export const useAppStore = create<AppState & AppActions>((set, get) => ({
  ...initialState,
  
  // User actions
  setUser: (user) => set({ user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  
  // Search actions
  addSearchHistory: (search) => {
    const newSearch: SearchHistoryItem = {
      ...search,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    set((state) => ({
      searchHistory: [newSearch, ...state.searchHistory.slice(0, 9)], // Keep only 10 recent
      recentSearches: [newSearch, ...state.recentSearches.slice(0, 4)], // Keep only 5 recent
    }));
    
    get().persistData();
  },
  
  clearSearchHistory: () => {
    set({ searchHistory: [], recentSearches: [] });
    get().persistData();
  },
  
  // Location actions
  setCurrentLocation: (currentLocation) => {
    set({ currentLocation });
    get().persistData();
  },

  setUserLocation: (loc) => set({ userLocation: loc, currentLocation: loc?.city || get().currentLocation }),
  setFromLocation: (place) => set({ fromLocation: place }),
  setToLocation: (place) => set({ toLocation: place }),
  
  // Address actions
  setAddresses: (addresses) => set({ addresses }),
  
  addAddress: (address) => {
    set((state) => ({
      addresses: [...state.addresses, address],
    }));
    get().persistData();
  },
  
  updateAddress: (id, updatedAddress) => {
    set((state) => ({
      addresses: state.addresses.map((addr) =>
        addr.id === id ? { ...addr, ...updatedAddress } : addr
      ),
    }));
    get().persistData();
  },
  
  deleteAddress: (id) => {
    set((state) => ({
      addresses: state.addresses.filter((addr) => addr.id !== id),
      selectedAddress: state.selectedAddress?.id === id ? null : state.selectedAddress,
    }));
    get().persistData();
  },
  
  setSelectedAddress: (selectedAddress) => set({ selectedAddress }),
  
  // Route actions
  setRoutes: (routes) => set({ routes }),
  addRoute: (route) => set((state) => ({ routes: [...state.routes, route] })),
  
  // Request actions
  setDeliveryRequests: (deliveryRequests) => set({ deliveryRequests }),
  
  addDeliveryRequest: (request) => {
    set((state) => ({
      deliveryRequests: [...state.deliveryRequests, request],
    }));
  },
  
  updateDeliveryRequest: (id, updatedRequest) => {
    set((state) => ({
      deliveryRequests: state.deliveryRequests.map((req) =>
        req.id === id ? { ...req, ...updatedRequest } : req
      ),
    }));
  },
  
  // UI actions
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  
  // Persistence actions
  loadPersistedData: async () => {
    try {
      const [
        storedSearchHistory,
        storedLocation,
        storedAddresses,
      ] = await Promise.all([
        AsyncStorage.getItem('searchHistory'),
        AsyncStorage.getItem('currentLocation'),
        AsyncStorage.getItem('addresses'),
      ]);
      
      const updates: Partial<AppState> = {};
      
      if (storedSearchHistory) {
        const searchHistory = JSON.parse(storedSearchHistory);
        updates.searchHistory = searchHistory;
        updates.recentSearches = searchHistory.slice(0, 5);
      }
      
      if (storedLocation) {
        updates.currentLocation = storedLocation;
      }
      
      if (storedAddresses) {
        updates.addresses = JSON.parse(storedAddresses);
      }
      
      set(updates);
    } catch (error) {
      console.error('Failed to load persisted data:', error);
    }
  },
  
  persistData: async () => {
    try {
      const { searchHistory, currentLocation, addresses } = get();
      
      await Promise.all([
        AsyncStorage.setItem('searchHistory', JSON.stringify(searchHistory)),
        AsyncStorage.setItem('currentLocation', currentLocation),
        AsyncStorage.setItem('addresses', JSON.stringify(addresses)),
      ]);
    } catch (error) {
      console.error('Failed to persist data:', error);
    }
  },
}));

// Initialize persisted data on app start
useAppStore.getState().loadPersistedData();