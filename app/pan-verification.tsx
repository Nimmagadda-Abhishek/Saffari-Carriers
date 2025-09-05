import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CreditCard, AlertCircle, ArrowRight, CheckCircle } from 'lucide-react-native';
import { router } from 'expo-router';


export default function PANVerification() {
  
  const [panNumber, setPanNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const successAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
    
    setTimeout(() => {
      inputRef.current?.focus();
    }, 500);
  }, []);

  const formatPAN = (text: string) => {
    const cleaned = text.replace(/[^A-Z0-9]/g, '').toUpperCase();
    return cleaned.slice(0, 10);
  };

  const handlePanChange = (text: string) => {
    const formatted = formatPAN(text);
    setPanNumber(formatted);
    setError('');
  };

  const validateInputs = () => {
    if (!panNumber.trim()) {
      setError('PAN number is required');
      shakeInput();
      return false;
    }

    // Simple PAN validation (e.g., 5 chars, 4 digits, 1 char)
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(panNumber)) {
      setError('Invalid PAN number format (e.g., ABCDE1234F)');
      shakeInput();
      return false;
    }

    return true;
  };

  const shakeInput = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const showSuccessAnimation = () => {
    Animated.sequence([
      Animated.spring(successAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.delay(800),
    ]).start(() => {
      router.push('/document-upload');
    });
  };

  const handleSubmit = async () => {
    if (!validateInputs()) return; // Removed || !user?.id

    try {
      setLoading(true);
      // Simulate API call
      const result = await new Promise(resolve => {
        setTimeout(() => {
          // Simulate success
          resolve(true);
          // Simulate failure (uncomment to test failure scenario)
          // resolve(false);
        }, 1500); // Simulate network delay
      });
      
      if (result) {
        showSuccessAnimation();
      } else {
        Alert.alert(
          'Verification Failed',
          'Simulated PAN verification failed. Please try again.',
          [{ text: 'OK' }]
        );
        shakeInput();
      }
    } catch (error) {
      Alert.alert(
        'Verification Failed',
        'An unexpected error occurred during simulated PAN verification. Please try again.',
        [{ text: 'OK' }]
      );
      shakeInput();
    } finally {
      setLoading(false);
    }
  };

  const isValid = panNumber.length === 10; // Updated isValid constant

  return (
    <LinearGradient
      colors={['#0F172A', '#1E293B', '#334155']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Animated.View 
              style={[
                styles.content,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  })}],
                },
              ]}
            >
              <View style={styles.iconContainer}>
                <LinearGradient
                  colors={['#8B5CF6', '#A855F7']}
                  style={styles.iconGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <CreditCard size={32} color="#FFFFFF" strokeWidth={2} />
                </LinearGradient>
              </View>

              <Text style={styles.title}>PAN Verification</Text>
              <Text style={styles.subtitle}>
                Enter your PAN details for identity verification
              </Text>

              <Animated.View 
                style={[
                  styles.formContainer,
                  { transform: [{ translateX: shakeAnim }] },
                ]}
              >
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>PAN Number</Text>
                  <TextInput
                    ref={inputRef}
                    style={[styles.input, error && styles.inputError]}
                    value={panNumber}
                    onChangeText={handlePanChange}
                    placeholder="ABCDE1234F"
                    placeholderTextColor="#9CA3AF"
                    autoCapitalize="characters"
                    maxLength={10}
                    autoComplete="off"
                    autoCorrect={false}
                    testID="pan-input"
                  />
                </View>

                {/* Removed Full Name and Date of Birth input fields */}

                {error ? (
                  <View style={styles.errorContainer}>
                    <AlertCircle size={16} color="#EF4444" />
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : (
                  <Text style={styles.helperText}>
                    All details must match your PAN card exactly
                  </Text>
                )}
              </Animated.View>

              <View style={styles.infoCard}>
                <View style={styles.infoIcon}>
                  <AlertCircle size={20} color="#8B5CF6" />
                </View>
                <Text style={styles.infoText}>
                  Your PAN details are securely encrypted and used only for verification purposes.
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.button, !isValid && styles.buttonDisabled]}
                onPress={handleSubmit}
                disabled={!isValid || loading}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={!isValid ? ['#64748B', '#475569'] : ['#8B5CF6', '#A855F7']}
                  style={styles.buttonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {loading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <>
                      <Text style={styles.buttonText}>Verify PAN</Text>
                      <ArrowRight size={20} color="#FFFFFF" style={styles.buttonIcon} />
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View 
              style={[
                styles.successOverlay,
                {
                  opacity: successAnim,
                  transform: [{ scale: successAnim }],
                  pointerEvents: 'none',
                },
              ]}
            >
              <View style={styles.successCard}>
                <CheckCircle size={64} color="#10B981" strokeWidth={2} />
                <Text style={styles.successText}>PAN Verified!</Text>
              </View>
            </Animated.View>

          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  content: {
    flex: 1,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  formContainer: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: '500',
    color: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#475569',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  helperText: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 6,
    textAlign: 'center',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  errorText: {
    fontSize: 13,
    color: '#EF4444',
    marginLeft: 4,
  },
  infoCard: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  infoIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#8B5CF6',
    lineHeight: 18,
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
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
  successOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  successCard: {
    alignItems: 'center',
  },
  successText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#10B981',
    marginTop: 16,
  },
});