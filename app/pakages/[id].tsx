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
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  MapPin,
  Package,
  Shield,
  CreditCard,
  Edit,
  X,
  AlertTriangle,
  QrCode,
  Eye,
  EyeOff,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { StatusBadge } from '@/components/StatusBadge';
import { ActionButton } from '@/components/ActionButton';
import { useAppStore } from '@/hooks/useAppStore';

export default function PackageDetailScreen() {
  const { id } = useLocalSearchParams();
  const { packages, selectedPackage } = useAppStore();
  const [showPickupOTP, setShowPickupOTP] = useState(false);
  const [showDeliveryOTP, setShowDeliveryOTP] = useState(false);
  const [insuranceEnabled, setInsuranceEnabled] = useState(false);

  const pkg = selectedPackage || packages.find(p => p.id === id);

  if (!pkg) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Package not found</Text>
      </SafeAreaView>
    );
  }

  const statusSteps = [
    { key: 'created', label: 'Created', completed: true },
    { key: 'matched', label: 'Matched', completed: pkg.status !== 'created' },
    { key: 'picked-up', label: 'Picked Up', completed: ['picked-up', 'in-transit', 'delivered'].includes(pkg.status) },
    { key: 'in-transit', label: 'In Transit', completed: ['in-transit', 'delivered'].includes(pkg.status) },
    { key: 'delivered', label: 'Delivered', completed: pkg.status === 'delivered' },
  ];

  // Check if package can be edited (only before pickup)
  const canEdit = !['picked-up', 'in-transit', 'delivered'].includes(pkg.status);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Package Details</Text>
          {canEdit && (
            <TouchableOpacity>
              <Edit color={Colors.textPrimary} size={24} />
            </TouchableOpacity>
          )}
        </View>

        {/* Package Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Package Information</Text>
          <View style={styles.card}>
            <View style={styles.packageHeader}>
              <Image source={{ uri: pkg.images[0] }} style={styles.packageImage} />
              <View style={styles.packageInfo}>
                <Text style={styles.packageName}>{pkg.name}</Text>
                <Text style={styles.packageDescription}>{pkg.description}</Text>
                <StatusBadge status={pkg.status} />
              </View>
            </View>
            
            <View style={styles.packageDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Weight:</Text>
                <Text style={styles.detailValue}>{pkg.weight} kg</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Dimensions:</Text>
                <Text style={styles.detailValue}>{pkg.dimensions}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Value:</Text>
                <Text style={styles.detailValue}>₹{pkg.value.toLocaleString()}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Created:</Text>
                <Text style={styles.detailValue}>
                  {new Date(pkg.createdAt).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Addresses */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Addresses</Text>
          <View style={styles.card}>
            <View style={styles.addressRow}>
              <MapPin color={Colors.success} size={20} />
              <View style={styles.addressInfo}>
                <Text style={styles.addressLabel}>Pickup</Text>
                <Text style={styles.addressText}>{pkg.pickupAddress}</Text>
              </View>
            </View>
            <View style={styles.addressDivider} />
            <View style={styles.addressRow}>
              <MapPin color={Colors.primary} size={20} />
              <View style={styles.addressInfo}>
                <Text style={styles.addressLabel}>Delivery</Text>
                <Text style={styles.addressText}>{pkg.deliveryAddress}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Carrier Information */}
        {pkg.carrier && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Carrier Information</Text>
            <View style={styles.card}>
              <View style={styles.carrierHeader}>
                <Image source={{ uri: pkg.carrier.user.avatar }} style={styles.carrierAvatar} />
                <View style={styles.carrierInfo}>
                  <Text style={styles.carrierName}>{pkg.carrier.user.name}</Text>
                  <Text style={styles.carrierVehicle}>{pkg.carrier.vehicleType}</Text>
                  <Text style={styles.carrierRating}>⭐ {pkg.carrier.user.rating}</Text>
                </View>
                <View style={styles.contactButtons}>
                  <TouchableOpacity style={styles.contactButton}>
                    <Phone color={Colors.success} size={20} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.contactButton}>
                    <MessageCircle color={Colors.primary} size={20} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* OTP Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>OTP Management</Text>
          <View style={styles.card}>
            <View style={styles.otpRow}>
              <Text style={styles.otpLabel}>Pickup OTP:</Text>
              <View style={styles.otpContainer}>
                <TextInput
                  style={styles.otpInput}
                  value={showPickupOTP ? pkg.pickupOTP : '••••'}
                  editable={false}
                />
                <TouchableOpacity onPress={() => setShowPickupOTP(!showPickupOTP)}>
                  {showPickupOTP ? (
                    <EyeOff color={Colors.textSecondary} size={20} />
                  ) : (
                    <Eye color={Colors.textSecondary} size={20} />
                  )}
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.otpRow}>
              <Text style={styles.otpLabel}>Delivery OTP:</Text>
              <View style={styles.otpContainer}>
                <TextInput
                  style={styles.otpInput}
                  value={showDeliveryOTP ? pkg.deliveryOTP : '••••'}
                  editable={false}
                />
                <TouchableOpacity onPress={() => setShowDeliveryOTP(!showDeliveryOTP)}>
                  {showDeliveryOTP ? (
                    <EyeOff color={Colors.textSecondary} size={20} />
                  ) : (
                    <Eye color={Colors.textSecondary} size={20} />
                  )}
                </TouchableOpacity>
              </View>
            </View>
            
            <TouchableOpacity style={styles.qrButton}>
              <QrCode color={Colors.primary} size={20} />
              <Text style={styles.qrButtonText}>Scan QR Code</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment</Text>
          <View style={styles.card}>
            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>Package Price:</Text>
              <Text style={styles.paymentValue}>₹{pkg.price}</Text>
            </View>
            
            <View style={styles.insuranceRow}>
              <View style={styles.insuranceLeft}>
                <Shield color={Colors.success} size={20} />
                <View>
                  <Text style={styles.insuranceLabel}>Insurance</Text>
                  <Text style={styles.insuranceSubtext}>₹{Math.ceil(pkg.value * 0.001)} based on package value</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.toggle, insuranceEnabled && styles.toggleActive]}
                onPress={() => setInsuranceEnabled(!insuranceEnabled)}
              >
                <View style={[styles.toggleThumb, insuranceEnabled && styles.toggleThumbActive]} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount:</Text>
              <Text style={styles.totalValue}>
                ₹{pkg.price + (insuranceEnabled ? Math.ceil(pkg.value * 0.001) : 0)}
              </Text>
            </View>
            
            <ActionButton
              title="Pay Now"
              onPress={() => {}}
              style={styles.payButton}
            />
          </View>
        </View>

        {/* Status Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Status Timeline</Text>
          <View style={styles.card}>
            {statusSteps.map((step, index) => (
              <View key={step.key} style={styles.timelineStep}>
                <View style={[
                  styles.timelineIcon,
                  step.completed && styles.timelineIconCompleted
                ]}>
                  {step.completed && <View style={styles.timelineIconDot} />}
                </View>
                <Text style={[
                  styles.timelineLabel,
                  step.completed && styles.timelineLabelCompleted
                ]}>
                  {step.label}
                </Text>
                {index < statusSteps.length - 1 && (
                  <View style={[
                    styles.timelineLine,
                    step.completed && styles.timelineLineCompleted
                  ]} />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <ActionButton
            title="Track Live"
            onPress={() => router.push(`/tracking/${pkg.id}`)}
            style={styles.actionButton}
          />
          {canEdit && (
            <ActionButton
              title="Edit Package"
              onPress={() => {}}
              variant="outline"
              style={styles.actionButton}
            />
          )}
          <ActionButton
            title="Raise Issue"
            onPress={() => router.push('/issue')}
            variant="outline"
            style={styles.actionButton}
          />
        </View>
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
  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  packageHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  packageImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  packageInfo: {
    flex: 1,
  },
  packageName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  packageDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  packageDetails: {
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
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  addressInfo: {
    flex: 1,
  },
  addressLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  addressDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
  },
  carrierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carrierAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  carrierInfo: {
    flex: 1,
  },
  carrierName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  carrierVehicle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  carrierRating: {
    fontSize: 12,
    color: Colors.warning,
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  contactButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  otpLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  otpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  otpInput: {
    backgroundColor: Colors.background,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    fontSize: 14,
    minWidth: 60,
    textAlign: 'center',
  },
  qrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.background,
    paddingVertical: 12,
    borderRadius: 8,
  },
  qrButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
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
  insuranceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  insuranceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  insuranceLabel: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  insuranceSubtext: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.border,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: Colors.success,
  },
  toggleThumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.white,
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  payButton: {
    marginTop: 8,
  },
  timelineStep: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    paddingVertical: 8,
  },
  timelineIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  timelineIconCompleted: {
    borderColor: Colors.success,
    backgroundColor: Colors.success,
  },
  timelineIconDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.white,
  },
  timelineLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  timelineLabelCompleted: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  timelineLine: {
    position: 'absolute',
    left: 9,
    top: 28,
    width: 2,
    height: 20,
    backgroundColor: Colors.border,
  },
  timelineLineCompleted: {
    backgroundColor: Colors.success,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  editDisabled: {
    opacity: 0.5,
  },
});