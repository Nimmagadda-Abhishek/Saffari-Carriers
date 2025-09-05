import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  Animated,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import {
  Settings,
  HelpCircle,
  Shield,
  CreditCard,
  Bell,
  Star,
  Award,
  ChevronRight,
  Gift,
  AlertTriangle,
  Package,
  Truck,
  DollarSign,
  MapPin,
  Phone,
  X,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { useAppStore } from '@/hooks/useAppStore';
import { mockStats } from '@/data/mockData';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function ProfileScreen() {
  const { user, packages, trips } = useAppStore();
  const [showRewardModal, setShowRewardModal] = useState<boolean>(false);
  const [rewardClaimed, setRewardClaimed] = useState<boolean>(false);
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [contactNumber, setContactNumber] = useState<string>('');
  const [recipientName, setRecipientName] = useState<string>('');
  const [showRewardAnimation, setShowRewardAnimation] = useState<boolean>(false);
  
  // Animation values
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const sparkleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Mock data for profile stats
  const userType = 'carrier'; // or 'sender'
  const completedRides = 50;
  const totalEarnings = 15420;
  const activeTrips = 3;
  const totalPackages = packages.length;
  const pendingCommission = 850;
  const isAccountBlocked = pendingCommission > 1000;
  const ridesUntilReward = Math.max(0, 50 - completedRides);
  const canClaimReward = completedRides >= 50 && !rewardClaimed;

  const handleClaimReward = () => {
    if (canClaimReward) {
      setShowRewardAnimation(true);
      startRewardAnimation();
    }
  };

  const startRewardAnimation = () => {
    // Start all animations simultaneously
    Animated.parallel([
      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ),
      // Glow animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ),
      // Bounce animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, {
            toValue: -10,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ),
      // Sparkle animation
      Animated.loop(
        Animated.timing(sparkleAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        })
      ),
      // Rotation animation
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        })
      ),
    ]).start();

    // Auto open modal after animation
    setTimeout(() => {
      setShowRewardModal(true);
    }, 2000);
  };

  const stopRewardAnimation = () => {
    setShowRewardAnimation(false);
    pulseAnim.stopAnimation();
    glowAnim.stopAnimation();
    bounceAnim.stopAnimation();
    sparkleAnim.stopAnimation();
    rotateAnim.stopAnimation();
    
    // Reset animation values
    pulseAnim.setValue(1);
    glowAnim.setValue(0);
    bounceAnim.setValue(0);
    sparkleAnim.setValue(0);
    rotateAnim.setValue(0);
  };

  useEffect(() => {
    return () => {
      stopRewardAnimation();
    };
  }, []);

  const handleRewardSubmit = () => {
    if (!deliveryAddress.trim() || !contactNumber.trim() || !recipientName.trim()) {
      Alert.alert('Error', 'Please fill all delivery details');
      return;
    }
    
    Alert.alert(
      'Reward Claimed!',
      'Your reward will be delivered to the provided address within 7-10 business days.',
      [{ text: 'OK', onPress: () => {
        setRewardClaimed(true);
        setShowRewardModal(false);
        stopRewardAnimation();
        setDeliveryAddress('');
        setContactNumber('');
        setRecipientName('');
      }}]
    );
  };

  const handlePayCommission = () => {
    Alert.alert(
      'Pay Commission',
      `Pay ₹${pendingCommission} to continue receiving orders`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Pay Now', onPress: () => {
          // Handle payment logic
          Alert.alert('Success', 'Commission payment successful!');
        }}
      ]
    );
  };

  const menuItems = [
    { icon: Settings, title: 'Account Settings', route: '/settings' },
    { icon: CreditCard, title: 'Payment Methods', route: '/payment' },
    { icon: Bell, title: 'Notifications', route: '/notifications' },
    { icon: Shield, title: 'Privacy & Security', route: '/privacy' },
    { icon: HelpCircle, title: 'Help & Support', route: '/issue' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.avatar }} style={styles.profileImage} />
          <Text style={styles.profileName}>{user.name}</Text>
          <Text style={styles.profilePhone}>{user.phone}</Text>
          
          <View style={styles.ratingContainer}>
            <Star color={Colors.warning} size={20} fill={Colors.warning} />
            <Text style={styles.rating}>{user.rating}</Text>
            <Text style={styles.ratingText}>Rating</Text>
          </View>
          
          {user.isVerified && (
            <View style={styles.verifiedBadge}>
              <Shield color={Colors.success} size={16} />
              <Text style={styles.verifiedText}>Verified Account</Text>
            </View>
          )}
        </View>

        {/* Account Status Alert */}
        {isAccountBlocked && (
          <View style={styles.alertContainer}>
            <View style={styles.alertContent}>
              <AlertTriangle color={Colors.primary} size={20} />
              <View style={styles.alertText}>
                <Text style={styles.alertTitle}>Account Blocked</Text>
                <Text style={styles.alertMessage}>Contact customer care to unblock account</Text>
              </View>
            </View>
          </View>
        )}

        {/* Commission Alert */}
        {pendingCommission > 0 && !isAccountBlocked && (
          <TouchableOpacity style={styles.commissionAlert} onPress={handlePayCommission}>
            <View style={styles.alertContent}>
              <DollarSign color={Colors.warning} size={20} />
              <View style={styles.alertText}>
                <Text style={styles.alertTitle}>Commission Due: ₹{pendingCommission}</Text>
                <Text style={styles.alertMessage}>Pay before end of day to receive orders</Text>
              </View>
              <ChevronRight color={Colors.warning} size={16} />
            </View>
          </TouchableOpacity>
        )}

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userType === 'carrier' ? completedRides : totalPackages}</Text>
            <Text style={styles.statLabel}>{userType === 'carrier' ? 'Completed Rides' : 'Total Packages'}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>₹{totalEarnings.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Total Earnings</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userType === 'carrier' ? activeTrips : mockStats.activePackages}</Text>
            <Text style={styles.statLabel}>{userType === 'carrier' ? 'Active Trips' : 'Active Packages'}</Text>
          </View>
        </View>

        {/* Reward Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rewards</Text>
          <View style={styles.rewardContainer}>
            <View style={styles.rewardProgress}>
              <View style={styles.rewardHeader}>
                <Gift color={Colors.primary} size={24} />
                <View style={styles.rewardInfo}>
                  <Text style={styles.rewardTitle}>
                    {canClaimReward ? 'Reward Available!' : `${ridesUntilReward} rides to reward`}
                  </Text>
                  <Text style={styles.rewardSubtitle}>
                    {canClaimReward ? 'Tap to claim your reward' : 'Complete 50 rides to unlock reward'}
                  </Text>
                </View>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[styles.progressFill, { width: `${Math.min(100, (completedRides / 50) * 100)}%` }]} 
                />
              </View>
              <Text style={styles.progressText}>{completedRides}/50 rides completed</Text>
            </View>
            {canClaimReward && (
              <TouchableOpacity 
                style={styles.claimButton} 
                onPress={handleClaimReward}
                disabled={showRewardAnimation}
              >
                {showRewardAnimation ? (
                  <Animated.View style={[
                    styles.animatedRewardContainer,
                    {
                      transform: [
                        { scale: pulseAnim },
                        { translateY: bounceAnim },
                        { 
                          rotate: rotateAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0deg', '360deg'],
                          })
                        }
                      ],
                    }
                  ]}>
                    <Animated.View style={[
                      styles.glowEffect,
                      {
                        opacity: glowAnim,
                        shadowOpacity: glowAnim,
                      }
                    ]} />
                    
                    <View style={styles.animatedRewardBox}>
                      <Gift color={Colors.white} size={32} />
                      <Text style={styles.animatedRewardText}>🎉 Reward Activated! 🎉</Text>
                    </View>
                    
                    {/* Sparkle effects */}
                    <Animated.View style={[
                      styles.sparkle,
                      styles.sparkle1,
                      {
                        opacity: sparkleAnim,
                        transform: [{
                          rotate: sparkleAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0deg', '180deg'],
                          })
                        }]
                      }
                    ]}>
                      <Text style={styles.sparkleText}>✨</Text>
                    </Animated.View>
                    
                    <Animated.View style={[
                      styles.sparkle,
                      styles.sparkle2,
                      {
                        opacity: sparkleAnim,
                        transform: [{
                          rotate: sparkleAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['180deg', '360deg'],
                          })
                        }]
                      }
                    ]}>
                      <Text style={styles.sparkleText}>⭐</Text>
                    </Animated.View>
                    
                    <Animated.View style={[
                      styles.sparkle,
                      styles.sparkle3,
                      {
                        opacity: sparkleAnim,
                        transform: [{
                          rotate: sparkleAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['90deg', '270deg'],
                          })
                        }]
                      }
                    ]}>
                      <Text style={styles.sparkleText}>💎</Text>
                    </Animated.View>
                    
                    <Animated.View style={[
                      styles.sparkle,
                      styles.sparkle4,
                      {
                        opacity: sparkleAnim,
                        transform: [{
                          rotate: sparkleAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['270deg', '450deg'],
                          })
                        }]
                      }
                    ]}>
                      <Text style={styles.sparkleText}>🌟</Text>
                    </Animated.View>
                  </Animated.View>
                ) : (
                  <Text style={styles.claimButtonText}>Claim Reward</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsContainer}>
            <View style={styles.achievementBadge}>
              <Award color={Colors.warning} size={24} />
              <Text style={styles.achievementText}>Top Rated</Text>
            </View>
            <View style={styles.achievementBadge}>
              <Star color={Colors.success} size={24} />
              <Text style={styles.achievementText}>50+ Deliveries</Text>
            </View>
            <View style={styles.achievementBadge}>
              <Shield color={Colors.primary} size={24} />
              <Text style={styles.achievementText}>Verified Pro</Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.8}
            >
              <View style={styles.menuItemLeft}>
                <item.icon color={Colors.textSecondary} size={20} />
                <Text style={styles.menuItemText}>{item.title}</Text>
              </View>
              <ChevronRight color={Colors.textLight} size={20} />
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App</Text>
          <View style={styles.appInfo}>
            <Text style={styles.appName}>Safari Carriers</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
          </View>
        </View>
      </ScrollView>

      {/* Reward Modal */}
      <Modal
        visible={showRewardModal}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setShowRewardModal(false);
          stopRewardAnimation();
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Claim Your Reward!</Text>
              <TouchableOpacity onPress={() => {
                setShowRewardModal(false);
                stopRewardAnimation();
              }}>
                <X color={Colors.textSecondary} size={24} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.rewardBox}>
              <Gift color={Colors.primary} size={48} />
              <Text style={styles.rewardItemTitle}>Premium Bluetooth Headphones</Text>
              <Text style={styles.rewardItemDescription}>Congratulations! You've earned a premium reward for completing 50+ rides.</Text>
            </View>

            <View style={styles.deliveryForm}>
              <Text style={styles.formTitle}>Delivery Details</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Recipient Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={recipientName}
                  onChangeText={setRecipientName}
                  placeholder="Enter recipient name"
                  placeholderTextColor={Colors.textLight}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Delivery Address</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  value={deliveryAddress}
                  onChangeText={setDeliveryAddress}
                  placeholder="Enter complete delivery address"
                  placeholderTextColor={Colors.textLight}
                  multiline
                  numberOfLines={3}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Contact Number</Text>
                <TextInput
                  style={styles.textInput}
                  value={contactNumber}
                  onChangeText={setContactNumber}
                  placeholder="Enter contact number"
                  placeholderTextColor={Colors.textLight}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelButton} 
                onPress={() => {
                  setShowRewardModal(false);
                  stopRewardAnimation();
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.submitButton} 
                onPress={handleRewardSubmit}
              >
                <Text style={styles.submitButtonText}>Claim Reward</Text>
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
  profileHeader: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.white,
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  profilePhone: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  rating: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  ratingText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  verifiedText: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingVertical: 20,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 8,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  achievementsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  achievementBadge: {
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
  achievementText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  appInfo: {
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
  },
  appName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  alertContainer: {
    backgroundColor: '#FEF2F2',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  commissionAlert: {
    backgroundColor: '#FFFBEB',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.warning,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  alertText: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  alertMessage: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  rewardContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rewardProgress: {
    marginBottom: 16,
  },
  rewardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  rewardSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  claimButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  claimButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  rewardBox: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.background,
    borderRadius: 12,
    marginBottom: 24,
  },
  rewardItemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginTop: 12,
    marginBottom: 8,
  },
  rewardItemDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  deliveryForm: {
    marginBottom: 24,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: Colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  animatedRewardContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowEffect: {
    position: 'absolute',
    width: 120,
    height: 60,
    backgroundColor: Colors.primary,
    borderRadius: 30,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    elevation: 10,
  },
  animatedRewardBox: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  animatedRewardText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  sparkle: {
    position: 'absolute',
  },
  sparkle1: {
    top: -20,
    left: -30,
  },
  sparkle2: {
    top: -25,
    right: -35,
  },
  sparkle3: {
    bottom: -20,
    left: -25,
  },
  sparkle4: {
    bottom: -25,
    right: -30,
  },
  sparkleText: {
    fontSize: 20,
  },
});