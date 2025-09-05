import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { 
  Plus,
  MapPin,
  Calendar,
  Clock,
  Truck,
  Package,
  DollarSign,
  TrendingUp,
  Users,
  Star,
  ArrowRight
} from "lucide-react-native";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

interface Route {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  vehicle: string;
  capacity: string;
  utilized: number;
  maxPackages: number;
  earnings: string;
  status: "active" | "full" | "completed";
}

interface EarningsData {
  today: string;
  thisWeek: string;
  thisMonth: string;
  totalTrips: number;
  rating: number;
}

const mockRoutes: Route[] = [
  {
    id: "1",
    from: "Chennai",
    to: "Bangalore",
    date: "Today",
    time: "2:00 PM",
    vehicle: "Sedan",
    capacity: "50kg",
    utilized: 3,
    maxPackages: 8,
    earnings: "₹1,200",
    status: "active"
  },
  {
    id: "2",
    from: "Mumbai",
    to: "Pune",
    date: "Tomorrow",
    time: "9:00 AM",
    vehicle: "SUV",
    capacity: "80kg",
    utilized: 8,
    maxPackages: 8,
    earnings: "₹2,400",
    status: "full"
  }
];

const earningsData: EarningsData = {
  today: "₹1,200",
  thisWeek: "₹8,500",
  thisMonth: "₹24,300",
  totalTrips: 47,
  rating: 4.8
};

export default function DeliverScreen() {
  const [activeTab, setActiveTab] = useState<"routes" | "earnings">("routes");

  const handleCreateRoute = () => {
    router.push('/create');
  };

  const handleRoutePress = (route: Route) => {
    console.log('Route pressed:', route.id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "#10B981";
      case "full": return "#F59E0B";
      case "completed": return "#6B7280";
      default: return "#6B7280";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active": return "Active";
      case "full": return "Full";
      case "completed": return "Completed";
      default: return status;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Deliver & Earn</Text>
            <Text style={styles.headerSubtitle}>Manage your routes and earnings</Text>
          </View>
          <TouchableOpacity style={styles.createButton} onPress={handleCreateRoute}>
            <LinearGradient
              colors={["#E53E3E", "#DC2626"]}
              style={styles.createButtonGradient}
            >
              <Plus color="#FFFFFF" size={20} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: "#FEF2F2" }]}>
              <TrendingUp color="#E53E3E" size={24} />
              <Text style={styles.statValue}>{earningsData.today}</Text>
              <Text style={styles.statLabel}>Today's Earnings</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: "#F0FDF4" }]}>
              <Package color="#10B981" size={24} />
              <Text style={styles.statValue}>{mockRoutes.length}</Text>
              <Text style={styles.statLabel}>Active Routes</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: "#FEF3C7" }]}>
              <Users color="#F59E0B" size={24} />
              <Text style={styles.statValue}>{earningsData.totalTrips}</Text>
              <Text style={styles.statLabel}>Total Trips</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: "#F5F3FF" }]}>
              <Star color="#8B5CF6" size={24} />
              <Text style={styles.statValue}>{earningsData.rating}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "routes" && styles.activeTab]}
            onPress={() => setActiveTab("routes")}
          >
            <Text style={[styles.tabText, activeTab === "routes" && styles.activeTabText]}>
              My Routes
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "earnings" && styles.activeTab]}
            onPress={() => setActiveTab("earnings")}
          >
            <Text style={[styles.tabText, activeTab === "earnings" && styles.activeTabText]}>
              Earnings
            </Text>
          </TouchableOpacity>
        </View>

        {/* Routes Tab */}
        {activeTab === "routes" && (
          <View style={styles.routesContainer}>
            {mockRoutes.length === 0 ? (
              <View style={styles.emptyState}>
                <Truck color="#9CA3AF" size={48} />
                <Text style={styles.emptyTitle}>No Routes Yet</Text>
                <Text style={styles.emptySubtitle}>
                  Create your first route to start earning
                </Text>
                <TouchableOpacity style={styles.createRouteButton} onPress={handleCreateRoute}>
                  <LinearGradient
                    colors={["#E53E3E", "#DC2626"]}
                    style={styles.createRouteGradient}
                  >
                    <Plus color="#FFFFFF" size={20} />
                    <Text style={styles.createRouteText}>Create Route</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.routesList}>
                {mockRoutes.map((route) => (
                  <TouchableOpacity
                    key={route.id}
                    style={styles.routeCard}
                    onPress={() => handleRoutePress(route)}
                  >
                    <View style={styles.routeHeader}>
                      <View style={styles.routeInfo}>
                        <Text style={styles.routeTitle}>
                          {route.from} → {route.to}
                        </Text>
                        <View style={styles.routeDateTime}>
                          <Calendar color="#6B7280" size={14} />
                          <Text style={styles.routeDate}>{route.date}</Text>
                          <Clock color="#6B7280" size={14} />
                          <Text style={styles.routeTime}>{route.time}</Text>
                        </View>
                      </View>
                      <View style={[
                        styles.statusBadge,
                        { backgroundColor: getStatusColor(route.status) + "20" }
                      ]}>
                        <Text style={[
                          styles.statusText,
                          { color: getStatusColor(route.status) }
                        ]}>
                          {getStatusText(route.status)}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.routeDetails}>
                      <View style={styles.routeDetail}>
                        <Truck color="#6B7280" size={16} />
                        <Text style={styles.routeDetailText}>{route.vehicle}</Text>
                      </View>
                      <View style={styles.routeDetail}>
                        <Package color="#6B7280" size={16} />
                        <Text style={styles.routeDetailText}>
                          {route.utilized}/{route.maxPackages} packages
                        </Text>
                      </View>
                      <View style={styles.routeDetail}>
                        <DollarSign color="#6B7280" size={16} />
                        <Text style={styles.routeDetailText}>{route.earnings}</Text>
                      </View>
                    </View>

                    <View style={styles.capacityContainer}>
                      <Text style={styles.capacityLabel}>Capacity Utilization</Text>
                      <View style={styles.capacityBar}>
                        <View
                          style={[
                            styles.capacityFill,
                            {
                              width: `${(route.utilized / route.maxPackages) * 100}%`,
                              backgroundColor: getStatusColor(route.status)
                            }
                          ]}
                        />
                      </View>
                      <Text style={styles.capacityText}>
                        {Math.round((route.utilized / route.maxPackages) * 100)}% utilized
                      </Text>
                    </View>

                    <View style={styles.routeFooter}>
                      <Text style={styles.capacityInfo}>Max: {route.capacity}</Text>
                      <ArrowRight color="#9CA3AF" size={16} />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Earnings Tab */}
        {activeTab === "earnings" && (
          <View style={styles.earningsContainer}>
            <View style={styles.earningsCards}>
              <View style={styles.earningsCard}>
                <Text style={styles.earningsValue}>{earningsData.thisWeek}</Text>
                <Text style={styles.earningsLabel}>This Week</Text>
                <Text style={styles.earningsChange}>+12% from last week</Text>
              </View>
              <View style={styles.earningsCard}>
                <Text style={styles.earningsValue}>{earningsData.thisMonth}</Text>
                <Text style={styles.earningsLabel}>This Month</Text>
                <Text style={styles.earningsChange}>+8% from last month</Text>
              </View>
            </View>

            <View style={styles.earningsBreakdown}>
              <Text style={styles.sectionTitle}>Earnings Breakdown</Text>
              <View style={styles.breakdownItem}>
                <Text style={styles.breakdownLabel}>Base Earnings</Text>
                <Text style={styles.breakdownValue}>₹20,500</Text>
              </View>
              <View style={styles.breakdownItem}>
                <Text style={styles.breakdownLabel}>Bonus & Incentives</Text>
                <Text style={styles.breakdownValue}>₹2,800</Text>
              </View>
              <View style={styles.breakdownItem}>
                <Text style={styles.breakdownLabel}>Tips</Text>
                <Text style={styles.breakdownValue}>₹1,000</Text>
              </View>
              <View style={[styles.breakdownItem, styles.totalItem]}>
                <Text style={styles.totalLabel}>Total Earnings</Text>
                <Text style={styles.totalValue}>{earningsData.thisMonth}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/my-lists')} >
              <Plus color="#E53E3E" size={24} />
              <Text style={styles.actionButtonText}>My Lists</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <TrendingUp color="#10B981" size={24} />
              <Text style={styles.actionButtonText}>View Analytics</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: "#FAFAFA",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#6B7280",
  },
  createButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  createButtonGradient: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  statsContainer: {
    padding: 20,
    gap: 12,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
  },
  tabContainer: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: "#FFFFFF",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },
  activeTabText: {
    color: "#1F2937",
  },
  routesContainer: {
    paddingHorizontal: 20,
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
    marginBottom: 24,
  },
  createRouteButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  createRouteGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 8,
  },
  createRouteText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  routesList: {
    gap: 16,
  },
  routeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  routeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  routeInfo: {
    flex: 1,
  },
  routeTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 8,
  },
  routeDateTime: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  routeDate: {
    fontSize: 14,
    color: "#6B7280",
  },
  routeTime: {
    fontSize: 14,
    color: "#6B7280",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  routeDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  routeDetail: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  routeDetailText: {
    fontSize: 14,
    color: "#6B7280",
  },
  capacityContainer: {
    marginBottom: 12,
  },
  capacityLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1F2937",
    marginBottom: 8,
  },
  capacityBar: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    marginBottom: 4,
  },
  capacityFill: {
    height: "100%",
    borderRadius: 3,
  },
  capacityText: {
    fontSize: 12,
    color: "#6B7280",
  },
  routeFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  capacityInfo: {
    fontSize: 14,
    color: "#6B7280",
  },
  earningsContainer: {
    paddingHorizontal: 20,
  },
  earningsCards: {
    gap: 16,
    marginBottom: 32,
  },
  earningsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  earningsValue: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  earningsLabel: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 8,
  },
  earningsChange: {
    fontSize: 14,
    color: "#10B981",
    fontWeight: "500",
  },
  earningsBreakdown: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  breakdownItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  breakdownLabel: {
    fontSize: 16,
    color: "#6B7280",
  },
  breakdownValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  totalItem: {
    borderBottomWidth: 0,
    borderTopWidth: 2,
    borderTopColor: "#E5E7EB",
    marginTop: 8,
    paddingTop: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#E53E3E",
  },
  quickActions: {
    padding: 20,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 8,
  },
});