import * as Location from 'expo-location';
import { Alert } from 'react-native';

export interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  country: string;
}

export const locationService = {
  async requestLocationPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Location permission is required to show your current location. Please enable it in your device settings.',
          [{ text: 'OK' }]
        );
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Error requesting location permission:', error);
      return false;
    }
  },

  async getCurrentLocation(): Promise<LocationData | null> {
    try {
      const hasPermission = await this.requestLocationPermission();
      if (!hasPermission) {
        return null;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Low,
      });

      const { latitude, longitude } = location.coords;

      // Reverse geocode to get address
      const [address] = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (address) {
        return {
          latitude,
          longitude,
          address: `${address.street || ''} ${address.city || ''}`.trim(),
          city: address.city || address.subregion || address.region || 'Unknown',
          country: address.country || 'Unknown',
        };
      }

      return {
        latitude,
        longitude,
        address: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
        city: 'Unknown',
        country: 'Unknown',
      };
    } catch (error) {
      console.error('Error getting current location:', error);
      return null;
    }
  },

  async getCurrentCity(): Promise<string> {
    try {
      const location = await this.getCurrentLocation();
      return location?.city || 'Location not available';
    } catch (error) {
      console.error('Error getting current city:', error);
      return 'Location not available';
    }
  }
};
