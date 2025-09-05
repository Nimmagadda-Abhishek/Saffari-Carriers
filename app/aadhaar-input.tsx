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
import { CreditCard, AlertCircle, ArrowRight } from 'lucide-react-native';
import { router } from 'expo-router';


export default function AadhaarInput() {
  
  
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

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


  const formatAadhaar = (text: string) => {
    const cleaned = text.replace(/\s/g, '');
    const limited = cleaned.slice(0, 12);
    const formatted = limited.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted;
  };

  const handleAadhaarChange = (text: string) => {
    const formatted = formatAadhaar(text);
    setAadhaarNumber(formatted);
    setError('');
  };

  const validateAadhaarInput = () => {
    const cleaned = aadhaarNumber.replace(/\s/g, '');
    if (cleaned.length !== 12) { // Simple length check
      setError('Aadhaar number must be 12 digits');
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

  const handleSubmit = async () => {
    if (!validateAadhaarInput()) return;

    try {
      setLoading(true);
      const cleanedNumber = aadhaarNumber.replace(/\s/g, '');

      // Simulate API call
      const result = await new Promise(resolve => {
        setTimeout(() => {
          // Simulate success
          resolve({
            referenceId: 'dummy_ref_123',
            maskedMobile: 'XXXXXX1234',
            status: 'OTP_SENT',
            message: 'OTP sent successfully (simulated)',
          });
          // Simulate failure (uncomment to test failure scenario)
          // resolve({
          //   status: 'FAILED',
          //   message: 'Simulated failure: Invalid Aadhaar number',
          // });
        }, 1500); // Simulate network delay
      });
      
      console.log('API Result:', result);

      if (result && (result as any).referenceId && (result as any).status === 'OTP_SENT') {
        // Navigate to OTP screen with the transaction data
        router.push({
          pathname: '/aadhaar-otp',
          params: {
            aadhaarNumber: cleanedNumber,
            maskedMobile: (result as any).maskedMobile || 'XXXXXX1234',
            referenceId: (result as any).referenceId,
          },
        });
      } else {
        Alert.alert(
          'Verification Failed',
          (result as any)?.message || 'Could not get a verification reference. Please try again.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('API Error:', error);
      Alert.alert(
        'Verification Failed',
        'Unable to send OTP. Please check your Aadhaar number and try again.',
        [{ text: 'OK' }]
      );
      shakeInput();
    } finally {
      setLoading(false);
    }
  };

  const isValid = aadhaarNumber.replace(/\s/g, '').length === 12;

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
                  colors={['#F59E0B', '#EAB308']}
                  style={styles.iconGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <CreditCard size={32} color="#FFFFFF" strokeWidth={2} />
                </LinearGradient>
              </View>

              <Text style={styles.title}>Enter Aadhaar Number</Text>
              <Text style={styles.subtitle}>
                We'll send an OTP to your registered mobile number
              </Text>

              <Animated.View 
                style={[
                  styles.inputContainer,
                  { transform: [{ translateX: shakeAnim }] },
                ]}
              >
                <Text style={styles.inputLabel}>Aadhaar Number</Text>
                <TextInput
                  ref={inputRef}
                  style={[styles.input, error && styles.inputError]}
                  value={aadhaarNumber}
                  onChangeText={handleAadhaarChange}
                  placeholder="XXXX XXXX XXXX"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                  maxLength={14}
                  autoComplete="off"
                  autoCorrect={false}
                  testID="aadhaar-input"
                />
                {error ? (
                  <View style={styles.errorContainer}>
                    <AlertCircle size={16} color="#EF4444" />
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : (
                  <Text style={styles.helperText}>
                    Enter your 12-digit Aadhaar number
                  </Text>
                )}
              </Animated.View>

              <View style={styles.infoCard}>
                <View style={styles.infoIcon}>
                  <AlertCircle size={20} color="#F59E0B" />
                </View>
                <Text style={styles.infoText}>
                  Your Aadhaar details are encrypted and secure. We only use them for verification purposes.
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.button, !isValid && styles.buttonDisabled]}
                onPress={handleSubmit}
                disabled={!isValid || loading}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={!isValid ? ['#64748B', '#475569'] : ['#F59E0B', '#EAB308']}
                  style={styles.buttonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {loading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <>
                      <Text style={styles.buttonText}>Send OTP</Text>
                      <ArrowRight size={20} color="#FFFFFF" style={styles.buttonIcon} />
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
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
    shadowColor: '#F59E0B',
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
  inputContainer: {
    marginBottom: 24,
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
    fontSize: 18,
    fontWeight: '500',
    color: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#475569',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    letterSpacing: 2,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  helperText: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 6,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  errorText: {
    fontSize: 13,
    color: '#EF4444',
    marginLeft: 4,
  },
  infoCard: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)',
  },
  infoIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#F59E0B',
    lineHeight: 18,
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#F59E0B',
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
});