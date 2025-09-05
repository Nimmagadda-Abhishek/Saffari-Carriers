import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';

import { Plus, Package, Truck, Clock, MapPin } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { StatusBadge } from '@/components/StatusBadge';
import { useAppStore } from '@/hooks/useAppStore';

export default function ServicesScreen() {
  const { packages, trips, setSelectedPackage, setSelectedTrip } = useAppStore();
  const [activeTab, setActiveTab] = useState<'packages' | 'trips' | 'history'>('packages');

  const tabs = [
    { key: 'packages', label: 'My Packages' },
    { key: 'trips', label: 'My Trips' },
    { key: 'history', label: 'History' },
  ];

  const handlePackagePress = (pkg: any) => {
    setSelectedPackage(pkg);
    router.push(`/pakages/${pkg.id}`);
  };

  const handleTripPress = (trip: any) => {
    setSelectedTrip(trip);
    router.push(`../trips/${trip.id}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Services</Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              activeTab === tab.key && styles.tabActive
            ]}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <Text style={[
              styles.tabText,
              activeTab === tab.key && styles.tabTextActive
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'packages' && (
          <View style={styles.section}>
            {packages.map((pkg) => (
              <TouchableOpacity
                key={pkg.id}
                style={styles.card}
                onPress={() => handlePackagePress(pkg)}
                activeOpacity={0.8}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardLeft}>
                    <Image source={{ uri: pkg.images[0] }} style={styles.packageImage} />
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardTitle}>{pkg.name}</Text>
                      <Text style={styles.cardRoute}>
                        {pkg.pickupAddress} → {pkg.deliveryAddress}
                      </Text>
                      <StatusBadge status={pkg.status} size="small" />
                    </View>
                  </View>
                  <View style={styles.cardRight}>
                    <Text style={styles.cardPrice}>₹{pkg.price}</Text>
                    {pkg.estimatedDelivery && (
                      <Text style={styles.cardEta}>
                        ETA: {new Date(pkg.estimatedDelivery).toLocaleDateString()}
                      </Text>
                    )}
                  </View>
                </View>
                
                {pkg.carrier && (
                  <View style={styles.carrierInfo}>
                    <Image source={{ uri: pkg.carrier.user.avatar }} style={styles.carrierAvatar} />
                    <Text style={styles.carrierName}>{pkg.carrier.user.name}</Text>
                    <View style={styles.carrierMeta}>
                      <Package color={Colors.textSecondary} size={12} />
                      <Text style={styles.carrierMetaText}>{pkg.carrier.vehicleType}</Text>
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'trips' && (
          <View style={styles.section}>
            {trips.map((trip) => (
              <TouchableOpacity
                key={trip.id}
                style={styles.card}
                onPress={() => handleTripPress(trip)}
                activeOpacity={0.8}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardLeft}>
                    <View style={styles.tripIcon}>
                      <Truck color={Colors.primary} size={24} />
                    </View>
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardTitle}>{trip.route}</Text>
                      <Text style={styles.cardRoute}>
                        {trip.date} • {trip.time}
                      </Text>
                      <StatusBadge status={trip.status} size="small" />
                    </View>
                  </View>
                  <View style={styles.cardRight}>
                    <Text style={styles.cardPrice}>₹{trip.totalEarnings}</Text>
                    <Text style={styles.cardEta}>
                      {trip.packageCount}/{trip.maxPackages} packages
                    </Text>
                  </View>
                </View>
                
                <View style={styles.tripMeta}>
                  <View style={styles.capacityContainer}>
                    <Text style={styles.capacityLabel}>Capacity:</Text>
                    <View style={styles.capacityBar}>
                      <View 
                        style={[
                          styles.capacityFill,
                          { width: `${(trip.currentLoad / trip.totalCapacity) * 100}%` }
                        ]} 
                      />
                    </View>
                    <Text style={styles.capacityText}>
                      {trip.currentLoad}/{trip.totalCapacity} kg
                    </Text>
                  </View>
                  
                  <View style={styles.tripStats}>
                    <View style={styles.statItem}>
                      <MapPin color={Colors.textSecondary} size={12} />
                      <Text style={styles.statText}>{trip.requests.length} requests</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Clock color={Colors.textSecondary} size={12} />
                      <Text style={styles.statText}>Est. ₹{trip.estimatedEarnings || trip.totalEarnings}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'history' && (
          <View style={styles.emptyState}>
            <Package color={Colors.textLight} size={64} />
            <Text style={styles.emptyTitle}>No History Yet</Text>
            <Text style={styles.emptyText}>
              Your completed packages and trips will appear here
            </Text>
          </View>
        )}
      </ScrollView>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },

  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: Colors.white,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.white,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardLeft: {
    flexDirection: 'row',
    flex: 1,
  },
  packageImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  tripIcon: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardRoute: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  cardRight: {
    alignItems: 'flex-end',
  },
  cardPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  cardEta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  carrierInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 8,
  },
  carrierAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  carrierName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
    flex: 1,
  },
  carrierMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  carrierMetaText: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  tripMeta: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  capacityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  capacityLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    minWidth: 60,
  },
  capacityBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
    backgroundColor: Colors.warning,
  },
  capacityText: {
    fontSize: 12,
    color: Colors.textSecondary,
    minWidth: 60,
    textAlign: 'right',
  },
  tripStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 40,
  },

});
