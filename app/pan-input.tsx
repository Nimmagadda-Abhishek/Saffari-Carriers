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
import { FileText, AlertCircle, CheckCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAppStore } from '@/hooks/useAppStore';
import { useMutation } from '@tanstack/react-query';

export default function PANInput() {
  const [panNumber, setPanNumber] = useState('');
  const [error, setError] = useState('');
  const { setPanVerified, user } = useAppStore();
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

  const verifyPanMutation = useMutation({
    mutationFn: async (pan: string) => {
      const response = await fetch(`https://api.example.com/document-verification/${user.id}/pan/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ panNumber: pan }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to verify PAN');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      console.log('PAN verified successfully:', data);
      showSuccessAnimation();
    },
    onError: (error) => {
      console.error('Error verifying PAN:', error);
      Alert.alert(
        'Verification Failed',
        'Unable to verify PAN. Please check your PAN number and try again.',
        [{ text: 'OK' }]
      );
      shakeInput();
    },
  });

  const formatPAN = (text: string) => {
    return text.toUpperCase().slice(0, 10);
  };

  const handlePANChange = (text: string) => {
    const formatted = formatPAN(text);
    setPanNumber(formatted);
    setError('');
  };

  const validatePAN = () => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(panNumber)) {
      setError('Invalid PAN format (e.g., ABCDE1234F)');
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
      setPanVerified(true);
      router.push('/success');
    });
  };

  const handleSubmit = () => {
    if (validatePAN()) {
      // For demo purposes, we'll simulate success
      showSuccessAnimation();
      
      // In production, uncomment this:
      // verifyPanMutation.mutate(panNumber);
    }
  };

  const isValid = panNumber.length === 10;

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
              <View style={styles.progressCard}>
                <View style={styles.progressStep}>
                  <CheckCircle size={20} color="#10B981" />
                  <Text style={styles.progressText}>Aadhaar Verified</Text>
                </View>
                <View style={styles.progressLine} />
                <View style={styles.progressStep}>
                  <View style={styles.progressCircle} />
                  <Text style={styles.progressTextActive}>PAN Verification</Text>
                </View>
              </View>

              <View style={styles.iconContainer}>
                <LinearGradient
                  colors={['#F59E0B', '#EAB308']}
                  style={styles.iconGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <FileText size={32} color="#FFFFFF" strokeWidth={2} />
                </LinearGradient>
              </View>

              <Text style={styles.title}>Enter PAN Number</Text>
              <Text style={styles.subtitle}>
                Final step! Verify your PAN for tax compliance
              </Text>

              <Animated.View 
                style={[
                  styles.inputContainer,
                  { transform: [{ translateX: shakeAnim }] },
                ]}
              >
                <Text style={styles.inputLabel}>PAN Number</Text>
                <TextInput
                  ref={inputRef}
                  style={[styles.input, error && styles.inputError]}
                  value={panNumber}
                  onChangeText={handlePANChange}
                  placeholder="ABCDE1234F"
                  placeholderTextColor="#9CA3AF"
                  autoCapitalize="characters"
                  maxLength={10}
                  autoComplete="off"
                  autoCorrect={false}
                  testID="pan-input"
                />
                {error ? (
                  <View style={styles.errorContainer}>
                    <AlertCircle size={16} color="#EF4444" />
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : (
                  <Text style={styles.helperText}>
                    Format: 5 letters, 4 numbers, 1 letter
                  </Text>
                )}
              </Animated.View>

              <View style={styles.infoCard}>
                <View style={styles.infoIcon}>
                  <AlertCircle size={20} color="#F59E0B" />
                </View>
                <Text style={styles.infoText}>
                  Your PAN details are encrypted and will be used only for verification and tax compliance purposes.
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.button, !isValid && styles.buttonDisabled]}
                onPress={handleSubmit}
                disabled={!isValid || verifyPanMutation.isPending}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={isValid ? ['#F59E0B', '#EAB308'] : ['#475569', '#64748B']}
                  style={styles.buttonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {verifyPanMutation.isPending ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text style={styles.buttonText}>Verify PAN</Text>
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
  progressCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  progressStep: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressLine: {
    width: 30,
    height: 2,
    backgroundColor: '#10B981',
    marginHorizontal: 8,
  },
  progressCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#F59E0B',
    backgroundColor: '#1E293B',
  },
  progressText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 6,
  },
  progressTextActive: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: '600',
    marginLeft: 6,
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
    letterSpacing: 1,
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