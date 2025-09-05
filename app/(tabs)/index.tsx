import React, { useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView, { Marker, Polyline } from "@/components/MapView";
import { tokens } from "@/constants/tokens";
import { router } from "expo-router";

// ----- Mock Data (Phase 1/2) -----
const carrierTrip = {
  carrierId: "user123",
  origin: {
    lat: 17.3850,
    lng: 78.4867,
    city: "Hyderabad",
  },
  destination: {
    lat: 28.7041,
    lng: 77.1025,
    city: "Delhi",
  },
  route: [
    { lat: 17.3850, lng: 78.4867 },
    { lat: 18.5204, lng: 79.8971 },
    { lat: 19.0760, lng: 72.8777 },
    { lat: 21.1458, lng: 79.0882 },
    { lat: 23.0225, lng: 72.5714 },
    { lat: 25.4358, lng: 81.8463 },
    { lat: 26.9124, lng: 75.7873 },
    { lat: 28.7041, lng: 77.1025 },
  ],
  travelDate: "2024-03-15",
  capacity: "10kg",
};

interface SenderPin {
  id: string;
  name: string;
  rating: number;
  price: number;
  pickup: { lat: number; lng: number; address: string };
  delivery: { lat: number; lng: number; address: string };
  package: { weight: string; description: string; value: number };
  instructions?: string;
}

const senderPins: SenderPin[] = [
  {
    id: "s1",
    name: "Arun Kumar",
    rating: 4.7,
    price: 500,
    pickup: { lat: 17.4065, lng: 78.4772, address: "Secunderabad, Hyderabad" },
    delivery: { lat: 28.6139, lng: 77.2090, address: "Connaught Place, Delhi" },
    package: { weight: "2kg", description: "Documents", value: 5000 },
    instructions: "Handle with care",
  },
  {
    id: "s2",
    name: "Priya Singh",
    rating: 4.9,
    price: 850,
    pickup: { lat: 18.5204, lng: 79.8971, address: "Nizamabad Road" },
    delivery: { lat: 28.6304, lng: 77.2177, address: "New Delhi" },
    package: { weight: "1kg", description: "Small parcel", value: 2000 },
  },
  {
    id: "s3",
    name: "Vikram Rao",
    rating: 4.6,
    price: 1200,
    pickup: { lat: 26.9124, lng: 75.7873, address: "Jaipur" },
    delivery: { lat: 28.5355, lng: 77.3910, address: "Noida" },
    package: { weight: "5kg", description: "Clothes", value: 3000 },
  },
];

// ----- Helpers -----
function regionFromCoordinates(coords: { lat: number; lng: number }[]) {
  const lats = coords.map((c) => c.lat);
  const lngs = coords.map((c) => c.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const latitude = (minLat + maxLat) / 2;
  const longitude = (minLng + maxLng) / 2;
  // Add padding to deltas
  const latitudeDelta = Math.max(0.5, (maxLat - minLat) * 1.4 || 2);
  const longitudeDelta = Math.max(0.5, (maxLng - minLng) * 1.4 || 2);
  return { latitude, longitude, latitudeDelta, longitudeDelta };
}

export default function HomeScreen() {
  const [mode, setMode] = useState<"carrier" | "sender">("carrier");
  const [selected, setSelected] = useState<SenderPin | null>(null);

  const initialRegion = useMemo(
    () => regionFromCoordinates([carrierTrip.origin, carrierTrip.destination]),
    []
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Panel - 30% */}
      <View style={styles.topPanel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Apna Couriers</Text>
          <View style={styles.modeSwitch}>
            <TouchableOpacity
              style={[styles.modeButton, mode === "carrier" && styles.modeActive]}
              onPress={() => setMode("carrier")}
            >
              <Text style={[styles.modeText, mode === "carrier" && styles.modeTextActive]}>Carrier</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modeButton, mode === "sender" && styles.modeActive]}
              onPress={() => setMode("sender")}
            >
              <Text style={[styles.modeText, mode === "sender" && styles.modeTextActive]}>Sender</Text>
            </TouchableOpacity>
          </View>
        </View>

        {mode === "carrier" ? (
          <View style={styles.infoRow}>
            <View style={styles.infoCol}>
              <Text style={styles.label}>Route</Text>
              <Text style={styles.value}>
                {carrierTrip.origin.city} → {carrierTrip.destination.city}
              </Text>
            </View>
            <View style={styles.infoCol}>
              <Text style={styles.label}>Capacity</Text>
              <Text style={styles.value}>{carrierTrip.capacity}</Text>
            </View>
            <View style={styles.infoCol}>
              <Text style={styles.label}>Travel date</Text>
              <Text style={styles.value}>{carrierTrip.travelDate}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.infoRow}>
            <View style={[styles.infoCol, { flex: 2 }]}>
              <Text style={styles.label}>Create a request</Text>
              <Text style={styles.value}>Set pickup, delivery and price</Text>
            </View>
            <TouchableOpacity style={styles.primaryBtn} onPress={()=> router.push('/send')}>
              <Text style={styles.primaryBtnText}>New Request</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Map - 70% */}
      <View style={styles.mapWrapper}>
        <MapView
          style={StyleSheet.absoluteFill}
          initialRegion={initialRegion}
          showsUserLocation
          showsMyLocationButton
        >
          {/* Carrier route */}
          <Polyline
            coordinates={carrierTrip.route.map((p) => ({ latitude: p.lat, longitude: p.lng }))}
            strokeColor={tokens.colors.primary.main}
            strokeWidth={4}
          />

          {/* Origin/Destination markers */}
          <Marker coordinate={{ latitude: carrierTrip.origin.lat, longitude: carrierTrip.origin.lng }}>
            <View style={styles.dotMarker} />
          </Marker>
          <Marker coordinate={{ latitude: carrierTrip.destination.lat, longitude: carrierTrip.destination.lng }}>
            <View style={[styles.dotMarker, { backgroundColor: tokens.colors.secondary.main }]} />
          </Marker>

          {/* Sender price markers */}
          {senderPins.map((s) => (
            <Marker
              key={s.id}
              coordinate={{ latitude: s.pickup.lat, longitude: s.pickup.lng }}
              onPress={() => setSelected(s)}
            >
              <View style={styles.priceMarker}>
                <Text style={styles.priceText}>₹{s.price}</Text>
              </View>
            </Marker>
          ))}
        </MapView>
      </View>

      {/* Sender details modal */}
      <Modal transparent visible={!!selected} animationType="slide" onRequestClose={() => setSelected(null)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {selected && (
              <ScrollView>
                <Text style={styles.modalTitle}>{selected.name} • ⭐ {selected.rating.toFixed(1)}</Text>
                <View style={styles.modalRow}>
                  <Text style={styles.modalLabel}>Pickup</Text>
                  <Text style={styles.modalValue}>{selected.pickup.address}</Text>
                </View>
                <View style={styles.modalRow}>
                  <Text style={styles.modalLabel}>Delivery</Text>
                  <Text style={styles.modalValue}>{selected.delivery.address}</Text>
                </View>
                <View style={styles.modalRow}>
                  <Text style={styles.modalLabel}>Package</Text>
                  <Text style={styles.modalValue}>
                    {selected.package.weight} • {selected.package.description} • ₹{selected.package.value}
                  </Text>
                </View>
                <View style={styles.modalRow}>
                  <Text style={styles.modalLabel}>Offered price</Text>
                  <Text style={[styles.modalValue, { color: tokens.colors.primary.main, fontWeight: "700" }]}>₹{selected.price}</Text>
                </View>
                {selected.instructions && (
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Notes</Text>
                    <Text style={styles.modalValue}>{selected.instructions}</Text>
                  </View>
                )}
                <View style={styles.modalActions}>
                  <TouchableOpacity style={styles.secondaryBtn} onPress={() => setSelected(null)}>
                    <Text style={styles.secondaryBtnText}>Decline</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={() => {
                      console.log("Accepted", selected.id);
                      setSelected(null);
                    }}
                  >
                    <Text style={styles.primaryBtnText}>Accept</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.white,
  },
  topPanel: {
    flex: 3, // 30%
    paddingHorizontal: tokens.spacing.xl,
    paddingTop: tokens.spacing.lg,
    paddingBottom: tokens.spacing.md,
  },
  panelHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: tokens.spacing.md,
  },
  panelTitle: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.gray[800],
  },
  modeSwitch: {
    flexDirection: "row",
    backgroundColor: tokens.colors.gray[100],
    borderRadius: tokens.borderRadius.full,
    padding: 4,
  },
  modeButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: tokens.borderRadius.full,
  },
  modeActive: {
    backgroundColor: tokens.colors.white,
    ...tokens.shadows.sm,
  },
  modeText: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.gray[600],
    fontWeight: tokens.fontWeight.medium,
  },
  modeTextActive: {
    color: tokens.colors.gray[800],
    fontWeight: tokens.fontWeight.semibold,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.spacing.lg,
  },
  infoCol: {
    flex: 1,
  },
  label: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.gray[500],
    marginBottom: 4,
  },
  value: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.gray[800],
    fontWeight: tokens.fontWeight.semibold,
  },
  mapWrapper: {
    flex: 7, // 70%
    borderTopWidth: 1,
    borderColor: tokens.colors.gray[200],
    overflow: "hidden",
  },
  dotMarker: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: tokens.colors.primary.main,
    borderWidth: 2,
    borderColor: tokens.colors.white,
  },
  priceMarker: {
    backgroundColor: tokens.colors.black,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: tokens.borderRadius.full,
    borderWidth: 1,
    borderColor: tokens.colors.white,
  },
  priceText: {
    color: tokens.colors.white,
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.bold,
  },
  primaryBtn: {
    backgroundColor: tokens.colors.primary.main,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.borderRadius.lg,
  },
  primaryBtnText: {
    color: tokens.colors.white,
    fontWeight: tokens.fontWeight.semibold,
  },
  secondaryBtn: {
    backgroundColor: tokens.colors.gray[100],
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.borderRadius.lg,
  },
  secondaryBtnText: {
    color: tokens.colors.gray[800],
    fontWeight: tokens.fontWeight.semibold,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: tokens.colors.white,
    borderTopLeftRadius: tokens.borderRadius['2xl'],
    borderTopRightRadius: tokens.borderRadius['2xl'],
    padding: tokens.spacing.xl,
    maxHeight: "70%",
  },
  modalTitle: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.gray[800],
    marginBottom: tokens.spacing.md,
  },
  modalRow: {
    marginBottom: tokens.spacing.sm,
  },
  modalLabel: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.gray[500],
  },
  modalValue: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.gray[800],
    marginTop: 2,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: tokens.spacing.lg,
  },
});
