import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle, Shield, Home, Upload, FileText } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';


const { width } = Dimensions.get('window');

export default function SuccessScreen() {
  
  const { type = 'verification' } = useLocalSearchParams();
  const successType = type as 'verification' | 'documents' | 'complete';
  
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const checkAnim = useRef(new Animated.Value(0)).current;
  const confettiAnims = useRef(
    Array.from({ length: 12 }, () => ({
      x: new Animated.Value(0),
      y: new Animated.Value(0),
      opacity: new Animated.Value(0),
      rotate: new Animated.Value(0),
    }))
  ).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(checkAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Confetti animation
    setTimeout(() => {
      confettiAnims.forEach((anim, index) => {
        const delay = index * 50;
        const randomX = (Math.random() - 0.5) * width;
        const randomY = Math.random() * -300 - 100;
        
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(anim.opacity, {
              toValue: 1,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(anim.x, {
              toValue: randomX,
              duration: 1500,
              useNativeDriver: true,
            }),
            Animated.timing(anim.y, {
              toValue: randomY,
              duration: 1500,
              useNativeDriver: true,
            }),
            Animated.timing(anim.rotate, {
              toValue: 360,
              duration: 1500,
              useNativeDriver: true,
            }),
          ]),
          Animated.timing(anim.opacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 500);
  }, []);

  const handleContinue = () => {
    if (successType === 'documents') {
      router.replace('/document-upload');
    } else {
      router.replace('/document-upload');
    }
  };

  const getSuccessContent = () => {
    switch (successType) {
      case 'documents':
        return {
          title: 'Documents Uploaded!',
          subtitle: 'Your documents have been successfully uploaded and are being processed',
          icon: <FileText size={56} color="#FFFFFF" strokeWidth={3} />,
          buttonText: 'Continue to Verification',
          showVerificationCards: false,
          showDocumentCards: true,
        };
      case 'complete':
        return {
          title: 'All Set!',
          subtitle: 'Your documents have been successfully verified',
          icon: <CheckCircle size={56} color="#FFFFFF" strokeWidth={3} />,
          buttonText: 'Back to Home',
          showVerificationCards: true,
          showDocumentCards: false,
        };
      default:
        return {
          title: 'Verification Complete!',
          subtitle: 'Your identity has been successfully verified',
          icon: <CheckCircle size={56} color="#FFFFFF" strokeWidth={3} />,
          buttonText: 'Continue to Upload Documents',
          showVerificationCards: true,
          showDocumentCards: false,
        };
    }
  };

  const content = getSuccessContent();

  const confettiColors = ['#F59E0B', '#EAB308', '#06D6A0', '#F59E0B', '#EF4444', '#EC4899'];

  return (
    <LinearGradient
      colors={['#0F172A', '#1E293B', '#334155']}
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
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View style={styles.successIconContainer}>
              <LinearGradient
                colors={['#06D6A0', '#059669']}
                style={styles.successIconGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Animated.View
                  style={{
                    transform: [{ scale: checkAnim }],
                  }}
                >
                  <CheckCircle size={56} color="#FFFFFF" strokeWidth={3} />
                </Animated.View>
              </LinearGradient>
              
              {confettiAnims.map((anim, index) => (
                <Animated.View
                  key={index}
                  style={[
                    styles.confetti,
                    {
                      backgroundColor: confettiColors[index % confettiColors.length],
                      opacity: anim.opacity,
                      transform: [
                        { translateX: anim.x },
                        { translateY: anim.y },
                        {
                          rotate: anim.rotate.interpolate({
                            inputRange: [0, 360],
                            outputRange: ['0deg', '360deg'],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              ))}
            </View>

            <Text style={styles.title}>All Set!</Text>
            <Text style={styles.subtitle}>
              Your documents have been successfully verified
            </Text>

            <View style={styles.verificationCards}>
              <View style={styles.verificationCard}>
                <View style={styles.cardIconContainer}>
                  <CheckCircle size={24} color="#06D6A0" strokeWidth={2.5} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>Aadhaar</Text>
                  <Text style={styles.cardStatus}>Verified</Text>
                </View>
              </View>

              <View style={styles.verificationCard}>
                <View style={styles.cardIconContainer}>
                  <CheckCircle size={24} color="#06D6A0" strokeWidth={2.5} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>PAN Card</Text>
                  <Text style={styles.cardStatus}>Verified</Text>
                </View>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Shield size={24} color="#F59E0B" />
              <Text style={styles.infoText}>
                Your identity has been verified and your account is now fully activated. You can access all features.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={handleContinue}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#F59E0B', '#EAB308']}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Home size={20} color="#FFFFFF" style={styles.buttonIcon} />
                <Text style={styles.buttonText}>Continue to Upload Documents</Text>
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
    paddingVertical: 40,
  },
  content: {
    flex: 1,
    alignItems: 'center',
  },
  successIconContainer: {
    position: 'relative',
    marginBottom: 32,
  },
  successIconGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#06D6A0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  confetti: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 2,
    top: 60,
    left: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  verificationCards: {
    width: '100%',
    marginBottom: 24,
  },
  verificationCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#06D6A0',
  },
  cardIconContainer: {
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  cardStatus: {
    fontSize: 14,
    color: '#06D6A0',
    fontWeight: '500',
  },
  infoCard: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    width: '100%',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#F59E0B',
    lineHeight: 20,
    marginLeft: 12,
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    width: '100%',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});