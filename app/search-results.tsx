import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TextInput,
  Modal,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  Filter,
  MapPin,
  Star,
  Truck,
  Clock,
  CheckCircle,
  Navigation,
  X,
  Phone,
  MessageCircle,
  Route,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { ActionButton } from '@/components/ActionButton';
import { mockCarriers } from '@/data/mockData';
import { useAuth } from '../hooks/useAuth';

const { width } = Dimensions.get('window');

// Enhanced carrier data with route positioning and exact location details
const enhancedCarriers = [
  {
    ...mockCarriers[0],
    routePosition: 25, // 25% along the route (near Chennai)
    routeStatus: 'nearby', // nearby, direct, via
    routeDescription: 'Near your location',
    estimatedPickupTime: '15 mins',
    exactLocation: {
      address: 'T. Nagar Main Road, Chennai',
      landmark: 'Near Pondy Bazaar',
      coordinates: { lat: 13.0827, lng: 80.2707 },
      distanceFromPickup: 2.5,
      currentActivity: 'Loading packages',
      lastUpdated: '2 mins ago',
    },
  },
  {
    ...mockCarriers[1],
    routePosition: 60, // 60% along the route (midway)
    routeStatus: 'direct',
    routeDescription: 'Direct route',
    estimatedPickupTime: '45 mins',
    exactLocation: {
      address: 'NH 38, Villupuram District',
      landmark: 'Highway Rest Stop',
      coordinates: { lat: 11.9401, lng: 79.4861 },
      distanceFromPickup: 45.2,
      currentActivity: 'In transit',
      lastUpdated: '5 mins ago',
    },
  },
  {
    id: '3',
    user: {
      id: '7',
      name: 'Swift Cargo',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      rating: 4.5,
      verified: true,
      phone: '+91 98765 43216',
    },
    vehicleType: 'Mini Truck',
    capacity: 300,
    currentLoad: 100,
    location: { latitude: 12.9716, longitude: 77.5946 },
    route: 'Bangalore → Chennai → Madurai',
    pricePerKm: 18,
    availability: 'available',
    distance: 8.5,
    routePosition: 10, // 10% along the route (coming from Bangalore)
    routeStatus: 'via',
    routeDescription: 'Via Bangalore',
    estimatedPickupTime: '2 hours',
    exactLocation: {
      address: 'Electronic City, Bangalore',
      landmark: 'Tech Park Phase 2',
      coordinates: { lat: 12.8456, lng: 77.6603 },
      distanceFromPickup: 85.3,
      currentActivity: 'Pickup scheduled',
      lastUpdated: '10 mins ago',
    },
  },
  {
    id: '4',
    user: {
      id: '8',
      name: 'City Express',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
      rating: 4.3,
      verified: false,
      phone: '+91 98765 43217',
    },
    vehicleType: 'Van',
    capacity: 400,
    currentLoad: 150,
    location: { latitude: 13.0827, longitude: 80.2707 },
    route: 'Chennai → Trichy → Madurai',
    pricePerKm: 14,
    availability: 'available',
    distance: 1.2,
    routePosition: 35, // 35% along the route
    routeStatus: 'via',
    routeDescription: 'Via Trichy',
    estimatedPickupTime: '20 mins',
    exactLocation: {
      address: 'Anna Salai, Chennai',
      landmark: 'Near Express Avenue Mall',
      coordinates: { lat: 13.0569, lng: 80.2570 },
      distanceFromPickup: 8.7,
      currentActivity: 'Available for pickup',
      lastUpdated: '1 min ago',
    },
  },
  {
    id: '5',
    user: {
      id: '9',
      name: 'Highway Movers',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      rating: 4.7,
      verified: true,
      phone: '+91 98765 43218',
    },
    vehicleType: 'Large Truck',
    capacity: 2000,
    currentLoad: 800,
    location: { latitude: 10.7905, longitude: 78.7047 },
    route: 'Chennai → Madurai',
    pricePerKm: 10,
    availability: 'available',
    distance: 5.8,
    routePosition: 85, // 85% along the route (near Madurai)
    routeStatus: 'direct',
    routeDescription: 'Direct route',
    estimatedPickupTime: '1.5 hours',
    exactLocation: {
      address: 'Dindigul Main Road, Tamil Nadu',
      landmark: 'Highway Toll Plaza',
      coordinates: { lat: 10.3673, lng: 77.9803 },
      distanceFromPickup: 125.8,
      currentActivity: 'Heading to destination',
      lastUpdated: '3 mins ago',
    },
  },
];

export default function SearchScreen() {
  const [sortBy, setSortBy] = useState<'distance' | 'price' | 'rating' | 'time'>('distance');
  const [selectedCarrier, setSelectedCarrier] = useState<any>(null);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const handleCarrierDotPress = (carrier: any) => {
    setSelectedCarrier(carrier);
    setShowLocationModal(true);
  };

  const closeLocationModal = () => {
    setShowLocationModal(false);
    setSelectedCarrier(null);
  };

  const sortTabs = [
    { key: 'distance', label: 'Distance', active: true },
    { key: 'price', label: 'Price', active: false },
    { key: 'rating', label: 'Rating', active: false },
    { key: 'time', label: 'Time', active: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft color={Colors.textPrimary} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chennai → Madurai</Text>
        <TouchableOpacity>
          <Filter color={Colors.textPrimary} size={24} />
        </TouchableOpacity>
      </View>

      {/* Route Visualization */}
      <View style={styles.routeContainer}>
        <View style={styles.routeLine}>
          {/* Start point */}
          <View style={[styles.routePoint, { left: 0 }]} />
          {/* Route line */}
          <View style={styles.routeLineBar} />
          {/* End point */}
          <View style={[styles.routePoint, { right: 0 }]} />
          
          {/* Dynamic carrier dots based on their route position */}
          {enhancedCarriers.map((carrier, index) => (
            <TouchableOpacity 
              key={carrier.id}
              style={[
                styles.carrierDot, 
                { 
                  left: `${carrier.routePosition}%`,
                  backgroundColor: carrier.routeStatus === 'nearby' ? Colors.success :
                                 carrier.routeStatus === 'direct' ? Colors.primary :
                                 Colors.warning
                }
              ]} 
              onPress={() => handleCarrierDotPress(carrier)}
              activeOpacity={0.7}
            >
              <Text style={styles.carrierDotText}>{index + 1}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.routeLabels}>
          <Text style={styles.routeLabel}>Chennai</Text>
          <Text style={styles.routeLabel}>Madurai</Text>
        </View>
        
        {/* Route Legend */}
        <View style={styles.routeLegend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.success }]} />
            <Text style={styles.legendText}>Nearby (0-5km)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
            <Text style={styles.legendText}>Direct route</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.warning }]} />
            <Text style={styles.legendText}>Via other cities</Text>
          </View>
        </View>
      </View>

      {/* Location Notification */}
      <View style={styles.notification}>
        <CheckCircle color={Colors.success} size={16} />
        <Text style={styles.notificationText}>Showing carriers near your location</Text>
      </View>

      {/* Sort Tabs */}
      <View style={styles.sortContainer}>
        {sortTabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.sortTab,
              sortBy === tab.key && styles.sortTabActive
            ]}
            onPress={() => setSortBy(tab.key as any)}
          >
            <Text style={[
              styles.sortTabText,
              sortBy === tab.key && styles.sortTabTextActive
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Carriers List */}
      <ScrollView style={styles.carriersList} showsVerticalScrollIndicator={false}>
        {enhancedCarriers.map((carrier, index) => (
          <View key={carrier.id} style={styles.carrierCard}>
            <View style={styles.carrierHeader}>
              <View style={styles.carrierInfo}>
                <Image source={{ uri: carrier.user.avatar }} style={styles.carrierAvatar} />
                <View style={styles.carrierDetails}>
                  <View style={styles.carrierNameRow}>
                    <Text style={styles.carrierName}>{carrier.user.name}</Text>
                    {carrier.user.verified && (
                      <CheckCircle color={Colors.success} size={16} />
                    )}
                  </View>
                  <View style={styles.ratingRow}>
                    <Star color={Colors.warning} size={14} fill={Colors.warning} />
                    <Text style={styles.rating}>{carrier.user.rating}</Text>
                    <Text style={styles.ratingCount}>(127 reviews)</Text>
                  </View>
                </View>
              </View>
              <View style={styles.distanceContainer}>
                <Text style={styles.distance}>{carrier.distance} km</Text>
                <Text style={styles.distanceLabel}>away</Text>
              </View>
            </View>

            {/* Individual Carrier Route Line */}
            <View style={styles.individualRouteContainer}>
              <View style={styles.individualRouteLine}>
                {/* Start point */}
                <View style={[styles.individualRoutePoint, { left: 0 }]} />
                {/* Route line */}
                <View style={styles.individualRouteLineBar} />
                {/* End point */}
                <View style={[styles.individualRoutePoint, { right: 0 }]} />
                
                {/* Carrier position on their specific route */}
                <TouchableOpacity 
                  style={[
                    styles.individualCarrierDot, 
                    { 
                      left: `${carrier.routePosition}%`,
                      backgroundColor: carrier.routeStatus === 'nearby' ? Colors.success :
                                     carrier.routeStatus === 'direct' ? Colors.primary :
                                     Colors.warning
                    }
                  ]} 
                  onPress={() => handleCarrierDotPress(carrier)}
                  activeOpacity={0.7}
                >
                  <View style={styles.carrierIcon}>
                    <Truck color={Colors.white} size={10} />
                  </View>
                </TouchableOpacity>
              </View>
              
              <View style={styles.individualRouteLabels}>
                <Text style={styles.individualRouteLabel}>
                  {carrier.route.split(' → ')[0]}
                </Text>
                <Text style={styles.individualRouteLabel}>
                  {carrier.route.split(' → ').pop()}
                </Text>
              </View>
            </View>

            <View style={styles.carrierMeta}>
              <View style={styles.metaItem}>
                <Truck color={Colors.textSecondary} size={16} />
                <Text style={styles.metaText}>{carrier.vehicleType}</Text>
              </View>
              <View style={styles.metaItem}>
                <Navigation 
                  color={carrier.routeStatus === 'nearby' ? Colors.success :
                         carrier.routeStatus === 'direct' ? Colors.primary :
                         Colors.warning} 
                  size={16} 
                />
                <Text style={styles.metaText}>{carrier.routeDescription}</Text>
              </View>
              <View style={styles.metaItem}>
                <Clock color={Colors.textSecondary} size={16} />
                <Text style={styles.metaText}>ETA: {carrier.estimatedPickupTime}</Text>
              </View>
            </View>

            <View style={styles.capacityContainer}>
              <Text style={styles.capacityLabel}>Capacity:</Text>
              <View style={styles.capacityBar}>
                <View 
                  style={[
                    styles.capacityFill,
                    { width: `${(carrier.currentLoad / carrier.capacity) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.capacityText}>
                {carrier.currentLoad}/{carrier.capacity} kg
              </Text>
            </View>

            <View style={styles.pricingContainer}>
              <View>
                <Text style={styles.priceLabel}>Starting from</Text>
                <Text style={styles.price}>₹{carrier.pricePerKm * 10}/trip</Text>
              </View>
              <ActionButton
                title="Select Carrier"
                onPress={() => router.push('/basic-profile')}
                size="medium"
              />
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Location Details Modal */}
      <Modal
        visible={showLocationModal}
        transparent={true}
        animationType="slide"
        onRequestClose={closeLocationModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedCarrier && (
              <>
                {/* Modal Header */}
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    <Image 
                      source={{ uri: selectedCarrier.user.avatar }} 
                      style={styles.modalAvatar} 
                    />
                    <View>
                      <Text style={styles.modalTitle}>{selectedCarrier.user.name}</Text>
                      <View style={styles.modalRatingRow}>
                        <Star color={Colors.warning} size={14} fill={Colors.warning} />
                        <Text style={styles.modalRating}>{selectedCarrier.user.rating}</Text>
                        {selectedCarrier.user.verified && (
                          <CheckCircle color={Colors.success} size={14} />
                        )}
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity onPress={closeLocationModal} style={styles.closeButton}>
                    <X color={Colors.textSecondary} size={24} />
                  </TouchableOpacity>
                </View>

                {/* Location Details */}
                <View style={styles.locationDetails}>
                  <View style={styles.locationHeader}>
                    <MapPin color={Colors.primary} size={20} />
                    <Text style={styles.locationTitle}>Current Location</Text>
                  </View>
                  
                  <View style={styles.locationInfo}>
                    <Text style={styles.locationAddress}>{selectedCarrier.exactLocation.address}</Text>
                    <Text style={styles.locationLandmark}>{selectedCarrier.exactLocation.landmark}</Text>
                    
                    <View style={styles.locationMeta}>
                      <View style={styles.locationMetaItem}>
                        <Route color={Colors.textSecondary} size={16} />
                        <Text style={styles.locationMetaText}>
                          {selectedCarrier.exactLocation.distanceFromPickup} km from pickup
                        </Text>
                      </View>
                      
                      <View style={styles.locationMetaItem}>
                        <Clock color={Colors.textSecondary} size={16} />
                        <Text style={styles.locationMetaText}>
                          Updated {selectedCarrier.exactLocation.lastUpdated}
                        </Text>
                      </View>
                    </View>
                    
                    <View style={styles.activityContainer}>
                      <View style={[
                        styles.activityDot,
                        { backgroundColor: selectedCarrier.routeStatus === 'nearby' ? Colors.success : Colors.primary }
                      ]} />
                      <Text style={styles.activityText}>{selectedCarrier.exactLocation.currentActivity}</Text>
                    </View>
                  </View>
                </View>

                {/* Route Information */}
                <View style={styles.routeInfo}>
                  <Text style={styles.routeInfoTitle}>Route Details</Text>
                  <Text style={styles.routeInfoText}>{selectedCarrier.route}</Text>
                  <Text style={styles.routeInfoDescription}>{selectedCarrier.routeDescription}</Text>
                  <Text style={styles.estimatedTime}>ETA: {selectedCarrier.estimatedPickupTime}</Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.modalActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Phone color={Colors.white} size={18} />
                    <Text style={styles.actionButtonText}>Call</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={[styles.actionButton, styles.messageButton]}>
                    <MessageCircle color={Colors.primary} size={18} />
                    <Text style={[styles.actionButtonText, styles.messageButtonText]}>Message</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.selectButton]}
                  onPress={() => {
                    closeLocationModal();
                    router.push('/service');
                  }}
                >
                  <Text style={styles.actionButtonText}>Select Carrier</Text>
                </TouchableOpacity>
                </View>
              </>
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
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  routeLine: {
    height: 40,
    position: 'relative',
    justifyContent: 'center',
  },
  routeLineBar: {
    height: 2,
    backgroundColor: Colors.primary,
    position: 'absolute',
    left: 12,
    right: 12,
  },
  routePoint: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    position: 'absolute',
  },
  carrierDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.success,
    position: 'absolute',
    top: 10,
    marginLeft: -10, // Center the dot
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  carrierDotText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.white,
  },
  routeLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingHorizontal: 4,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 10,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  routeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  routeLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  notification: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 12,
    marginHorizontal: 20,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
  },
  notificationText: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '500',
  },
  sortContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 8,
  },
  sortTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sortTabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sortTabText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  sortTabTextActive: {
    color: Colors.white,
  },
  carriersList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  carrierCard: {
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
  carrierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  carrierInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  carrierAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  carrierDetails: {
    flex: 1,
  },
  carrierNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  carrierName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  ratingCount: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  distanceContainer: {
    alignItems: 'flex-end',
  },
  distance: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  distanceLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  carrierMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  capacityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  capacityLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    minWidth: 60,
  },
  capacityBar: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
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
  pricingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  // Individual carrier route styles
  individualRouteContainer: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  individualRouteLine: {
    height: 24,
    position: 'relative',
    justifyContent: 'center',
  },
  individualRouteLineBar: {
    height: 2,
    backgroundColor: Colors.border,
    position: 'absolute',
    left: 8,
    right: 8,
  },
  individualRoutePoint: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.textSecondary,
    position: 'absolute',
  },
  individualCarrierDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    position: 'absolute',
    top: 4,
    marginLeft: -8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  carrierIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  individualRouteLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  individualRouteLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  modalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  modalAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  modalRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  modalRating: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  closeButton: {
    padding: 4,
  },
  locationDetails: {
    marginBottom: 20,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  locationInfo: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
  },
  locationAddress: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  locationLandmark: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  locationMeta: {
    gap: 8,
    marginBottom: 12,
  },
  locationMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationMetaText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  activityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activityText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  routeInfo: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  routeInfoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  routeInfoText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },
  routeInfoDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  estimatedTime: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.success,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  messageButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  selectButton: {
    backgroundColor: Colors.success,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  messageButtonText: {
    color: Colors.primary,
  },
});
