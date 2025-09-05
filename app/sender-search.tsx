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
  Package,
  Clock,
  CheckCircle,
  Navigation,
  X,
  Phone,
  MessageCircle,
  Route,
  Weight,
  DollarSign,
  Calendar,
  AlertCircle,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { ActionButton } from '@/components/ActionButton';

const { width } = Dimensions.get('window');

// Mock shipment requests data
const shipmentRequests = [
  {
    id: '1',
    sender: {
      id: '1',
      name: 'Rajesh Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      rating: 4.8,
      verified: true,
      phone: '+91 98765 43210',
    },
    pickup: {
      address: 'T. Nagar Main Road, Chennai',
      landmark: 'Near Pondy Bazaar',
      coordinates: { lat: 13.0827, lng: 80.2707 },
      timeWindow: '9:00 AM - 12:00 PM',
      preferredTime: '10:30 AM',
      specialInstructions: 'Call before arriving',
    },
    delivery: {
      address: 'Anna Nagar West, Madurai',
      landmark: 'Near Railway Station',
      coordinates: { lat: 9.9252, lng: 78.1198 },
      timeWindow: 'Same day delivery',
    },
    route: 'Chennai → Madurai',
    routePosition: 15, // 15% along the route
    distance: 2.3, // Distance from carrier's current location
    packageDetails: {
      type: 'Electronics',
      weight: 25,
      dimensions: '60x40x30 cm',
      value: 45000,
      fragile: true,
      description: 'LED TV and accessories',
    },
    pricing: {
      offeredRate: 1800,
      estimatedEarnings: 1620, // After platform fee
      paymentMethod: 'Cash on delivery',
      advancePayment: 500,
    },
    urgency: 'urgent', // urgent, standard, flexible
    postedTime: '15 mins ago',
    deadline: 'Today 6:00 PM',
    status: 'active',
  },
  {
    id: '2',
    sender: {
      id: '2',
      name: 'Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      rating: 4.6,
      verified: true,
      phone: '+91 98765 43211',
    },
    pickup: {
      address: 'Anna Salai, Chennai',
      landmark: 'Near Express Avenue Mall',
      coordinates: { lat: 13.0569, lng: 80.2570 },
      timeWindow: '2:00 PM - 5:00 PM',
      preferredTime: '3:00 PM',
      specialInstructions: 'Apartment complex, gate code: 1234',
    },
    delivery: {
      address: 'Meenakshi Temple Road, Madurai',
      landmark: 'Near Temple East Gate',
      coordinates: { lat: 9.9195, lng: 78.1193 },
      timeWindow: 'Tomorrow morning',
    },
    route: 'Chennai → Madurai',
    routePosition: 25,
    distance: 1.8,
    packageDetails: {
      type: 'Documents',
      weight: 2,
      dimensions: '30x20x5 cm',
      value: 5000,
      fragile: false,
      description: 'Business documents and contracts',
    },
    pricing: {
      offeredRate: 800,
      estimatedEarnings: 720,
      paymentMethod: 'Online payment',
      advancePayment: 200,
    },
    urgency: 'standard',
    postedTime: '1 hour ago',
    deadline: 'Tomorrow 12:00 PM',
    status: 'active',
  },
  {
    id: '3',
    sender: {
      id: '3',
      name: 'Mohammed Ali',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      rating: 4.9,
      verified: true,
      phone: '+91 98765 43212',
    },
    pickup: {
      address: 'Electronic City, Bangalore',
      landmark: 'Tech Park Phase 2',
      coordinates: { lat: 12.8456, lng: 77.6603 },
      timeWindow: 'Flexible timing',
      preferredTime: 'Morning preferred',
      specialInstructions: 'Office pickup, ask for security',
    },
    delivery: {
      address: 'Kovaipudur, Coimbatore',
      landmark: 'Near Bus Stand',
      coordinates: { lat: 11.0168, lng: 76.9558 },
      timeWindow: 'Within 2 days',
    },
    route: 'Bangalore → Coimbatore',
    routePosition: 40,
    distance: 85.2, // Carrier needs to detour for this
    packageDetails: {
      type: 'Machinery Parts',
      weight: 150,
      dimensions: '100x80x60 cm',
      value: 120000,
      fragile: true,
      description: 'Industrial equipment components',
    },
    pricing: {
      offeredRate: 3500,
      estimatedEarnings: 3150,
      paymentMethod: 'Bank transfer',
      advancePayment: 1000,
    },
    urgency: 'flexible',
    postedTime: '3 hours ago',
    deadline: 'Within 2 days',
    status: 'active',
  },
  {
    id: '4',
    sender: {
      id: '4',
      name: 'Sunita Reddy',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      rating: 4.7,
      verified: false,
      phone: '+91 98765 43213',
    },
    pickup: {
      address: 'Velachery, Chennai',
      landmark: 'Near Phoenix Mall',
      coordinates: { lat: 12.9784, lng: 80.2206 },
      timeWindow: '11:00 AM - 2:00 PM',
      preferredTime: '12:00 PM',
      specialInstructions: 'Residential area, 2nd floor',
    },
    delivery: {
      address: 'Gandhipuram, Coimbatore',
      landmark: 'Near Central Bus Stand',
      coordinates: { lat: 11.0183, lng: 76.9725 },
      timeWindow: 'Evening delivery preferred',
    },
    route: 'Chennai → Coimbatore',
    routePosition: 60,
    distance: 8.7,
    packageDetails: {
      type: 'Household Items',
      weight: 45,
      dimensions: '80x60x40 cm',
      value: 15000,
      fragile: true,
      description: 'Kitchen appliances and utensils',
    },
    pricing: {
      offeredRate: 1200,
      estimatedEarnings: 1080,
      paymentMethod: 'Cash on pickup',
      advancePayment: 300,
    },
    urgency: 'standard',
    postedTime: '2 hours ago',
    deadline: 'Today 8:00 PM',
    status: 'active',
  },
];

export default function CarrierRequestsScreen() {
  const [sortBy, setSortBy] = useState<'distance' | 'price' | 'urgency' | 'time'>('distance');
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [filterUrgency, setFilterUrgency] = useState<'all' | 'urgent' | 'standard' | 'flexible'>('all');

  const handleRequestDotPress = (request: any) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedRequest(null);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return Colors.error;
      case 'standard': return Colors.warning;
      case 'flexible': return Colors.success;
      default: return Colors.textSecondary;
    }
  };

  const getUrgencyLabel = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return 'Urgent';
      case 'standard': return 'Standard';
      case 'flexible': return 'Flexible';
      default: return 'Standard';
    }
  };

  const sortTabs = [
    { key: 'distance', label: 'Distance', active: sortBy === 'distance' },
    { key: 'price', label: 'Price', active: sortBy === 'price' },
    { key: 'urgency', label: 'Urgency', active: sortBy === 'urgency' },
    { key: 'time', label: 'Time', active: sortBy === 'time' },
  ];

  const filteredRequests = filterUrgency === 'all' 
    ? shipmentRequests 
    : shipmentRequests.filter(req => req.urgency === filterUrgency);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft color={Colors.textPrimary} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Available Requests</Text>
        <TouchableOpacity>
          <Filter color={Colors.textPrimary} size={24} />
        </TouchableOpacity>
      </View>

      {/* Active Route Display */}
      <View style={styles.routeContainer}>
        <Text style={styles.routeTitle}>Your Active Route</Text>
        <View style={styles.routeLine}>
          {/* Start point */}
          <View style={[styles.routePoint, { left: 0 }]} />
          {/* Route line */}
          <View style={styles.routeLineBar} />
          {/* End point */}
          <View style={[styles.routePoint, { right: 0 }]} />

          {/* Current position */}
          <TouchableOpacity
            style={[styles.carrierPosition, { left: '25%' }]}
            activeOpacity={0.7}
          >
            <Text style={styles.carrierPositionText}>YOU</Text>
          </TouchableOpacity>

          {/* Request dots based on their route position */}
          {filteredRequests.map((request, index) => (
            <TouchableOpacity
              key={request.id}
              style={[
                styles.requestDot,
                {
                  left: `${request.routePosition}%`,
                  backgroundColor: getUrgencyColor(request.urgency)
                }
              ]}
              onPress={() => handleRequestDotPress(request)}
              activeOpacity={0.7}
            >
              <Text style={styles.requestDotText}>{index + 1}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.routeLabels}>
          <Text style={styles.routeLabel}>Chennai</Text>
          <Text style={styles.routeLabel}>Madurai</Text>
        </View>

        {/* Request Legend */}
        <View style={styles.routeLegend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.error }]} />
            <Text style={styles.legendText}>Urgent</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.warning }]} />
            <Text style={styles.legendText}>Standard</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.success }]} />
            <Text style={styles.legendText}>Flexible</Text>
          </View>
        </View>
      </View>

      {/* Status Notification */}
      <View style={styles.notification}>
        <CheckCircle color={Colors.success} size={16} />
        <Text style={styles.notificationText}>
          {filteredRequests.length} requests available on your route
        </Text>
      </View>

      {/* Urgency Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.urgencyFilterContainer}
        contentContainerStyle={styles.urgencyFilterContent}
      >
        {['all', 'urgent', 'standard', 'flexible'].map((urgency) => (
          <TouchableOpacity
            key={urgency}
            style={[
              styles.urgencyFilter,
              filterUrgency === urgency && styles.urgencyFilterActive,
              urgency !== 'all' && { borderColor: getUrgencyColor(urgency) },
              filterUrgency === urgency && urgency !== 'all' && { backgroundColor: getUrgencyColor(urgency) }
            ]}
            onPress={() => setFilterUrgency(urgency as any)}
          >
            <Text style={[
              styles.urgencyFilterText,
              filterUrgency === urgency && styles.urgencyFilterTextActive
            ]}>
              {urgency === 'all' ? 'All Requests' : getUrgencyLabel(urgency)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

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

      {/* Requests List */}
      <ScrollView style={styles.requestsList} showsVerticalScrollIndicator={false}>
        {filteredRequests.map((request, index) => (
          <View key={request.id} style={styles.requestCard}>
            {/* Urgency Badge */}
            <View style={[styles.urgencyBadge, { backgroundColor: getUrgencyColor(request.urgency) }]}>
              <Text style={styles.urgencyBadgeText}>{getUrgencyLabel(request.urgency).toUpperCase()}</Text>
            </View>

            <View style={styles.requestHeader}>
              <View style={styles.senderInfo}>
                <Image source={{ uri: request.sender.avatar }} style={styles.senderAvatar} />
                <View style={styles.senderDetails}>
                  <View style={styles.senderNameRow}>
                    <Text style={styles.senderName}>{request.sender.name}</Text>
                    {request.sender.verified && (
                      <CheckCircle color={Colors.success} size={16} />
                    )}
                  </View>
                  <View style={styles.ratingRow}>
                    <Star color={Colors.warning} size={14} fill={Colors.warning} />
                    <Text style={styles.rating}>{request.sender.rating}</Text>
                    <Text style={styles.ratingCount}>(89 shipments)</Text>
                  </View>
                </View>
              </View>
              <View style={styles.distanceContainer}>
                <Text style={styles.distance}>{request.distance} km</Text>
                <Text style={styles.distanceLabel}>away</Text>
              </View>
            </View>



            {/* Package Details */}
            <View style={styles.packageContainer}>
              <View style={styles.packageHeader}>
                <Package color={Colors.primary} size={18} />
                <Text style={styles.packageTitle}>{request.packageDetails.type}</Text>
                {request.packageDetails.fragile && (
                  <View style={styles.fragileTag}>
                    <AlertCircle color={Colors.error} size={12} />
                    <Text style={styles.fragileText}>FRAGILE</Text>
                  </View>
                )}
              </View>
              <Text style={styles.packageDescription}>{request.packageDetails.description}</Text>
              
              <View style={styles.packageMeta}>
                <View style={styles.packageMetaItem}>
                  <Weight color={Colors.textSecondary} size={14} />
                  <Text style={styles.packageMetaText}>{request.packageDetails.weight} kg</Text>
                </View>
                <View style={styles.packageMetaItem}>
                  <Text style={styles.packageMetaText}>{request.packageDetails.dimensions}</Text>
                </View>
                <View style={styles.packageMetaItem}>
                  <DollarSign color={Colors.textSecondary} size={14} />
                  <Text style={styles.packageMetaText}>₹{request.packageDetails.value.toLocaleString()}</Text>
                </View>
              </View>
            </View>

            {/* Timing Information */}
            <View style={styles.timingContainer}>
              <View style={styles.timingItem}>
                <Clock color={Colors.textSecondary} size={16} />
                <View style={styles.timingDetails}>
                  <Text style={styles.timingLabel}>Pickup</Text>
                  <Text style={styles.timingValue}>{request.pickup.timeWindow}</Text>
                </View>
              </View>
              <View style={styles.timingItem}>
                <Calendar color={Colors.textSecondary} size={16} />
                <View style={styles.timingDetails}>
                  <Text style={styles.timingLabel}>Deadline</Text>
                  <Text style={styles.timingValue}>{request.deadline}</Text>
                </View>
              </View>
            </View>

            {/* Pricing */}
            <View style={styles.pricingContainer}>
              <View style={styles.pricingDetails}>
                <Text style={styles.priceLabel}>You'll earn</Text>
                <Text style={styles.price}>₹{request.pricing.estimatedEarnings}</Text>
                <Text style={styles.priceNote}>
                  (₹{request.pricing.offeredRate} - platform fee)
                </Text>
              </View>
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.detailsButton}
                  onPress={() => handleRequestDotPress(request)}
                >
                  <Text style={styles.detailsButtonText}>Details</Text>
                </TouchableOpacity>
                <ActionButton
                  title="Accept"
                  onPress={() => router.push('/accept-request')}
                  size="medium"
                />
              </View>
            </View>

            {/* Posted Time */}
            <Text style={styles.postedTime}>Posted {request.postedTime}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Request Details Modal */}
      <Modal
        visible={showDetailsModal}
        transparent={true}
        animationType="slide"
        onRequestClose={closeDetailsModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedRequest && (
              <>
                {/* Modal Header */}
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    <Image 
                      source={{ uri: selectedRequest.sender.avatar }} 
                      style={styles.modalAvatar} 
                    />
                    <View>
                      <Text style={styles.modalTitle}>{selectedRequest.sender.name}</Text>
                      <View style={styles.modalRatingRow}>
                        <Star color={Colors.warning} size={14} fill={Colors.warning} />
                        <Text style={styles.modalRating}>{selectedRequest.sender.rating}</Text>
                        {selectedRequest.sender.verified && (
                          <CheckCircle color={Colors.success} size={14} />
                        )}
                      </View>
                    </View>
                    <View style={[styles.urgencyBadge, { backgroundColor: getUrgencyColor(selectedRequest.urgency) }]}>
                      <Text style={styles.urgencyBadgeText}>{getUrgencyLabel(selectedRequest.urgency)}</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={closeDetailsModal} style={styles.closeButton}>
                    <X color={Colors.textSecondary} size={24} />
                  </TouchableOpacity>
                </View>

                {/* Location Details */}
                <ScrollView style={styles.modalScrollContent}>
                  <View style={styles.locationSection}>
                    <Text style={styles.sectionTitle}>Pickup Location</Text>
                    <View style={styles.locationCard}>
                      <View style={styles.locationHeader}>
                        <MapPin color={Colors.success} size={18} />
                        <Text style={styles.locationAddress}>{selectedRequest.pickup.address}</Text>
                      </View>
                      <Text style={styles.locationLandmark}>{selectedRequest.pickup.landmark}</Text>
                      <View style={styles.locationMeta}>
                        <View style={styles.locationMetaItem}>
                          <Clock color={Colors.textSecondary} size={14} />
                          <Text style={styles.locationMetaText}>{selectedRequest.pickup.timeWindow}</Text>
                        </View>
                        <View style={styles.locationMetaItem}>
                          <Text style={styles.locationMetaText}>Preferred: {selectedRequest.pickup.preferredTime}</Text>
                        </View>
                      </View>
                      {selectedRequest.pickup.specialInstructions && (
                        <Text style={styles.specialInstructions}>
                          Note: {selectedRequest.pickup.specialInstructions}
                        </Text>
                      )}
                    </View>
                  </View>

                  <View style={styles.locationSection}>
                    <Text style={styles.sectionTitle}>Delivery Location</Text>
                    <View style={styles.locationCard}>
                      <View style={styles.locationHeader}>
                        <MapPin color={Colors.primary} size={18} />
                        <Text style={styles.locationAddress}>{selectedRequest.delivery.address}</Text>
                      </View>
                      <Text style={styles.locationLandmark}>{selectedRequest.delivery.landmark}</Text>
                      <View style={styles.locationMeta}>
                        <View style={styles.locationMetaItem}>
                          <Clock color={Colors.textSecondary} size={14} />
                          <Text style={styles.locationMetaText}>{selectedRequest.delivery.timeWindow}</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Package Details */}
                  <View style={styles.packageSection}>
                    <Text style={styles.sectionTitle}>Package Details</Text>
                    <View style={styles.packageDetailCard}>
                      <View style={styles.packageDetailHeader}>
                        <Package color={Colors.primary} size={20} />
                        <Text style={styles.packageDetailTitle}>{selectedRequest.packageDetails.type}</Text>
                        {selectedRequest.packageDetails.fragile && (
                          <View style={styles.fragileTag}>
                            <AlertCircle color={Colors.error} size={12} />
                            <Text style={styles.fragileText}>FRAGILE</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.packageDetailDescription}>{selectedRequest.packageDetails.description}</Text>
                      
                      <View style={styles.packageSpecs}>
                        <View style={styles.specItem}>
                          <Weight color={Colors.textSecondary} size={16} />
                          <Text style={styles.specLabel}>Weight</Text>
                          <Text style={styles.specValue}>{selectedRequest.packageDetails.weight} kg</Text>
                        </View>
                        <View style={styles.specItem}>
                          <Text style={styles.specLabel}>Dimensions</Text>
                          <Text style={styles.specValue}>{selectedRequest.packageDetails.dimensions}</Text>
                        </View>
                        <View style={styles.specItem}>
                          <DollarSign color={Colors.textSecondary} size={16} />
                          <Text style={styles.specLabel}>Declared Value</Text>
                          <Text style={styles.specValue}>₹{selectedRequest.packageDetails.value.toLocaleString()}</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Payment Details */}
                  <View style={styles.paymentSection}>
                    <Text style={styles.sectionTitle}>Payment Details</Text>
                    <View style={styles.paymentCard}>
                      <View style={styles.paymentRow}>
                        <Text style={styles.paymentLabel}>Total Rate:</Text>
                        <Text style={styles.paymentValue}>₹{selectedRequest.pricing.offeredRate}</Text>
                      </View>
                      <View style={styles.paymentRow}>
                        <Text style={styles.paymentLabel}>Platform Fee:</Text>
                        <Text style={styles.paymentValue}>
                          -₹{selectedRequest.pricing.offeredRate - selectedRequest.pricing.estimatedEarnings}
                        </Text>
                      </View>
                      <View style={[styles.paymentRow, styles.paymentTotal]}>
                        <Text style={styles.paymentTotalLabel}>You'll Earn:</Text>
                        <Text style={styles.paymentTotalValue}>₹{selectedRequest.pricing.estimatedEarnings}</Text>
                      </View>
                      <View style={styles.paymentRow}>
                        <Text style={styles.paymentLabel}>Payment Method:</Text>
                        <Text style={styles.paymentValue}>{selectedRequest.pricing.paymentMethod}</Text>
                      </View>
                      <View style={styles.paymentRow}>
                        <Text style={styles.paymentLabel}>Advance Payment:</Text>
                        <Text style={styles.paymentValue}>₹{selectedRequest.pricing.advancePayment}</Text>
                      </View>
                    </View>
                  </View>
                </ScrollView>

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
                    style={[styles.actionButton, styles.acceptButton]}
                    onPress={() => {
                      closeDetailsModal();
                      router.push('/accept-request');
                    }}
                  >
                    <Text style={styles.actionButtonText}>Accept Request</Text>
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
  routeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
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
  carrierPosition: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.success,
    position: 'absolute',
    top: 8,
    marginLeft: -12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  carrierPositionText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: Colors.white,
  },
  requestDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    position: 'absolute',
    top: 10,
    marginLeft: -10,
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
  requestDotText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.white,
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
  routeLegend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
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
  urgencyFilterContainer: {
    marginBottom: 16,
  },
  urgencyFilterContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  urgencyFilter: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  urgencyFilterActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  urgencyFilterText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  urgencyFilterTextActive: {
    color: Colors.white,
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
  requestsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  requestCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  urgencyBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  urgencyBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.white,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    marginRight: 80, // Space for urgency badge
  },
  senderInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  senderAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  senderDetails: {
    flex: 1,
  },
  senderNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  senderName: {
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
  individualRequestDot: {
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
  packageContainer: {
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  packageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  packageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    flex: 1,
  },
  fragileTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },
  fragileText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.error,
  },
  packageDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  packageMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  packageMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  packageMetaText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  timingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  timingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  timingDetails: {
    flex: 1,
  },
  timingLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  timingValue: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  pricingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  pricingDetails: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.success,
  },
  priceNote: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  detailsButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
  },
  detailsButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  postedTime: {
    fontSize: 10,
    color: Colors.textSecondary,
    textAlign: 'right',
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
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    paddingBottom: 10,
  },
  modalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  modalAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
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
  modalScrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Space for action buttons
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  locationSection: {
    marginBottom: 20,
  },
  locationCard: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  locationAddress: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    flex: 1,
  },
  locationLandmark: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
    marginLeft: 26,
  },
  locationMeta: {
    gap: 8,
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
  specialInstructions: {
    fontSize: 14,
    color: Colors.primary,
    fontStyle: 'italic',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  packageSection: {
    marginBottom: 20,
  },
  packageDetailCard: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
  },
  packageDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  packageDetailTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    flex: 1,
  },
  packageDetailDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  packageSpecs: {
    gap: 12,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  specLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
  specValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  paymentSection: {
    marginBottom: 20,
  },
  paymentCard: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  paymentValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  paymentTotal: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 4,
  },
  paymentTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  paymentTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.success,
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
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
  acceptButton: {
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