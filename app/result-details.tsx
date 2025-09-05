import React, { useMemo } from "react";
import { Linking, Alert, StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

// Define the expected shape of the carrier passed via route params
interface Carrier {
  name: string;
  rating: number | string;
  reviews: number | string;
  transport: string;
  time: string; // e.g., "08:30 - 13:45"
  duration: string; // e.g., "5h 15m"
  price: string; // e.g., "$25"
}

export default function ResultDetailsScreen() {
  const params = useLocalSearchParams<{ carrier?: string }>();

  const carrier: Carrier | null = useMemo(() => {
    try {
      return params.carrier ? (JSON.parse(params.carrier) as Carrier) : null;
    } catch (e) {
      console.warn("Invalid carrier param:", e);
      return null;
    }
  }, [params.carrier]);

  const handleBack = () => {
    router.back();
  };

  const handleCall = async () => {
    const phoneNumber = "tel:+919063487339";
    try {
      const supported = await Linking.canOpenURL(phoneNumber);
      if (supported) {
        await Linking.openURL(phoneNumber);
      } else {
        Alert.alert("Error", "Phone dialer not available on this device.");
      }
    } catch (error) {
      console.error("An error occurred:", error);
      Alert.alert("Error", "Could not open the phone dialer.");
    }
  };

  const handleChat = async () => {
    const phoneNumber = "+919063487339";
    const message = "Hello, I would like to chat about the courier service.";
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "WhatsApp is not installed on this device.");
      }
    } catch (error) {
      console.error("An error occurred:", error);
      Alert.alert("Error", "Could not open WhatsApp.");
    }
  };

  const handleRequestCourier = () => {
    router.push("/request-info");
  };

  // Guard against invalid or missing carrier
  if (!carrier) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" color="#1F2937" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Carrier Details</Text>
        </View>
        <View style={styles.fallbackContainer}>
          <Text style={styles.fallbackText}>Invalid or missing carrier data.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const [startTime, endTime] = (carrier.time || " - ").split(" - ");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" color="#1F2937" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Carrier Details</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Route Timeline */}
        <View style={styles.routeSection}>
          <View style={styles.routeHeader}>
            <Text style={styles.routeTitle}>Chennai → Madurai</Text>
            <Text style={styles.routeDate}>17 Jun 2024</Text>
          </View>

          <View style={styles.timeline}>
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTime}>{startTime}</Text>
                <Text style={styles.timelineLocation}>Chennai Central</Text>
                <Text style={styles.timelineAddress}>Platform 3, Chennai Central Railway Station</Text>
              </View>
            </View>

            <View style={styles.timelineLine} />

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTime}>{endTime}</Text>
                <Text style={styles.timelineLocation}>Madurai Junction</Text>
                <Text style={styles.timelineAddress}>Platform 1, Madurai Junction Railway Station</Text>
              </View>
            </View>
          </View>

          <View style={styles.routeInfo}>
            <Text style={styles.duration}>Duration: {carrier.duration}</Text>
            <Text style={styles.price}>{carrier.price}</Text>
          </View>
        </View>

        {/* Carrier Profile */}
        <View style={styles.carrierSection}>
          <Text style={styles.sectionTitle}>Carrier Profile</Text>

          <View style={styles.carrierCard}>
            <View style={styles.carrierInfo}>
              <View style={styles.carrierHeader}>
                <Text style={styles.carrierName}>{carrier.name}</Text>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" color="#FFC107" size={16} />
                  <Text style={styles.rating}>{carrier.rating}</Text>
                  <Text style={styles.reviews}>({carrier.reviews} reviews)</Text>
                </View>
              </View>

              <View style={styles.carrierDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Transport Type:</Text>
                  <Text style={styles.detailValue}>{carrier.transport}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Max Weight:</Text>
                  <Text style={styles.detailValue}>50 kg</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Max Items:</Text>
                  <Text style={styles.detailValue}>10 items</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <View style={styles.contactButtons}>
            <TouchableOpacity style={styles.callButton} onPress={handleCall}>
              <Ionicons name="call" color="#FFFFFF" size={20} />
              <Text style={styles.callButtonText}>Call</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.chatButton} onPress={()=>router.push('/(tabs)/history')}>
              <Ionicons name="chatbubble-ellipses-outline" color="#E53E3E" size={20} />
              <Text style={styles.chatButtonText}>Chat</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.requestButton} onPress={handleRequestCourier}>
            <Text style={styles.requestButtonText}>Request Courier</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    padding: 8,
    marginRight: 8,
    borderRadius: 8,
    backgroundColor: "#EEF2FF",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  content: {
    paddingHorizontal: 16,
  },
  routeSection: {
    backgroundColor: "#FFFFFF",
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  routeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  routeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  routeDate: {
    fontSize: 12,
    color: "#6B7280",
  },
  timeline: {
    marginTop: 8,
    marginBottom: 8,
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4F46E5",
    marginTop: 4,
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTime: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  timelineLocation: {
    fontSize: 14,
    color: "#1F2937",
    marginTop: 2,
  },
  timelineAddress: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  timelineLine: {
    height: 24,
    width: 2,
    backgroundColor: "#E5E7EB",
    marginLeft: 4,
    marginVertical: 6,
  },
  routeInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  duration: {
    fontSize: 14,
    color: "#374151",
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  carrierSection: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  carrierCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  carrierInfo: {},
  carrierHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  carrierName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4 as any, // React Native doesn't support gap on all versions; safe cast
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 4,
  },
  reviews: {
    fontSize: 12,
    color: "#6B7280",
    marginLeft: 4,
  },
  carrierDetails: {
    marginTop: 12,
    gap: 8 as any,
  },
  detailItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  detailLabel: {
    fontSize: 14,
    color: "#6B7280",
  },
  detailValue: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "600",
  },
  actionSection: {
    marginTop: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  contactButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 12 as any,
  },
  callButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#10B981",
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8 as any,
  },
  callButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  chatButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEE2E2",
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8 as any,
  },
  chatButtonText: {
    color: "#E53E3E",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  requestButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  requestButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  fallbackContainer: {
    padding: 16,
  },
  fallbackText: {
    fontSize: 14,
    color: "#6B7280",
  },
});
