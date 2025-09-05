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
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { 
  Home, 
  Briefcase, 
  ShoppingBag,
  Plus,
  Check,
  ChevronDown,
  Trash2,
  Edit3
} from "lucide-react-native";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/appStore";
import type { AddressRequest as CreateAddressRequest, AddressResponse } from "../types/api";

type AddressType = "HOME" | "OFFICE" | "SHOP";

// Type for the query parameters
type QueryParams = {
  firebaseUid?: string;
  fullName?: string;
  email?: string;
  mobile?: string;
  age?: string;
  gender?: string;
};

const validatePincode = (pincode: string) => {
  return /^[1-9][0-9]{5}$/.test(pincode);
};

export default function AddressScreen() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<AddressResponse[]>([]);
  const addressesLoading = false; // Always false for testing bypass
  
  
  const [queryParams, setQueryParams] = useState<QueryParams>({});
  
  // Initialize the form with user data from URL params or profile
  const [currentAddress, setCurrentAddress] = useState<CreateAddressRequest>({
    addressType: "HOME",
    fullName: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    mobile: "",
    isDefault: false,
  });
  
  // Get route parameters
  const params = useLocalSearchParams<QueryParams>();
  
  // Update form when params or user data changes
  useEffect(() => {
    setCurrentAddress(prevAddress => {
      const newFullName = params?.fullName || user?.fullName || prevAddress.fullName;
      const newMobile = params?.mobile || user?.mobile || prevAddress.mobile;

      // Only update if there's an actual change to avoid unnecessary re-renders
      if (prevAddress.fullName !== newFullName || prevAddress.mobile !== newMobile) {
        return {
          ...prevAddress,
          fullName: newFullName,
          mobile: newMobile
        };
      }
      return prevAddress; // No change, return previous state
    });
    
    setQueryParams(params || {});
    
    console.log('Updated address with params:', {
      params,
      user,
      // currentAddress is updated asynchronously, so logging it here might show the previous state.
      // For debugging, you might want to log the state after the component re-renders.
    });
  }, [params?.fullName, params?.mobile, user?.fullName, user?.mobile]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const addressTypes = [
    { value: "HOME" as const, label: "Home", icon: Home },
    { value: "OFFICE" as const, label: "Office", icon: Briefcase },
    { value: "SHOP" as const, label: "Shop", icon: ShoppingBag },
  ];

  const validateField = (field: string, value: string) => {
    const newErrors = { ...errors };
    
    switch (field) {
      case "fullName":
        if (!value?.trim()) {
          newErrors.fullName = "Name is required";
        } else {
          delete newErrors.fullName;
        }
        break;
      case "address":
        if (!value?.trim()) {
          newErrors.address = "Address is required";
        } else if (value.length > 500) {
          newErrors.address = "Address too long (max 500 characters)";
        } else {
          delete newErrors.address;
        }
        break;
      case "city":
        if (!value?.trim()) {
          newErrors.city = "City is required";
        } else {
          delete newErrors.city;
        }
        break;
      case "state":
        if (!value?.trim()) {
          newErrors.state = "State is required";
        } else {
          delete newErrors.state;
        }
        break;
      case "pincode":
        if (!value?.trim()) {
          newErrors.pincode = "Pincode is required";
        } else if (!validatePincode(value)) {
          newErrors.pincode = "Please enter valid 6-digit pincode";
        } else {
          delete newErrors.pincode;
        }
        break;
    }
    
    setErrors(newErrors);
  };

  const handleFieldBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    validateField(field, currentAddress[field as keyof CreateAddressRequest] as string);
  };

  const isFormValid = () => {
    return currentAddress.fullName.trim() && 
           currentAddress.address.trim() && 
           currentAddress.city.trim() && 
           currentAddress.state.trim() && 
           currentAddress.pincode.trim() && 
           validatePincode(currentAddress.pincode);
  };

  const handleAddAddress = async () => {
    if (!isFormValid()) {
      Alert.alert("Validation Error", "Please fill in all required fields correctly.");
      return;
    }
    
    // For testing purposes, bypass API calls
    try {
      setLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay

      if (editingId !== null) {
        // Simulate update
        setAddresses(prevAddresses => prevAddresses.map(addr => 
          addr.addressId === editingId ? { ...currentAddress, addressId: editingId } as AddressResponse : addr
        ));
      } else {
        // Simulate create
        const newAddress: AddressResponse = {
          ...currentAddress,
          addressId: Math.floor(Math.random() * 1000000), // Generate a dummy ID
        } as AddressResponse;
        setAddresses(prevAddresses => [...prevAddresses, newAddress]);
      }

      setCurrentAddress({
        addressType: "HOME",
        fullName: "",
        address: "",
        city: "",
        state: "",
        country: "India",
        pincode: "",
        mobile: "",
        isDefault: false,
      });
      setEditingId(null);
      setErrors({});
      setTouched({});
      router.push("/aadhar");
    } catch (error) {
      console.error("Error saving address (simulated):", error);
      Alert.alert("Error", "Failed to save address (simulated). Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditAddress = (address: AddressResponse) => {
    setCurrentAddress({
      addressType: address.addressType as 'HOME' | 'OFFICE' | 'SHOP',
      fullName: address.fullName,
      address: address.address,
      city: address.city,
      state: address.state,
      country: address.country,
      pincode: address.pincode,
      mobile: address.mobile || "",
      isDefault: address.isDefault,
    });
    setEditingId(address.addressId);
    setErrors({});
    setTouched({});
  };

  const handleDeleteAddress = async (addressId: number) => {
    Alert.alert(
      "Delete Address",
      "Are you sure you want to delete this address?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: async () => {
            // For testing purposes, bypass API calls
            try {
              setLoading(true); // Set loading for delete operation
              await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
              
              setAddresses(prevAddresses => prevAddresses.filter(addr => addr.addressId !== addressId));
              Alert.alert("Success", "Address deleted successfully (simulated).");
            } catch (error) {
              console.error("Error deleting address (simulated):", error);
              Alert.alert("Error", "Failed to delete address (simulated).");
            } finally {
              setLoading(false); // Reset loading
            }
          }
        }
      ]
    );
  };

  const handleContinue = () => {
    if (addresses && addresses.length > 0) {
      router.push("/aadhar");
    } else {
      Alert.alert("Add Address", "Please add at least one address to continue");
    }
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
          <View style={styles.progressContainer}>
            <View style={styles.progressDots}>
              <View style={[styles.dot, styles.dotCompleted]} />
              <View style={[styles.dot, styles.dotActive]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <Text style={styles.progressText}>Step 2 of 4</Text>
          </View>

          <Animated.View style={{ opacity: fadeAnim }}>
            {addressesLoading ? (
              <ActivityIndicator size="large" color="#E53E3E" />
            ) : addresses && addresses.length > 0 && (
              <View style={styles.addressesSection}>
                <Text style={styles.sectionTitle}>Your Addresses</Text>
                {addresses.map((address) => (
                  <View key={address.addressId} style={styles.addressCard}>
                    <View style={styles.addressHeader}>
                      <View style={styles.addressTypeTag}>
                        {React.createElement(
                          addressTypes.find(t => t.value === address.addressType)?.icon || Home,
                          { size: 14, color: "#E53E3E" }
                        )}
                        <Text style={styles.addressTypeText}>{address.addressType}</Text>
                      </View>
                      {address.isDefault && (
                        <View style={styles.defaultBadge}>
                          <Text style={styles.defaultText}>Default</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.addressName}>{address.fullName}</Text>
                    <Text style={styles.addressText}>{address.address}</Text>
                    <Text style={styles.addressDetails}>
                      {address.city}, {address.state} - {address.pincode}
                    </Text>
                    <View style={styles.addressActions}>
                      <TouchableOpacity 
                        style={styles.addressActionButton}
                        onPress={() => handleEditAddress(address)}
                      >
                        <Edit3 size={16} color="#E53E3E" />
                        <Text style={styles.addressActionText}>Edit</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.addressActionButton}
                        onPress={() => handleDeleteAddress(address.addressId)}
                      >
                        <Trash2 size={16} color="#666666" />
                        <Text style={[styles.addressActionText, { color: "#666666" }]}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                {editingId ? "Edit Address" : "Add your primary address"}
              </Text>

              

              <View style={styles.typeSelector}>
                {addressTypes.map((type) => (
                  <TouchableOpacity
                    key={type.value}
                    style={[
                      styles.typeOption,
                      currentAddress.addressType === type.value && styles.typeOptionActive,
                    ]}
                    onPress={() => setCurrentAddress({ ...currentAddress, addressType: type.value })}
                    activeOpacity={0.7}
                  >
                    {React.createElement(type.icon, {
                      size: 20,
                      color: currentAddress.addressType === type.value ? "#E53E3E" : "#666666",
                    })}
                    <Text style={[
                      styles.typeOptionText,
                      currentAddress.addressType === type.value && styles.typeOptionTextActive,
                    ]}>
                      {type.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name *</Text>
                <View style={[
                  styles.inputContainer,
                  touched.fullName && errors.fullName && styles.inputError,
                ]}>
                  <TextInput
                    style={styles.input}
                    value={currentAddress.fullName || ""}
                    onChangeText={(text) => {
                      setCurrentAddress({ ...currentAddress, fullName: text });
                      if (touched.fullName) validateField("fullName", text);
                    }}
                    onBlur={() => handleFieldBlur("fullName")}
                    placeholder="Enter name for this address"
                    placeholderTextColor="#999999"
                  />
                </View>
                {touched.fullName && errors.fullName && (
                  <Text style={styles.errorText}>{errors.fullName}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Complete Address *</Text>
                <View style={[
                  styles.inputContainer,
                  styles.textAreaContainer,
                  touched.address && errors.address && styles.inputError,
                ]}>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    value={currentAddress.address || ""}
                    onChangeText={(text) => {
                      setCurrentAddress({ ...currentAddress, address: text });
                      if (touched.address) validateField("address", text);
                    }}
                    onBlur={() => handleFieldBlur("address")}
                    placeholder="House/Flat No., Building, Street, Area"
                    placeholderTextColor="#999999"
                    multiline
                    numberOfLines={3}
                    maxLength={500}
                  />
                </View>
                <Text style={styles.charCount}>
                  {currentAddress.address?.length || 0}/500
                </Text>
                {touched.address && errors.address && (
                  <Text style={styles.errorText}>{errors.address}</Text>
                )}
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>City *</Text>
                  <View style={[
                    styles.inputContainer,
                    touched.city && errors.city && styles.inputError,
                  ]}>
                    <TextInput
                      style={styles.input}
                      value={currentAddress.city || ""}
                      onChangeText={(text) => {
                        setCurrentAddress({ ...currentAddress, city: text });
                        if (touched.city) validateField("city", text);
                      }}
                      onBlur={() => handleFieldBlur("city")}
                      placeholder="Enter city"
                      placeholderTextColor="#999999"
                    />
                  </View>
                  {touched.city && errors.city && (
                    <Text style={styles.errorText}>{errors.city}</Text>
                  )}
                </View>

                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>State *</Text>
                  <View style={[
                    styles.inputContainer,
                    touched.state && errors.state && styles.inputError,
                  ]}>
                    <TextInput
                      style={styles.input}
                      value={currentAddress.state || ""}
                      onChangeText={(text) => {
                        setCurrentAddress({ ...currentAddress, state: text });
                        if (touched.state) validateField("state", text);
                      }}
                      onBlur={() => handleFieldBlur("state")}
                      placeholder="Enter state"
                      placeholderTextColor="#999999"
                    />
                  </View>
                  {touched.state && errors.state && (
                    <Text style={styles.errorText}>{errors.state}</Text>
                  )}
                </View>
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Pincode *</Text>
                  <View style={[
                    styles.inputContainer,
                    touched.pincode && errors.pincode && styles.inputError,
                  ]}>
                    <TextInput
                      style={styles.input}
                      value={currentAddress.pincode || ""}
                      onChangeText={(text) => {
                        setCurrentAddress({ ...currentAddress, pincode: text.replace(/[^0-9]/g, "") });
                        if (touched.pincode) validateField("pincode", text);
                      }}
                      onBlur={() => handleFieldBlur("pincode")}
                      placeholder="6-digit pincode"
                      placeholderTextColor="#999999"
                      keyboardType="numeric"
                      maxLength={6}
                    />
                  </View>
                  {touched.pincode && errors.pincode && (
                    <Text style={styles.errorText}>{errors.pincode}</Text>
                  )}
                </View>

                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Mobile</Text>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      value={currentAddress.mobile || ""}
                      onChangeText={(text) => {
                        setCurrentAddress({ ...currentAddress, mobile: text });
                      }}
                      placeholder="Optional"
                      placeholderTextColor="#999999"
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={styles.defaultToggle}
                onPress={() => setCurrentAddress({ ...currentAddress, isDefault: !currentAddress.isDefault })}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.checkbox,
                  currentAddress.isDefault && styles.checkboxActive,
                ]}>
                  {currentAddress.isDefault && <Check size={14} color="#FFFFFF" />}
                </View>
                <Text style={styles.defaultToggleText}>Set as default address</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.addButton,
                  !isFormValid() && styles.addButtonDisabled,
                ]}
                onPress={handleAddAddress}
                disabled={!isFormValid() || loading}
                activeOpacity={0.8}
              >
                {loading ? <ActivityIndicator color="#E53E3E" /> : <Plus size={20} color="#E53E3E" />}
                <Text style={styles.addButtonText}>
                  {editingId ? "Update Address" : "Add Address"}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.continueButton,
                (!addresses || addresses.length === 0) && styles.continueButtonDisabled,
              ]}
              onPress={handleContinue}
              disabled={!addresses || addresses.length === 0}
              activeOpacity={0.8}
            >
              <Text style={styles.continueButtonText}>Continue</Text>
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
    marginBottom: 24,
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
  dotCompleted: {
    backgroundColor: "#22C55E",
  },
  progressText: {
    fontSize: 12,
    color: "#666666",
    fontWeight: "500",
  },
  addressesSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  addressCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  addressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  addressTypeTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  addressTypeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E53E3E",
    textTransform: "uppercase",
  },
  defaultBadge: {
    backgroundColor: "#E53E3E",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  defaultText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  addressName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 20,
    marginBottom: 4,
  },
  addressDetails: {
    fontSize: 13,
    color: "#999999",
    marginBottom: 12,
  },
  addressActions: {
    flexDirection: "row",
    gap: 16,
  },
  addressActionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  addressActionText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#E53E3E",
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
    marginBottom: 20,
  },
  autocompleteContainer: {
    marginBottom: 16,
    zIndex: 1000,
  },
  autocompleteInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    fontSize: 15,
    color: "#1A1A1A",
  },
  autocompleteListView: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginTop: 4,
  },
  typeSelector: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  typeOption: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  typeOptionActive: {
    borderColor: "#E53E3E",
    backgroundColor: "#FEF2F2",
  },
  typeOptionText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666666",
  },
  typeOptionTextActive: {
    color: "#E53E3E",
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333333",
    marginBottom: 8,
  },
  inputContainer: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    justifyContent: "center",
  },
  textAreaContainer: {
    height: 80,
    paddingVertical: 12,
  },
  inputError: {
    borderColor: "#E53E3E",
  },
  input: {
    fontSize: 15,
    color: "#1A1A1A",
  },
  textArea: {
    textAlignVertical: "top",
  },
  charCount: {
    fontSize: 11,
    color: "#999999",
    textAlign: "right",
    marginTop: 4,
  },
  errorText: {
    fontSize: 12,
    color: "#E53E3E",
    marginTop: 4,
    marginLeft: 4,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  defaultToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
    marginBottom: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxActive: {
    backgroundColor: "#E53E3E",
    borderColor: "#E53E3E",
  },
  defaultToggleText: {
    fontSize: 14,
    color: "#333333",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E53E3E",
    backgroundColor: "#FFFFFF",
  },
  addButtonDisabled: {
    borderColor: "#FCA5A5",
    opacity: 0.5,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#E53E3E",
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
});
