import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Fallback for when expo-maps is not available
let ExpoMapView: any;
let Marker: any;
let Polyline: any;

try {
  const expoMaps = require('expo-maps');
  ExpoMapView = expoMaps.MapView;
  Marker = expoMaps.Marker;
  Polyline = expoMaps.Polyline;
} catch (error) {
  // Fallback components
  ExpoMapView = ({ children, style, ...props }: any) => (
    <View style={[styles.fallbackContainer, style]}>
      <Text style={styles.fallbackText}>Map View</Text>
      <Text style={styles.fallbackSubtext}>Install expo-maps for full functionality</Text>
      {children}
    </View>
  );
  Marker = ({ children }: any) => <View>{children}</View>;
  Polyline = () => null;
}

// Types shared across implementations
export interface Region {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface MarkerProps {
  coordinate: {
    latitude: number;
    longitude: number;
  };
  title?: string;
  description?: string;
}

export interface PolylineProps {
  coordinates: { latitude: number; longitude: number }[];
  strokeColor?: string;
  strokeWidth?: number;
}

export interface MapViewProps {
  style?: any;
  initialRegion?: Region;
  region?: Region;
  onRegionChangeComplete?: (region: Region) => void;
  showsUserLocation?: boolean;
  showsMyLocationButton?: boolean;
  children?: React.ReactNode;
}

const MapView = React.forwardRef<any, MapViewProps>(({ style, children, ...props }, ref) => {
  return (
    <ExpoMapView style={[styles.container, style]} {...props}>
      {children}
    </ExpoMapView>
  );
});

export { Marker, Polyline };
export default MapView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fallbackContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  fallbackText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  fallbackSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
