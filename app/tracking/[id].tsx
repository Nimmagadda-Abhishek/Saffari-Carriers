import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  MapPin,
  Phone,
  MessageCircle,
  Share,
  AlertTriangle,
  Navigation,
  Clock,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { StatusBadge } from '@/components/StatusBadge';
import { ActionButton } from '@/components/ActionButton';
import { useAppStore } from '@/hooks/useAppStore';

export default function TrackingScreen() {
  const { id } = useLocalSearchParams();
  const { packages } = useAppStore();
  
  const pkg = packages.find(p => p.id === id);

  if (!pkg) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Package not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft color={Colors.textPrimary} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Live Tracking</Text>
        <TouchableOpacity>
          <Share color={Colors.textPrimary} size={24} />
        </TouchableOpacity>
      </View>

      {/* Route Container */}
      <View style={styles.routeContainer}>
        <View style={styles.routeHeader}>
          <Text style={styles.routeTitle}>Route Progress</Text>
          <View style={styles.etaOverlay}>
            <Clock color={Colors.white} size={16} />
            <Text style={styles.etaText}>ETA: 25 mins</Text>
          </View>
        </View>
        
        {/* City-based Route Display */}
        <View style={styles.cityRoute}>
          <View style={styles.cityPoint}>
            <View style={[styles.cityDot, styles.cityDotCompleted]} />
            <View style={styles.cityInfo}>
              <Text style={styles.cityName}>Chennai</Text>
              <Text style={styles.cityAddress}>{pkg.pickupAddress}</Text>
              <Text style={styles.cityStatus}>✓ Picked up</Text>
            </View>
          </View>
          
          <View style={styles.routeLineContainer}>
            <View style={styles.routeLineActive} />
            <View style={styles.carrierPosition}>
              <Navigation color={Colors.white} size={12} />
              <Text style={styles.carrierLocationText}>Carrier Location</Text>
              <Text style={styles.carrierCityText}>Near Tindivanam</Text>
            </View>
            <View style={styles.routeLineInactive} />
          </View>
          
          <View style={styles.cityPoint}>
            <View style={styles.cityDot} />
            <View style={styles.cityInfo}>
              <Text style={styles.cityName}>Madurai</Text>
              <Text style={styles.cityAddress}>{pkg.deliveryAddress}</Text>
              <Text style={styles.cityStatus}>Pending delivery</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Package Status Card */}
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <View style={styles.packageInfo}>
            <Text style={styles.packageName}>{pkg.name}</Text>
            <Text style={styles.packageRoute}>
              {pkg.pickupAddress} → {pkg.deliveryAddress}
            </Text>
            <StatusBadge status={pkg.status} size="small" />
          </View>
          <Image source={{ uri: pkg.images[0] }} style={styles.packageImage} />
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '65%' }]} />
          </View>
          <Text style={styles.progressText}>65% Complete</Text>
        </View>

        {/* Carrier Info */}
        {pkg.carrier && (
          <View style={styles.carrierSection}>
            <View style={styles.carrierHeader}>
              <Image source={{ uri: pkg.carrier.user.avatar }} style={styles.carrierAvatar} />
              <View style={styles.carrierInfo}>
                <Text style={styles.carrierName}>{pkg.carrier.user.name}</Text>
                <Text style={styles.carrierVehicle}>{pkg.carrier.vehicleType}</Text>
                <Text style={styles.carrierDistance}>2.5 km away</Text>
              </View>
              <View style={styles.contactButtons}>
                <TouchableOpacity style={styles.contactButton}>
                  <Phone color={Colors.success} size={18} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.contactButton}>
                  <MessageCircle color={Colors.primary} size={18} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Live Updates */}
        <View style={styles.updatesSection}>
          <Text style={styles.updatesTitle}>Live Updates</Text>
          <View style={styles.updateItem}>
            <View style={styles.updateDot} />
            <View style={styles.updateContent}>
              <Text style={styles.updateText}>Package is in transit</Text>
              <Text style={styles.updateTime}>2 mins ago</Text>
            </View>
          </View>
          <View style={styles.updateItem}>
            <View style={[styles.updateDot, styles.updateDotInactive]} />
            <View style={styles.updateContent}>
              <Text style={styles.updateText}>Package picked up from T. Nagar</Text>
              <Text style={styles.updateTime}>45 mins ago</Text>
            </View>
          </View>
          <View style={styles.updateItem}>
            <View style={[styles.updateDot, styles.updateDotInactive]} />
            <View style={styles.updateContent}>
              <Text style={styles.updateText}>Carrier assigned</Text>
              <Text style={styles.updateTime}>1 hour ago</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionButton}>
          <Share color={Colors.primary} size={20} />
          <Text style={styles.quickActionText}>Share Location</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.quickActionButton}
          onPress={() => router.push('/issues')}
        >
          <AlertTriangle color={Colors.primary} size={20} />
          <Text style={styles.quickActionText}>Report Issue</Text>
        </TouchableOpacity>
      </View>

      {/* Delivery Instructions */}
      <View style={styles.instructionsCard}>
        <Text style={styles.instructionsTitle}>Delivery Instructions</Text>
        <Text style={styles.instructionsText}>
          Please call before delivery. Leave at front door if no one is available.
        </Text>
        
        <View style={styles.receiverInfo}>
          <Text style={styles.receiverLabel}>Receiver Contact:</Text>
          <Text style={styles.receiverContact}>+91 98765 43210</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  routeContainer: {
    margin: 20,
    borderRadius: 12,
    backgroundColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 16,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  routeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  cityRoute: {
    paddingHorizontal: 8,
  },
  cityPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  cityDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.border,
    marginTop: 4,
  },
  cityDotCompleted: {
    backgroundColor: Colors.success,
  },
  cityInfo: {
    flex: 1,
    paddingBottom: 16,
  },
  cityName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cityAddress: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  cityStatus: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '600',
  },
  routeLineContainer: {
    alignItems: 'center',
    marginLeft: 8,
    marginVertical: -8,
  },
  routeLineActive: {
    width: 2,
    height: 40,
    backgroundColor: Colors.success,
  },
  carrierPosition: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    marginVertical: 8,
    minWidth: 120,
  },
  carrierLocationText: {
    fontSize: 10,
    color: Colors.white,
    fontWeight: '600',
    marginTop: 4,
  },
  carrierCityText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: 'bold',
  },
  routeLineInactive: {
    width: 2,
    height: 40,
    backgroundColor: Colors.border,
  },
  etaOverlay: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  etaText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  statusCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  packageInfo: {
    flex: 1,
  },
  packageName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  packageRoute: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  packageImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.success,
  },
  progressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'right',
  },
  carrierSection: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
    marginBottom: 16,
  },
  carrierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carrierAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  carrierInfo: {
    flex: 1,
  },
  carrierName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  carrierVehicle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  carrierDistance: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '600',
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  contactButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  updatesSection: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
  },
  updatesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  updateItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  updateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.success,
    marginTop: 6,
    marginRight: 12,
  },
  updateDotInactive: {
    backgroundColor: Colors.border,
  },
  updateContent: {
    flex: 1,
  },
  updateText: {
    fontSize: 14,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  updateTime: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionText: {
    fontSize: 12,
    color: Colors.primary,
    marginTop: 8,
    fontWeight: '600',
  },
  instructionsCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  receiverInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  receiverLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  receiverContact: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
});