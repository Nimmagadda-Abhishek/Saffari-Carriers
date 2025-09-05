import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Keyboard,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppStore, Place } from '@/store/appStore';
import { placesService } from './services/placesService';
import MapView, { Marker, Region } from '@/components/MapView';
import * as Location from 'expo-location';
import Constants from 'expo-constants';

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY as string | undefined;

const FromScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState<Place[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const { setFromLocation } = useAppStore();
  const [region, setRegion] = useState<Region | undefined>(undefined);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const mapRef = useRef<MapView>(null);
  const [isExpoGo, setIsExpoGo] = useState(false);

  useEffect(() => {
    // Check if running in Expo Go
    setIsExpoGo(Constants.appOwnership === 'expo');
    
    // Initialize location
    initializeLocation();
  }, []);

  const initializeLocation = async () => {
    try {
      // Check API key configuration
      if (!GOOGLE_API_KEY) {
        setMapError('Google Maps API key not configured');
        // Set default region
        setRegion({
          latitude: 12.9716,
          longitude: 77.5946,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
        return;
      }

      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        setMapError('Location permission denied. Using default location.');
        setRegion({
          latitude: 12.9716,
          longitude: 77.5946,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
        return;
      }

      // Get current location
      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Low,
      });
      
      const newRegion = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      };
      
      setRegion(newRegion);
      reverseGeocode(newRegion.latitude, newRegion.longitude);
      
    } catch (error) {
      console.error('Error initializing location:', error);
      setMapError('Error getting location. Using default.');
      setRegion({
        latitude: 12.9716,
        longitude: 77.5946,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });
    }
  };

  useEffect(() => {
    if (!GOOGLE_API_KEY) {
      setError('Google API key not configured');
      return;
    }
    
    if (searchText.trim().length < 3) {
      setPredictions([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);
        const results = await placesService.getPlacePredictions(searchText);
        setPredictions(
          results.map((p) => ({ description: p.description, place_id: p.place_id }))
        );
      } catch (e: any) {
        if (e.name === 'AbortError') return;
        console.error('Google Places API error:', e);
        setError('Unable to fetch location suggestions. Please try again.');
        setPredictions([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      clearTimeout(timeout);
    };
  }, [searchText, GOOGLE_API_KEY]);

  const reverseGeocode = async (latitude: number, longitude: number) => {
    try {
      const result = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (result.length > 0) {
        const address = result[0];
        const formattedAddress = `${address.name || ''} ${address.street || ''}, ${address.city || ''}`.trim();
        setSearchText(formattedAddress);
        setSelectedPlace({
          description: formattedAddress,
          place_id: '',
          latitude,
          longitude,
        });
      }
    } catch (error) {
      console.error('Error reverse geocoding:', error);
    }
  };

  const selectPlace = async (place: Place) => {
    setSearchText(place.description);
    setPredictions([]);
    Keyboard.dismiss();

    if (place.place_id) {
      try {
        const details = await placesService.getPlaceDetails(place.place_id);
        if (details && details.geometry && details.geometry.location) {
          const newRegion = {
            latitude: details.geometry.location.lat,
            longitude: details.geometry.location.lng,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          };
          setRegion(newRegion);
          setSelectedPlace({ 
            ...place, 
            latitude: newRegion.latitude, 
            longitude: newRegion.longitude 
          });
          if (mapRef.current) {
            mapRef.current.animateToRegion(newRegion, 1000);
          }
        }
      } catch (error) {
        console.error("Error getting place details:", error);
        setError("Could not get location details.");
      }
    }
  };

  const onRegionChangeComplete = (newRegion: Region) => {
    setRegion(newRegion);
    reverseGeocode(newRegion.latitude, newRegion.longitude);
  };

  const confirmLocation = () => {
    if (selectedPlace) {
      setFromLocation(selectedPlace);
      router.back();
    } else if (region) {
      // Use current map center if no place selected
      const currentPlace: Place = {
        description: searchText || `${region.latitude.toFixed(4)}, ${region.longitude.toFixed(4)}`,
        place_id: '',
        latitude: region.latitude,
        longitude: region.longitude,
      };
      setFromLocation(currentPlace);
      router.back();
    } else {
      setError("Please select a location or wait for map to load.");
    }
  };

  const renderMapWarning = () => {
    if (isExpoGo) {
      return (
        <View style={styles.warningContainer}>
          <Ionicons name="warning" size={24} color="#f39c12" />
          <Text style={styles.warningText}>
            Maps are limited in Expo Go. Create a development build for full functionality.
          </Text>
        </View>
      );
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#E53E3E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Set Starting Point</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for a location"
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#999"
        />
      </View>

      {loading && <ActivityIndicator size="small" color="#E53E3E" />}
      {error && <Text style={styles.errorText}>{error}</Text>}
      {mapError && <Text style={styles.warningText}>{mapError}</Text>}
      
      {renderMapWarning()}

      {predictions.length > 0 && (
        <View style={styles.predictionsContainer}>
          {predictions.map((p) => (
            <TouchableOpacity key={p.place_id} style={styles.listItem} onPress={() => selectPlace(p)}>
              <Text style={styles.listItemText}>{p.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={styles.mapContainer}>
        {region ? (
          <MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={region}
            onRegionChangeComplete={onRegionChangeComplete}
            showsUserLocation={true}
            showsMyLocationButton={true}
          >
            <Marker 
              coordinate={{ 
                latitude: region.latitude, 
                longitude: region.longitude 
              }} 
            />
          </MapView>
        ) : (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#E53E3E" />
            <Text style={styles.loadingText}>Loading map...</Text>
          </View>
        )}
        <View style={styles.markerFixed}>
          <Ionicons name="location" size={40} color="#E53E3E" />
        </View>
      </View>
      
      <TouchableOpacity style={styles.confirmButton} onPress={confirmLocation}>
        <Text style={styles.confirmButtonText}>Confirm Location</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    height: 50,
  },
  predictionsContainer: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  listItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  listItemText: {
    fontSize: 16,
    color: '#333',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerFixed: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButton: {
    backgroundColor: '#E53E3E',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
    borderRadius: 8,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  warningContainer: {
    backgroundColor: '#fff3cd',
    padding: 12,
    margin: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  warningText: {
    color: '#856404',
    marginLeft: 8,
    flex: 1,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    margin: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
});

export default FromScreen;
