import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Shield, CheckCircle, Circle, ArrowRight } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAuth } from '../hooks/useAuth';
import { useVerificationStatus } from '../hooks/useApiQueries';

const { width } = Dimensions.get('window');

export default function VerificationOverview() {
  const { user } = useAuth();
  const { data: verificationStatus, isLoading } = useVerificationStatus(user?.userId || '', !!user?.userId);
  const aadhaarVerified = verificationStatus?.aadhar?.verified || false;
  const panVerified = verificationStatus?.pan?.verified || false;

  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);
  const scaleAnim = new Animated.Value(0.9);

  useEffect(() => {
    // Wait for loading to complete before starting animations
    if (!isLoading) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isLoading, aadhaarVerified, panVerified]);

  const handleStartVerification = () => {
    if (!aadhaarVerified) {
      router.push('/aadhaar-input');
    } else if (!panVerified) {
      router.push('/pan-input');
    }
  };

  const getButtonText = () => {
    if (!aadhaarVerified) return 'Start Verification';
    if (!panVerified) return 'Continue to PAN Verification';
    return 'Verification Complete';
  };

  const isComplete = aadhaarVerified && panVerified;

  if (isLoading) {
    return (
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <View style={styles.loadingIconContainer}>
              <LinearGradient
                colors={['#FF6B6B', '#4ECDC4']}
                style={styles.loadingIconGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Shield size={40} color="#FFFFFF" strokeWidth={2} />
              </LinearGradient>
            </View>
            <ActivityIndicator size="large" color="#FF6B6B" style={styles.loadingSpinner} />
            <Text style={styles.loadingText}>Loading verification status...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View 
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.iconContainer}>
              <LinearGradient
                colors={['#FF6B6B', '#4ECDC4']}
                style={styles.iconGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Shield size={40} color="#FFFFFF" strokeWidth={2} />
              </LinearGradient>
            </View>
            
            <Text style={styles.title}>Document Verification</Text>
            <Text style={styles.subtitle}>
              Complete both verifications to proceed
            </Text>
          </Animated.View>

          <Animated.View 
            style={[
              styles.progressContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(aadhaarVerified ? 50 : 0) + (panVerified ? 50 : 0)}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {aadhaarVerified && panVerified ? '2 of 2 Complete' : 
               aadhaarVerified ? '1 of 2 Complete' : '0 of 2 Complete'}
            </Text>
          </Animated.View>

          <Animated.View 
            style={[
              styles.cardsContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <TouchableOpacity 
              style={[styles.card, aadhaarVerified && styles.cardCompleted]}
              disabled={aadhaarVerified}
              onPress={() => router.push('/aadhaar-input')}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                  {aadhaarVerified ? (
                    <CheckCircle size={24} color="#4ECDC4" strokeWidth={2.5} />
                  ) : (
                    <Circle size={24} color="#718096" strokeWidth={2} />
                  )}
                </View>
                <View style={styles.cardTitleContainer}>
                  <Text style={styles.cardTitle}>Aadhaar Verification</Text>
                  <Text style={styles.cardStatus}>
                    {aadhaarVerified ? 'Verified' : 'Required'}
                  </Text>
                </View>
              </View>
              <Text style={styles.cardDescription}>
                Verify your identity using your 12-digit Aadhaar number
              </Text>
              {aadhaarVerified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓ Completed</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles.card, 
                panVerified && styles.cardCompleted,
                !aadhaarVerified && styles.cardDisabled
              ]}
              disabled={!aadhaarVerified || panVerified}
              onPress={() => router.push('/pan-input')}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                  {panVerified ? (
                    <CheckCircle size={24} color="#4ECDC4" strokeWidth={2.5} />
                  ) : (
                    <Circle size={24} color={aadhaarVerified ? '#718096' : '#A0AEC0'} strokeWidth={2} />
                  )}
                </View>
                <View style={styles.cardTitleContainer}>
                  <Text style={[styles.cardTitle, !aadhaarVerified && styles.disabledText]}>
                    PAN Verification
                  </Text>
                  <Text style={[styles.cardStatus, !aadhaarVerified && styles.disabledText]}>
                    {panVerified ? 'Verified' : aadhaarVerified ? 'Required' : 'Locked'}
                  </Text>
                </View>
              </View>
              <Text style={[styles.cardDescription, !aadhaarVerified && styles.disabledText]}>
                Verify your PAN card for tax compliance
              </Text>
              {!aadhaarVerified && (
                <View style={styles.lockedBadge}>
                  <Text style={styles.lockedText}>Complete Aadhaar first</Text>
                </View>
              )}
              {panVerified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓ Completed</Text>
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>

          <Animated.View 
            style={[
              styles.buttonContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <TouchableOpacity
              style={[styles.button, isComplete && styles.buttonComplete]}
              onPress={handleStartVerification}
              disabled={isComplete}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={isComplete ? ['#4ECDC4', '#44A08D'] : ['#FF6B6B', '#FF8E53']}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.buttonText}>{getButtonText()}</Text>
                {!isComplete && <ArrowRight size={20} color="#FFFFFF" style={styles.buttonIcon} />}
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },
  iconContainer: {
    marginBottom: 20,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: 30,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#CBD5E1',
    textAlign: 'center',
  },
  cardsContainer: {
    marginBottom: 30,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  cardCompleted: {
    borderColor: '#4ECDC4',
    borderWidth: 2,
    backgroundColor: 'rgba(78, 205, 196, 0.1)',
  },
  cardDisabled: {
    opacity: 0.6,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    marginRight: 12,
  },
  cardTitleContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 2,
  },
  cardStatus: {
    fontSize: 14,
    color: '#718096',
  },
  cardDescription: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
  },
  disabledText: {
    color: '#A0AEC0',
  },
  verifiedBadge: {
    backgroundColor: 'rgba(78, 205, 196, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  verifiedText: {
    color: '#4ECDC4',
    fontSize: 12,
    fontWeight: '600',
  },
  lockedBadge: {
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  lockedText: {
    color: '#FF6B6B',
    fontSize: 12,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 'auto',
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonComplete: {
    shadowColor: '#4ECDC4',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonIcon: {
    marginLeft: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loadingIconContainer: {
    marginBottom: 24,
  },
  loadingIconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  loadingSpinner: {
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
  },
});