import React, { useEffect, useState } from 'react';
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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppStore, Place } from '@/store/appStore';
import { placesService } from './services/placesService';

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY as string | undefined;

const FromScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState<Place[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { setFromLocation } = useAppStore();
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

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

  const selectPlace = async (place: Place) => {
    setSearchText(place.description);
    setPredictions([]);
    Keyboard.dismiss();

    if (place.place_id) {
      try {
        const details = await placesService.getPlaceDetails(place.place_id);
        if (details && details.geometry && details.geometry.location) {
          setSelectedPlace({ 
            ...place, 
            latitude: details.geometry.location.lat, 
            longitude: details.geometry.location.lng 
          });
        }
      } catch (error) {
        console.error("Error getting place details:", error);
        setError("Could not get location details.");
      }
    } else {
      setSelectedPlace(place);
    }
  };

  const confirmLocation = () => {
    if (selectedPlace) {
      setFromLocation(selectedPlace);
      router.back();
    } else if (searchText.trim()) {
      // Create a place from the search text if no specific place was selected
      const manualPlace = {
        description: searchText.trim(),
        place_id: '',
      };
      setFromLocation(manualPlace);
      router.back();
    } else {
      setError("Please enter or select a location.");
    }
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
      {error && <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>}
      
      {predictions.length > 0 && (
        <View style={styles.predictionsContainer}>
          {predictions.map((p, index) => (
            <TouchableOpacity key={p.place_id || index} style={styles.listItem} onPress={() => selectPlace(p)}>
              <Text style={styles.listItemText}>{p.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={styles.mapContainer}>
        <View style={styles.webMapPlaceholder}>
          <Ionicons name="map" size={48} color="#ccc" />
          <Text style={styles.webMapText}>
            Map functionality is limited on web.
          </Text>
          <Text style={styles.webMapText}>
            Use the search above to find your location.
          </Text>
          {selectedPlace && (
            <View style={styles.selectedLocationInfo}>
              <Text style={styles.selectedLocationText}>Selected Location:</Text>
              <Text style={styles.selectedLocationDescription}>{selectedPlace.description}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.confirmButton} onPress={confirmLocation}>
          <Text style={styles.confirmButtonText}>Confirm Location</Text>
        </TouchableOpacity>
      </View>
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
    borderBottomColor: '#eee',
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  predictionsContainer: {
    maxHeight: 200,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  listItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  listItemText: {
    fontSize: 16,
    color: '#333',
  },
  mapContainer: {
    flex: 1,
    margin: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  webMapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 20,
  },
  webMapText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    fontSize: 14,
  },
  selectedLocationInfo: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#e8f5e8',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  selectedLocationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2e7d32',
    marginBottom: 4,
  },
  selectedLocationDescription: {
    fontSize: 14,
    color: '#2e7d32',
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  confirmButton: {
    backgroundColor: '#E53E3E',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FromScreen;
