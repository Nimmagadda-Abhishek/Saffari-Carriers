import { Place } from '@/store/appStore';
import { Platform } from 'react-native';

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
// Prefer proxy if provided. Otherwise:
// - On web: use localhost proxy to avoid CORS
// - On native (Android/iOS): call Google APIs directly (no CORS on native)
const PLACES_BASE_URL = process.env.EXPO_PUBLIC_PLACES_PROXY_BASE_URL
  ? process.env.EXPO_PUBLIC_PLACES_PROXY_BASE_URL
  : Platform.OS === 'web'
    ? 'http://localhost:3000'
    : 'https://maps.googleapis.com';

export interface PlacesPrediction {
  description: string;
  place_id: string;
  structured_formatting?: {
    main_text: string;
    secondary_text: string;
  };
}

export interface PlacesResponse {
  predictions: PlacesPrediction[];
  status: string;
  error_message?: string;
}

export const placesService = {
  async getPlacePredictions(input: string): Promise<PlacesPrediction[]> {
    if (!GOOGLE_API_KEY) {
      throw new Error('Google API key not configured');
    }

    if (!input.trim() || input.trim().length < 3) {
      return [];
    }

    try {
      const url = `${PLACES_BASE_URL}/maps/api/place/autocomplete/json?input=${encodeURIComponent(
        input
      )}&key=${GOOGLE_API_KEY}&types=geocode&components=country:in`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: PlacesResponse = await response.json();
      
      if (data.status === 'ZERO_RESULTS') {
        return [];
      }
      if (data.status !== 'OK') {
        throw new Error(data.error_message || `API Error: ${data.status}`);
      }

      return data.predictions;
    } catch (error) {
      console.error('Error fetching place predictions:', error);
      throw error;
    }
  },

  async getPlaceDetails(placeId: string): Promise<any> {
    if (!GOOGLE_API_KEY) {
      throw new Error('Google API key not configured');
    }

    try {
      const url = `${PLACES_BASE_URL}/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_API_KEY}&fields=geometry,formatted_address,name`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.status !== 'OK') {
        throw new Error(data.error_message || `API Error: ${data.status}`);
      }

      return data.result;
    } catch (error) {
      console.error('Error fetching place details:', error);
      throw error;
    }
  }
};
