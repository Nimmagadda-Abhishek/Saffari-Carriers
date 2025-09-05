import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker, Polyline, Region } from '@teovilla/react-native-web-maps';

export { Marker, Polyline, Region };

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
  googleMapsApiKey?: string;
}

const WebMapView = React.forwardRef<any, MapViewProps>(({ style, children, ...props }, ref) => {
  return (
    <MapView
      style={[styles.container, style]}
      googleMapsApiKey={process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}
      {...props}
    >
      {children}
    </MapView>
  );
});

export default WebMapView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});