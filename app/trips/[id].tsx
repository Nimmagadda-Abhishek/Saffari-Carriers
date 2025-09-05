import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TextInput,
  Alert,
  Modal,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  Play,
  Square,
  Edit,
  Trash2,
  Navigation,
  AlertTriangle,
  Package,
  Clock,
  MapPin,
  CheckCircle,
  XCircle,
  Gift,
  CreditCard,
  Banknote,
  Truck,
  Car,
  Bus,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { StatusBadge } from '@/components/StatusBadge';
import { ActionButton } from '@/components/ActionButton';
import { useAppStore } from '@/hooks/useAppStore';
import * as Location from 'expo-location';

export default function TripDetailScreen() {
  const { id } = useLocalSearchParams();
  const { trips, selectedTrip } = useAppStore();
  const [otpInput, setOtpInput] = useState<string>('');
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [otpType, setOtpType] = useState<'pickup' | 'delivery'>('pickup');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');
  const [locationEnabled, setLocationEnabled] = useState<boolean>(false);
  const [showRewardModal, setShowRewardModal] = useState<boolean>(false);
  const [showCommissionModal, setShowCommissionModal] = useState<boolean>(false);

  const trip = selectedTrip || trips.find(t => t.id === id);

  useEffect(() => {
    setLocationEnabled(trip?.realTimeLocationEnabled || false);
  }, [trip]);

  if (!trip) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Trip not found</Text>
      </SafeAreaView>
    );
  }

  const getCarrierTypeIcon = (type: string) => {
    switch (type) {
      case 'commercial':
        return <Truck color={Colors.primary} size={20} />;
      case 'private':
        return <Car color={Colors.primary} size={20} />;
      case 'public':
        return <Bus color={Colors.primary} size={20} />;
      default:
        return <Package color={Colors.primary} size={20} />;
    }
  };

  const getCarrierTypeLabel = (type: string) => {
    switch (type) {
      case 'commercial':
        return 'Commercial (Large loads)';
      case 'private':
        return 'Private (Small packages)';
      case 'public':
        return 'Public (Small packages)';
      default:
        return type;
    }
  };

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        setLocationEnabled(true);
        Alert.alert('Success', 'Real-time location enabled successfully!');
      } else {
        Alert.alert('Permission Denied', 'Location permission is required for real-time tracking.');
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
      Alert.alert('Error', 'Failed to enable location tracking.');
    }
  };

  const handleOtpEntry = (packageId: string, type: 'pickup' | 'delivery') => {
    if (!locationEnabled && type === 'pickup') {
      Alert.alert(
        'Location Required',
        'Please enable real-time location before entering pickup OTP.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Enable Location', onPress: requestLocationPermission },
        ]
      );
      return;
    }
    
    setSelectedPackageId(packageId);
    setOtpType(type);
    setShowOtpModal(true);
  };

  const verifyOtp = () => {
    const pkg = trip.packages.find(p => p.id === selectedPackageId);
    if (!pkg) return;

    const correctOtp = otpType === 'pickup' ? pkg.pickupOTP : pkg.deliveryOTP;
    
    if (otpInput === correctOtp) {
      if (otpType === 'delivery') {
        // Show reward modal after successful delivery
        setShowRewardModal(true);
      }
      
      Alert.alert(
        'Success!',
        `${otpType === 'pickup' ? 'Package picked up' : 'Package delivered'} successfully!`
      );
      
      setShowOtpModal(false);
      setOtpInput('');
    } else {
      Alert.alert('Invalid OTP', 'Please enter the correct OTP.');
    }
  };

  const handleRewardClose = () => {
    setShowRewardModal(false);
    // Check commission status after delivery
    const hasOfflinePayments = trip.packages.some(pkg => pkg.paymentMethod === 'offline');
    if (hasOfflinePayments && trip.commissionStatus === 'pending') {
      setShowCommissionModal(true);
    }
  };

  const handleCommissionPayment = () => {
    setShowCommissionModal(false);
    Alert.alert('Payment Required', 'Please clear commission before end of day to receive further orders.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Trip Details</Text>
          <TouchableOpacity>
            <Edit color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
        </View>

        {/* Trip Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Information</Text>
          <View style={styles.card}>
            <View style={styles.tripHeader}>
              <View style={styles.tripIcon}>
                {getCarrierTypeIcon(trip.carrierType)}
              </View>
              <View style={styles.tripInfo}>
                <Text style={styles.tripRoute}>{trip.route}</Text>
                <Text style={styles.tripDateTime}>{trip.date} • {trip.time}</Text>
                <StatusBadge status={trip.status} />
              </View>
            </View>
            
            <View style={styles.tripDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Carrier Type:</Text>
                <Text style={styles.detailValue}>{getCarrierTypeLabel(trip.carrierType)}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Vehicle Type:</Text>
                <Text style={styles.detailValue}>{trip.vehicleType}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Total Capacity:</Text>
                <Text style={styles.detailValue}>{trip.totalCapacity} kg</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Current Load:</Text>
                <Text style={styles.detailValue}>{trip.currentLoad} kg</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Real-time Location:</Text>
                <View style={styles.locationStatus}>
                  {locationEnabled ? (
                    <CheckCircle color={Colors.success} size={16} />
                  ) : (
                    <XCircle color={Colors.primary} size={16} />
                  )}
                  <Text style={[styles.detailValue, { marginLeft: 4 }]}>
                    {locationEnabled ? 'Enabled' : 'Disabled'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Capacity Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Capacity Management</Text>
          <View style={styles.card}>
            <View style={styles.capacityItem}>
              <Text style={styles.capacityLabel}>Packages</Text>
              <View style={styles.capacityBar}>
                <View 
                  style={[
                    styles.capacityFill,
                    { width: `${(trip.packageCount / trip.maxPackages) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.capacityText}>
                {trip.packageCount}/{trip.maxPackages}
              </Text>
            </View>
            
            <View style={styles.capacityItem}>
              <Text style={styles.capacityLabel}>Weight</Text>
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
          </View>
        </View>

        {/* Package Requests */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Package Requests ({trip.requests.length})</Text>
          {trip.requests.length > 0 ? (
            trip.requests.map((request) => (
              <View key={request.id} style={styles.card}>
                <View style={styles.requestHeader}>
                  <Image source={{ uri: request.sender.avatar }} style={styles.senderAvatar} />
                  <View style={styles.requestInfo}>
                    <Text style={styles.senderName}>{request.sender.name}</Text>
                    <Text style={styles.packageName}>{request.package.name}</Text>
                    <Text style={styles.packageRoute}>
                      {request.package.pickupAddress} → {request.package.deliveryAddress}
                    </Text>
                  </View>
                  <Text style={styles.packagePrice}>₹{request.package.price}</Text>
                </View>
                
                <View style={styles.requestActions}>
                  <ActionButton
                    title="Accept"
                    onPress={() => {}}
                    size="small"
                    style={styles.requestButton}
                  />
                  <ActionButton
                    title="Reject"
                    onPress={() => {}}
                    variant="outline"
                    size="small"
                    style={styles.requestButton}
                  />
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Package color={Colors.textLight} size={48} />
              <Text style={styles.emptyText}>No package requests yet</Text>
            </View>
          )}
        </View>

        {/* Active Packages */}
        {trip.packages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Packages ({trip.packages.length})</Text>
            {trip.packages.map((pkg) => (
              <View key={pkg.id} style={styles.card}>
                <View style={styles.packageHeader}>
                  <Image source={{ uri: pkg.images[0] }} style={styles.packageImage} />
                  <View style={styles.packageInfo}>
                    <Text style={styles.packageName}>{pkg.name}</Text>
                    <Text style={styles.packageRoute}>
                      {pkg.pickupAddress} → {pkg.deliveryAddress}
                    </Text>
                    <StatusBadge status={pkg.status} size="small" />
                  </View>
                  <View style={styles.packagePriceContainer}>
                    <Text style={styles.packagePrice}>₹{pkg.price}</Text>
                    <View style={styles.paymentMethod}>
                      {pkg.paymentMethod === 'online' ? (
                        <CreditCard color={Colors.success} size={16} />
                      ) : (
                        <Banknote color={Colors.warning} size={16} />
                      )}
                      <Text style={styles.paymentText}>
                        {pkg.paymentMethod === 'online' ? 'Online' : 'Offline'}
                      </Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.otpSection}>
                  <View style={styles.otpItem}>
                    <Text style={styles.otpLabel}>Pickup OTP</Text>
                    <View style={styles.otpContainer}>
                      <Text style={styles.otpValue}>{pkg.pickupOTP}</Text>
                      {pkg.otpVerified.pickup ? (
                        <CheckCircle color={Colors.success} size={20} />
                      ) : (
                        <TouchableOpacity
                          style={styles.otpButton}
                          onPress={() => handleOtpEntry(pkg.id, 'pickup')}
                        >
                          <Text style={styles.otpButtonText}>Enter</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                  <View style={styles.otpItem}>
                    <Text style={styles.otpLabel}>Delivery OTP</Text>
                    <View style={styles.otpContainer}>
                      <Text style={styles.otpValue}>{pkg.deliveryOTP}</Text>
                      {pkg.otpVerified.delivery ? (
                        <CheckCircle color={Colors.success} size={20} />
                      ) : (
                        <TouchableOpacity
                          style={[
                            styles.otpButton,
                            !pkg.otpVerified.pickup && styles.otpButtonDisabled
                          ]}
                          onPress={() => handleOtpEntry(pkg.id, 'delivery')}
                          disabled={!pkg.otpVerified.pickup}
                        >
                          <Text style={[
                            styles.otpButtonText,
                            !pkg.otpVerified.pickup && styles.otpButtonTextDisabled
                          ]}>Enter</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Commission Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Commission Status</Text>
          <View style={styles.card}>
            <View style={styles.commissionRow}>
              <View style={styles.commissionItem}>
                <Text style={styles.commissionLabel}>Total Earnings:</Text>
                <Text style={styles.commissionValue}>₹{trip.totalEarnings}</Text>
              </View>
              <View style={styles.commissionItem}>
                <Text style={styles.commissionLabel}>Platform Commission:</Text>
                <Text style={styles.commissionValue}>₹{trip.commissionAmount}</Text>
              </View>
            </View>
            
            <View style={styles.commissionStatusRow}>
              <Text style={styles.commissionLabel}>Status:</Text>
              <View style={styles.commissionStatusContainer}>
                {trip.commissionStatus === 'paid' ? (
                  <CheckCircle color={Colors.success} size={16} />
                ) : (
                  <Clock color={Colors.warning} size={16} />
                )}
                <Text style={[
                  styles.commissionStatusText,
                  { color: trip.commissionStatus === 'paid' ? Colors.success : Colors.warning }
                ]}>
                  {trip.commissionStatus === 'paid' ? 'Paid' : 'Pending'}
                </Text>
              </View>
            </View>
            
            {trip.commissionStatus === 'pending' && (
              <TouchableOpacity style={styles.payCommissionButton} onPress={handleCommissionPayment}>
                <Text style={styles.payCommissionText}>Pay Commission</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Trip Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Controls</Text>
          <View style={styles.controlsGrid}>
            <TouchableOpacity style={styles.controlButton}>
              <Play color={Colors.success} size={24} />
              <Text style={styles.controlButtonText}>Start Trip</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.controlButton}>
              <Square color={Colors.warning} size={24} />
              <Text style={styles.controlButtonText}>Take Break</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.controlButton}
              onPress={locationEnabled ? undefined : requestLocationPermission}
            >
              <MapPin color={locationEnabled ? Colors.success : Colors.primary} size={24} />
              <Text style={styles.controlButtonText}>
                {locationEnabled ? 'Location On' : 'Enable Location'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.controlButton}>
              <Navigation color={Colors.primary} size={24} />
              <Text style={styles.controlButtonText}>Navigate</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <ActionButton
            title="Emergency Contact"
            onPress={() => {}}
            variant="outline"
            style={styles.actionButton}
          />
          <ActionButton
            title="Raise Issue"
            onPress={() => router.push('/issues')}
            variant="outline"
            style={styles.actionButton}
          />
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.dangerButton}>
              <AlertTriangle color={Colors.primary} size={20} />
              <Text style={styles.dangerButtonText}>Deactivate Trip</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.dangerButton}>
              <Trash2 color={Colors.primary} size={20} />
              <Text style={styles.dangerButtonText}>Delete Trip</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* OTP Entry Modal */}
      <Modal
        visible={showOtpModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowOtpModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Enter {otpType === 'pickup' ? 'Pickup' : 'Delivery'} OTP
            </Text>
            <TextInput
              style={styles.otpInput}
              value={otpInput}
              onChangeText={setOtpInput}
              placeholder="Enter 4-digit OTP"
              keyboardType="numeric"
              maxLength={4}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setShowOtpModal(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={verifyOtp}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Verify</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Reward Modal */}
      <Modal
        visible={showRewardModal}
        transparent
        animationType="fade"
        onRequestClose={handleRewardClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.rewardModalContent}>
            <Gift color={Colors.primary} size={48} />
            <Text style={styles.rewardTitle}>Order Success!</Text>
            <Text style={styles.rewardMessage}>
              You need some more rides to get a reward
            </Text>
            <TouchableOpacity
              style={styles.rewardButton}
              onPress={handleRewardClose}
            >
              <Text style={styles.rewardButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Commission Modal */}
      <Modal
        visible={showCommissionModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCommissionModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <AlertTriangle color={Colors.warning} size={48} />
            <Text style={styles.modalTitle}>Commission Payment Required</Text>
            <Text style={styles.commissionModalText}>
              You have offline payments. Please clear commission of ₹{trip.commissionAmount} before end of day to receive further orders.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setShowCommissionModal(false)}
              >
                <Text style={styles.modalButtonText}>Later</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={handleCommissionPayment}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Pay Now</Text>
              </TouchableOpacity>
            </View>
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
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  dangerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tripHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  tripIcon: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tripInfo: {
    flex: 1,
  },
  tripRoute: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  tripDateTime: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  tripDetails: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  capacityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  capacityLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    minWidth: 70,
  },
  capacityBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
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
  requestHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  senderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  requestInfo: {
    flex: 1,
  },
  senderName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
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
  },
  packagePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  requestActions: {
    flexDirection: 'row',
    gap: 8,
  },
  requestButton: {
    flex: 1,
  },
  packageHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  packageImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  packageInfo: {
    flex: 1,
  },
  otpSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  otpItem: {
    alignItems: 'center',
  },
  otpLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  otpValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  locationStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  packagePriceContainer: {
    alignItems: 'flex-end',
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  paymentText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  otpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  otpButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  otpButtonDisabled: {
    backgroundColor: Colors.border,
  },
  otpButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  otpButtonTextDisabled: {
    color: Colors.textSecondary,
  },
  commissionRow: {
    marginBottom: 16,
  },
  commissionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  commissionLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  commissionValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  commissionStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginBottom: 16,
  },
  commissionStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  commissionStatusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  payCommissionButton: {
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  payCommissionText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  otpInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    textAlign: 'center',
    width: '100%',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  modalButtonPrimary: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  modalButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  modalButtonTextPrimary: {
    color: Colors.white,
  },
  rewardModalContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 32,
    width: '80%',
    alignItems: 'center',
  },
  rewardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  rewardMessage: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  rewardButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  rewardButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  commissionModalText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  controlsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  controlButton: {
    backgroundColor: Colors.white,
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  controlButtonText: {
    fontSize: 12,
    color: Colors.textPrimary,
    marginTop: 8,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dangerButtonText: {
    fontSize: 16,
    color: Colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    marginHorizontal: 20,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 12,
  },
});

// Add Platform-specific styles if needed
if (Platform.OS === 'web') {
  // Web-specific styles can be added here
}