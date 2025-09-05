import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Image,
  Alert,
  ActivityIndicator,
  AlertButton,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Camera, Check, User, Mail, Phone, Package, Truck } from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../hooks/useAuth";
import { useRegisterUser } from "../hooks/useApiMutations";

// UserType is now 'CUSTOMER' | 'CARRIER' as per RegisterUserRequest

export default function BasicProfileScreen() {
  const { user, refreshUser } = useAuth();
  const { mutateAsync: registerUser, isPending: registering } = useRegisterUser();
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(user?.email || "");
  const [mobile, setMobile] = useState(user?.phone || "");
  const [gender, setGender] = useState<"MALE" | "FEMALE" | "OTHER">("MALE");
  const [userType, setUserType] = useState<'CUSTOMER' | 'CARRIER'>('CUSTOMER');
  const [age, setAge] = useState<number>(18);
  const [aadharNumber, setAadharNumber] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [progressPercentage, setProgressPercentage] = useState(0);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    const fields = [email, mobile, userType].filter(Boolean).length;
    const progress = fields / 3;
    setProgressPercentage(Math.round(progress * 100));
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [email, mobile, userType]);

  const handleFieldBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const getProgress = () => {
    let completed = 0;
    const total = 5;
    
    if (fullName.trim().length > 0) completed++;
    if (email.trim().length > 0) completed++;
    if (mobile.trim().length >= 10) completed++;
    if (gender) completed++;
    if (userType) completed++;
    
    return (completed / total) * 100;
  };

  const isFormValid = () => {
    // Basic field presence checks
    if (!fullName.trim()) return false;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return false;
    if (mobile.trim().length < 10) return false;
    if (!gender) return false;
    if (!userType) return false;
    
    // Age validation
    if (isNaN(age) || age < 18 || age > 100) return false;
    
    // Aadhar validation (12 digits, numbers only)
    const cleanAadhar = aadharNumber.replace(/\s+/g, '');
    if (cleanAadhar.length !== 12 || !/^\d+$/.test(cleanAadhar)) return false;
    
    // PAN validation (5 letters, 4 numbers, 1 letter)
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber)) return false;
    
    return true;
  };

  const generateNextUid = () => {
    // Always generate a new unique UID on every call
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substr(2, 9);
    return `user_${timestamp}_${randomStr}`;
  };

  const sanitizePhoneNumber = (phone: string) => {
    // Remove all non-numeric characters
    const cleanedPhone = phone.replace(/\D/g, '');
    
    // If it starts with country code, keep it; otherwise add default
    if (cleanedPhone.length === 10) {
      return cleanedPhone; // Assume it's already formatted correctly
    } else if (cleanedPhone.length > 10) {
      return cleanedPhone; // Keep as is if longer (might include country code)
    }
    
    return cleanedPhone;
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.toLowerCase());
  };

  const handleContinue = async () => {
    router.push('/address');
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <View style={styles.progressDots}>
              <View style={[styles.dot, styles.dotActive]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <Text style={styles.progressText}>Step 1 of 4</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBg}>
              <Animated.View 
                style={[
                  styles.progressBarFill,
                  { width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%']
                  })}
                ]} 
              />
            </View>
            <Text style={styles.progressBarText}>
              {Math.round(getProgress())}% Complete
            </Text>
          </View>

          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Form Card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Basic Information</Text>
              
              {/* Profile Photo Section */}
              <View style={styles.photoSection}>
                <TouchableOpacity
                  style={styles.photoContainer}
                  onPress={pickImage}
                  disabled={registering}
                >
                  {profileImage ? (
                    <Image source={{ uri: profileImage }} style={styles.profileImage} />
                  ) : (
                    <View style={styles.photoPlaceholder}>
                      <User size={32} color="#999999" />
                    </View>
                  )}
                  <View style={styles.cameraButton}>
                    <Camera size={16} color="#FFFFFF" />
                  </View>
                </TouchableOpacity>
                <Text style={styles.photoText}>Add Profile Photo</Text>
                <Text style={styles.photoSubtext}>Optional</Text>
              </View>

              {/* Full Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name *</Text>
                <View style={[
                  styles.inputContainer,
                  touched.fullName && !fullName.trim() && styles.inputError,
                  fullName.trim().length > 0 && styles.inputSuccess
                ]}>
                  <User size={20} color="#666666" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your full name"
                    value={fullName}
                    onChangeText={setFullName}
                    onBlur={() => setTouched({ ...touched, fullName: true })}
                    editable={!registering}
                    autoCapitalize="words"
                    maxLength={50}
                  />
                  {fullName.trim().length > 0 && (
                    <Check size={20} color="#10B981" />
                  )}
                </View>
                {touched.fullName && !fullName.trim() && (
                  <Text style={styles.errorText}>Full name is required</Text>
                )}
              </View>

              {/* Email Field */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address *</Text>
                <View style={[
                  styles.inputContainer,
                  touched.email && (!email.trim() || !validateEmail(email.trim())) && styles.inputError,
                  email.trim().length > 0 && validateEmail(email.trim()) && styles.inputSuccess
                ]}>
                  <Mail size={20} color="#666666" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    onBlur={() => handleFieldBlur("email")}
                    placeholder="Enter your email address"
                    placeholderTextColor="#999999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!registering}
                    maxLength={100}
                  />
                  {email.trim().length > 0 && validateEmail(email.trim()) && (
                    <Check size={20} color="#10B981" />
                  )}
                </View>
                {touched.email && (!email.trim() || !validateEmail(email.trim())) && (
                  <Text style={styles.errorText}>
                    {!email.trim() ? 'Email is required' : 'Please enter a valid email address'}
                  </Text>
                )}
              </View>

              {/* Mobile Number Field */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Mobile Number *</Text>
                <View style={[
                  styles.inputContainer,
                  touched.mobile && mobile.trim().length < 10 && styles.inputError,
                  mobile.trim().length >= 10 && styles.inputSuccess
                ]}>
                  <Phone size={20} color="#666666" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    value={mobile}
                    onChangeText={(text) => {
                      // Allow only numbers and common phone formatting characters
                      const cleaned = text.replace(/[^\d\s\-\+\(\)]/g, '');
                      setMobile(cleaned);
                    }}
                    onBlur={() => handleFieldBlur("mobile")}
                    placeholder="Enter your mobile number"
                    placeholderTextColor="#999999"
                    keyboardType="phone-pad"
                    editable={!registering}
                    maxLength={15}
                  />
                  {mobile.trim().length >= 10 && (
                    <Check size={20} color="#10B981" />
                  )}
                </View>
                {touched.mobile && mobile.trim().length < 10 && (
                  <Text style={styles.errorText}>Mobile number must be at least 10 digits</Text>
                )}
              </View>

              {/* Gender Selection */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Gender *</Text>
                <View style={styles.userTypeContainer}>
                  <TouchableOpacity
                    style={[
                      styles.userTypeOption,
                      gender === "MALE" && styles.userTypeOptionActive,
                    ]}
                    onPress={() => setGender("MALE")}
                    disabled={registering}
                  >
                    <View
                      style={[
                        styles.userTypeIcon,
                        { backgroundColor: gender === "MALE" ? "#FEE2E2" : "#F3F4F6" },
                      ]}
                    >
                      <User size={24} color={gender === "MALE" ? "#E53E3E" : "#666666"} />
                    </View>
                    <View style={styles.userTypeContent}>
                      <Text
                        style={[
                          styles.userTypeTitle,
                          gender === "MALE" && styles.userTypeTitleActive,
                        ]}
                      >
                        Male
                      </Text>
                    </View>
                    {gender === "MALE" && (
                      <View style={styles.userTypeCheck}>
                        <Check size={16} color="#E53E3E" />
                      </View>
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.userTypeOption,
                      gender === "FEMALE" && styles.userTypeOptionActive,
                    ]}
                    onPress={() => setGender("FEMALE")}
                    disabled={registering}
                  >
                    <View
                      style={[
                        styles.userTypeIcon,
                        { backgroundColor: gender === "FEMALE" ? "#FEE2E2" : "#F3F4F6" },
                      ]}
                    >
                      <User size={24} color={gender === "FEMALE" ? "#E53E3E" : "#666666"} />
                    </View>
                    <View style={styles.userTypeContent}>
                      <Text
                        style={[
                          styles.userTypeTitle,
                          gender === "FEMALE" && styles.userTypeTitleActive,
                        ]}
                      >
                        Female
                      </Text>
                    </View>
                    {gender === "FEMALE" && (
                      <View style={styles.userTypeCheck}>
                        <Check size={16} color="#E53E3E" />
                      </View>
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Age Field */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Age *</Text>
                <View style={[
                  styles.inputContainer,
                  touched.age && (!age || age < 18 || age > 100) && styles.inputError,
                  age >= 18 && age <= 100 && styles.inputSuccess
                ]}>
                  <TextInput
                    style={styles.input}
                    value={age ? age.toString() : ''}
                    onChangeText={(text) => {
                      const num = parseInt(text, 10);
                      setAge(isNaN(num) ? 0 : num);
                    }}
                    onBlur={() => setTouched({ ...touched, age: true })}
                    placeholder="Enter your age"
                    placeholderTextColor="#999999"
                    keyboardType="number-pad"
                    editable={!registering}
                    maxLength={3}
                  />
                  {age >= 18 && age <= 100 && (
                    <Check size={20} color="#10B981" />
                  )}
                </View>
                {touched.age && (!age || age < 18 || age > 100) && (
                  <Text style={styles.errorText}>
                    {!age ? 'Age is required' : 'Age must be between 18 and 100'}
                  </Text>
                )}
              </View>

              {/* Aadhar Number Field */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Aadhar Number *</Text>
                <View style={[
                  styles.inputContainer,
                  touched.aadharNumber && aadharNumber.replace(/\s+/g, '').length !== 12 && styles.inputError,
                  aadharNumber.replace(/\s+/g, '').length === 12 && styles.inputSuccess
                ]}>
                  <TextInput
                    style={styles.input}
                    value={aadharNumber}
                    onChangeText={(text) => {
                      // Allow only digits and spaces, format as XXXX XXXX XXXX
                      const cleaned = text.replace(/[^\d]/g, '');
                      let formatted = '';
                      for (let i = 0; i < cleaned.length; i++) {
                        if (i > 0 && i % 4 === 0) formatted += ' ';
                        formatted += cleaned[i];
                      }
                      setAadharNumber(formatted);
                    }}
                    onBlur={() => setTouched({ ...touched, aadharNumber: true })}
                    placeholder="Enter 12-digit Aadhar number"
                    placeholderTextColor="#999999"
                    keyboardType="number-pad"
                    editable={!registering}
                    maxLength={14} // 12 digits + 2 spaces
                  />
                  {aadharNumber.replace(/\s+/g, '').length === 12 && (
                    <Check size={20} color="#10B981" />
                  )}
                </View>
                {touched.aadharNumber && aadharNumber.replace(/\s+/g, '').length !== 12 && (
                  <Text style={styles.errorText}>
                    {!aadharNumber.trim() ? 'Aadhar number is required' : 'Must be 12 digits'}
                  </Text>
                )}
              </View>

              {/* PAN Number Field */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>PAN Number *</Text>
                <View style={[
                  styles.inputContainer,
                  touched.panNumber && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber) && styles.inputError,
                  /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber) && styles.inputSuccess
                ]}>
                  <TextInput
                    style={[styles.input, { textTransform: 'uppercase' }]}
                    value={panNumber}
                    onChangeText={(text) => {
                      // Allow only alphanumeric and auto-uppercase
                      const cleaned = text.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
                      setPanNumber(cleaned);
                    }}
                    onBlur={() => setTouched({ ...touched, panNumber: true })}
                    placeholder="Enter PAN number (e.g., ABCDE1234F)"
                    placeholderTextColor="#999999"
                    autoCapitalize="characters"
                    editable={!registering}
                    maxLength={10}
                  />
                  {/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber) && (
                    <Check size={20} color="#10B981" />
                  )}
                </View>
                {touched.panNumber && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber) && (
                  <Text style={styles.errorText}>
                    {!panNumber.trim() ? 'PAN number is required' : 'Invalid PAN format (e.g., ABCDE1234F)'}
                  </Text>
                )}
              </View>

              {/* User Type Selection */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>I want to *</Text>
                <View style={styles.userTypeContainer}>
                  <TouchableOpacity
                    style={[
                      styles.userTypeOption,
                      userType === "CUSTOMER" && styles.userTypeOptionActive,
                    ]}
                    onPress={() => setUserType("CUSTOMER")}
                    disabled={registering}
                  >
                    <View
                      style={[
                        styles.userTypeIcon,
                        { backgroundColor: userType === "CUSTOMER" ? "#FEE2E2" : "#F3F4F6" },
                      ]}
                    >
                      <Package size={24} color={userType === "CUSTOMER" ? "#E53E3E" : "#666666"} />
                    </View>
                    <View style={styles.userTypeContent}>
                      <Text
                        style={[
                          styles.userTypeTitle,
                          userType === "CUSTOMER" && styles.userTypeTitleActive,
                        ]}
                      >
                        Send Packages
                      </Text>
                      <Text style={styles.userTypeDescription}>
                        Send packages to others
                      </Text>
                    </View>
                    {userType === "CUSTOMER" && (
                      <View style={styles.userTypeCheck}>
                        <Check size={16} color="#E53E3E" />
                      </View>
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.userTypeOption,
                      userType === "CARRIER" && styles.userTypeOptionActive,
                    ]}
                    onPress={() => setUserType("CARRIER")}
                    disabled={registering}
                  >
                    <View
                      style={[
                        styles.userTypeIcon,
                        { backgroundColor: userType === "CARRIER" ? "#FEE2E2" : "#F3F4F6" },
                      ]}
                    >
                      <Truck size={24} color={userType === "CARRIER" ? "#E53E3E" : "#666666"} />
                    </View>
                    <View style={styles.userTypeContent}>
                      <Text
                        style={[
                          styles.userTypeTitle,
                          userType === "CARRIER" && styles.userTypeTitleActive,
                        ]}
                      >
                        Carry Packages
                      </Text>
                      <Text style={styles.userTypeDescription}>
                        Deliver packages for others
                      </Text>
                    </View>
                    {userType === "CARRIER" && (
                      <View style={styles.userTypeCheck}>
                        <Check size={16} color="#E53E3E" />
                      </View>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Continue Button */}
            <TouchableOpacity
              style={[
                styles.continueButton,
                (!isFormValid() || registering) && styles.continueButtonDisabled,
              ]}
              onPress={handleContinue}
              disabled={false} // For testing purposes, always enable
              activeOpacity={0.8}
            >
              {registering ? (
                <View style={styles.buttonLoadingContainer}>
                  <ActivityIndicator color="#FFFFFF" size="small" />
                  <Text style={[styles.continueButtonText, { marginLeft: 8 }]}>
                    Registering...
                  </Text>
                </View>
              ) : (
                <Text style={styles.continueButtonText}>Continue</Text>
              )}
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  progressContainer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  progressDots: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D1D5DB",
  },
  dotActive: {
    backgroundColor: "#E53E3E",
    width: 24,
  },
  progressText: {
    fontSize: 12,
    color: "#666666",
    fontWeight: "500",
  },
  progressBarContainer: {
    marginBottom: 24,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#E53E3E",
    borderRadius: 3,
    width: "100%",
  },
  progressBarText: {
    fontSize: 12,
    color: "#666666",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 24,
  },
  photoSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  photoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: "hidden",
    marginBottom: 12,
  },
  profileImage: {
    width: "100%",
    height: "100%",
  },
  photoPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#E53E3E",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  photoText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333333",
    marginBottom: 2,
  },
  photoSubtext: {
    fontSize: 12,
    color: "#999999",
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333333",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
  },
  inputError: {
    borderColor: "#E53E3E",
    backgroundColor: "#FEF2F2",
  },
  inputSuccess: {
    borderColor: "#10B981",
    backgroundColor: "#F0FDF4",
  },
  inputVerified: {
    backgroundColor: "#F9FAFB",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1A1A1A",
  },
  inputDisabled: {
    color: "#666666",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#22C55E",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  errorText: {
    fontSize: 12,
    color: "#E53E3E",
    marginTop: 4,
    marginLeft: 4,
  },
  dropdownText: {
    flex: 1,
    fontSize: 15,
    color: "#1A1A1A",
  },
  dropdownPlaceholder: {
    color: "#999999",
  },
  dropdownOptions: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 1000,
  },
  dropdownOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  dropdownOptionActive: {
    backgroundColor: "#FEF2F2",
  },
  dropdownOptionText: {
    fontSize: 15,
    color: "#333333",
  },
  dropdownOptionTextActive: {
    color: "#E53E3E",
    fontWeight: "500",
  },
  continueButton: {
    backgroundColor: "#E53E3E",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: "#E53E3E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  continueButtonDisabled: {
    backgroundColor: "#FCA5A5",
    shadowOpacity: 0.1,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonLoadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  inputIcon: {
    marginRight: 12,
  },
  userTypeContainer: {
    gap: 12,
  },
  userTypeOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  userTypeOptionActive: {
    borderColor: "#E53E3E",
    backgroundColor: "#FEF2F2",
  },
  userTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  userTypeContent: {
    flex: 1,
  },
  userTypeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  userTypeTitleActive: {
    color: "#E53E3E",
  },
  userTypeDescription: {
    fontSize: 13,
    color: "#666666",
    lineHeight: 18,
  },
  userTypeCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
  },
});