import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { 
  ArrowLeft,
  Package,
  Truck,
  MoreVertical
} from "lucide-react-native";
import { router } from "expo-router";

interface ListItem {
  id: string;
  type: "carrier" | "sender";
  from: string;
  to: string;
  date: string;
  time: string;
  status: "active" | "completed" | "cancelled";
  items?: number;
  products?: number;
}

const listData: ListItem[] = [
  {
    id: "1",
    type: "carrier",
    from: "Chennai",
    to: "Madurai",
    date: "17 Jun 2024",
    time: "08:30 AM",
    status: "active",
    products: 3
  },
  {
    id: "2",
    type: "sender",
    from: "Bangalore",
    to: "Chennai",
    date: "16 Jun 2024",
    time: "10:30 AM",
    status: "completed",
    items: 2
  },
  {
    id: "3",
    type: "carrier",
    from: "Wayanad",
    to: "Mumbai",
    date: "16 Jun 2024",
    time: "06:30 AM",
    status: "cancelled",
    products: 3
  }
];

export default function MyListsScreen() {
  const [activeFilter, setActiveFilter] = useState<"all" | "carrier" | "sender">("all");

  const filteredData = listData.filter(item => {
    return activeFilter === "all" || item.type === activeFilter;
  });

  const handleBack = () => {
    router.back();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "#10B981";
      case "completed": return "#6B7280";
      case "cancelled": return "#EF4444";
      default: return "#6B7280";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active": return "Active";
      case "completed": return "Completed";
      case "cancelled": return "Cancelled";
      default: return status;
    }
  };

  const renderListItem = ({ item }: { item: ListItem }) => (
    <TouchableOpacity style={styles.listCard}>
      <View style={styles.cardHeader}>
        <View style={styles.routeInfo}>
          <Text style={styles.routeText}>{item.from} → {item.to}</Text>
          <Text style={styles.dateText}>{item.date} | {item.time}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <MoreVertical color="#6B7280" size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.typeContainer}>
          <View style={[
            styles.typeIcon,
            { backgroundColor: item.type === "carrier" ? "#F0FDF4" : "#FEF2F2" }
          ]}>
            {item.type === "carrier" ? (
              <Truck color="#10B981" size={20} />
            ) : (
              <Package color="#E53E3E" size={20} />
            )}
          </View>
          <View style={styles.typeInfo}>
            <Text style={styles.typeLabel}>
              {item.type === "carrier" ? "Carrier Route" : "Package Request"}
            </Text>
            <Text style={styles.itemCount}>
              {item.type === "carrier" 
                ? `${item.products} Products` 
                : `${item.items} Items`
              }
            </Text>
          </View>
        </View>

        <View style={styles.statusContainer}>
          <View style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) + "20" }
          ]}>
            <Text style={[
              styles.statusText,
              { color: getStatusColor(item.status) }
            ]}>
              {getStatusText(item.status)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <ArrowLeft color="#1F2937" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Lists</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterRow}>
            <TouchableOpacity
              style={[styles.filterChip, activeFilter === "all" && styles.activeFilterChip]}
              onPress={() => setActiveFilter("all")}
            >
              <Text style={[
                styles.filterText,
                activeFilter === "all" && styles.activeFilterText
              ]}>
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterChip, activeFilter === "carrier" && styles.activeFilterChip]}
              onPress={() => setActiveFilter("carrier")}
            >
              <Text style={[
                styles.filterText,
                activeFilter === "carrier" && styles.activeFilterText
              ]}>
                Carrier
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterChip, activeFilter === "sender" && styles.activeFilterChip]}
              onPress={() => setActiveFilter("sender")}
            >
              <Text style={[
                styles.filterText,
                activeFilter === "sender" && styles.activeFilterText
              ]}>
                Sender
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      {/* Lists */}
      <FlatList
        data={filteredData}
        renderItem={renderListItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Package color="#9CA3AF" size={48} />
            <Text style={styles.emptyTitle}>No Lists Found</Text>
            <Text style={styles.emptySubtitle}>
              Your created routes and requests will appear here
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  placeholder: {
    width: 40,
  },
  filtersContainer: {
    paddingVertical: 16,
  },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    gap: 6,
  },
  activeFilterChip: {
    backgroundColor: "#E53E3E",
  },
  filterText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6B7280",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  listCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  routeInfo: {
    flex: 1,
  },
  routeText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    color: "#6B7280",
  },
  moreButton: {
    padding: 4,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  typeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  typeInfo: {
    flex: 1,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  itemCount: {
    fontSize: 12,
    color: "#6B7280",
  },
  statusContainer: {
    alignItems: "flex-end",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
  },
});