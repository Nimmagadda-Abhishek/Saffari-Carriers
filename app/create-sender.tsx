import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { 
  ArrowLeft, 
  Calendar, 
  ChevronDown,
  RotateCcw,
  MapPin,
  Plus,
  Upload
} from "lucide-react-native";
import { router } from "expo-router";
import DatePickerModal from "@/components/ui/DatePickerModal";

export default function CreateSenderScreen() {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [transportType, setTransportType] = useState("");
  const [maxWeight, setMaxWeight] = useState("");
  const [maxQty, setMaxQty] = useState("");
  const [pickupPoint, setPickupPoint] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [productName, setProductName] = useState("");
  const [productValue, setProductValue] = useState("");
  const [productType, setProductType] = useState("");
  const [weight, setWeight] = useState("");
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [height, setHeight] = useState("");

  const handleBack = () => {
    router.back();
  };

  const handleSwapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const handleCreate = () => {
    console.log("Creating sender request...");
    // Handle create logic
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <ArrowLeft color="#1F2937" size={24} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Select Create</Text>
            <Text style={styles.headerSubtitle}>Delivering More Than Just Packages</Text>
          </View>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabTextInactive}>Carrier</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, styles.tabActive]}>
            <Text style={styles.tabTextActive}>Sender</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Location Inputs */}
          <View style={styles.section}>
            <View style={styles.locationContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>From</Text>
                <View style={styles.inputWrapper}>
                  <MapPin color="#E53E3E" size={20} />
                  <TextInput
                    style={styles.locationInput}
                    placeholder=""
                    value={fromLocation}
                    onChangeText={setFromLocation}
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              </View>
              
              <TouchableOpacity style={styles.swapButton} onPress={handleSwapLocations}>
                <RotateCcw color="#E53E3E" size={20} />
              </TouchableOpacity>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>To</Text>
                <View style={styles.inputWrapper}>
                  <MapPin color="#E53E3E" size={20} />
                  <TextInput
                    style={styles.locationInput}
                    placeholder=""
                    value={toLocation}
                    onChangeText={setToLocation}
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Date and Time */}
          <View style={styles.section}>
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Date</Text>
                <TouchableOpacity style={styles.dateInput}>
                  <Calendar color="#6B7280" size={20} />
                  <Text style={[styles.dateText, !date && { color: "#9CA3AF" }]}>
                    {date || "Select date"}
                  </Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Time</Text>
                <TouchableOpacity style={styles.dateInput}>
                  <Text style={[styles.dateText, !time && { color: "#9CA3AF" }]}>
                    {time || "Select time"}
                  </Text>
                  <ChevronDown color="#6B7280" size={20} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Delivery Address */}
          <View style={styles.section}>
            <View style={styles.deliveryAddressHeader}>
              <Text style={styles.inputLabel}>Delivery Address</Text>
              <TouchableOpacity>
                <Text style={styles.changeText}>Change</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.addressCard}>
              <Text style={styles.addressName}>Ananth S</Text>
              <Text style={styles.addressText}>
                52/228, Saron Street, Kuberan Nagar, Madurai, 
                Pincode - 620001
              </Text>
              <Text style={styles.addressPhone}>Phone: 7586214577, 8458652214</Text>
            </View>
          </View>

          {/* Product Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Product details</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Product Name</Text>
              <TextInput
                style={styles.textInput}
                placeholder=""
                value={productName}
                onChangeText={setProductName}
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Value of the product</Text>
              <TextInput
                style={styles.textInput}
                placeholder=""
                value={productValue}
                onChangeText={setProductValue}
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Product type</Text>
                <TouchableOpacity style={styles.dropdownInput}>
                  <Text style={[styles.dropdownText, !productType && { color: "#9CA3AF" }]}>
                    {productType || "Select type"}
                  </Text>
                  <ChevronDown color="#6B7280" size={20} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Weight</Text>
                <View style={styles.weightInput}>
                  <TextInput
                    style={styles.weightTextInput}
                    placeholder=""
                    value={weight}
                    onChangeText={setWeight}
                    keyboardType="numeric"
                    placeholderTextColor="#9CA3AF"
                  />
                  <Text style={styles.unitText}>/ Kg</Text>
                </View>
              </View>
            </View>

            {/* Dimensions */}
            <View style={styles.dimensionsContainer}>
              <View style={styles.dimensionInputs}>
                <View style={styles.dimensionInput}>
                  <Text style={styles.inputLabel}>Width</Text>
                  <View style={styles.dimensionInputWrapper}>
                    <TextInput
                      style={styles.dimensionTextInput}
                      placeholder=""
                      value={width}
                      onChangeText={setWidth}
                      keyboardType="numeric"
                      placeholderTextColor="#9CA3AF"
                    />
                    <Text style={styles.dimensionUnit}>/ cm</Text>
                  </View>
                </View>

                <View style={styles.dimensionInput}>
                  <Text style={styles.inputLabel}>Length</Text>
                  <View style={styles.dimensionInputWrapper}>
                    <TextInput
                      style={styles.dimensionTextInput}
                      placeholder=""
                      value={length}
                      onChangeText={setLength}
                      keyboardType="numeric"
                      placeholderTextColor="#9CA3AF"
                    />
                    <Text style={styles.dimensionUnit}>/ cm</Text>
                  </View>
                </View>

                <View style={styles.dimensionInput}>
                  <Text style={styles.inputLabel}>Height</Text>
                  <View style={styles.dimensionInputWrapper}>
                    <TextInput
                      style={styles.dimensionTextInput}
                      placeholder=""
                      value={height}
                      onChangeText={setHeight}
                      keyboardType="numeric"
                      placeholderTextColor="#9CA3AF"
                    />
                    <Text style={styles.dimensionUnit}>/ cm</Text>
                  </View>
                </View>
              </View>

              <View style={styles.boxVisualization}>
                <View style={styles.box}>
                  <Text style={styles.boxLabel}>Height</Text>
                  <Text style={styles.boxLabel}>Width</Text>
                  <Text style={styles.boxLabel}>Length</Text>
                </View>
              </View>
            </View>

            {/* Upload Photo */}
            <View style={styles.uploadSection}>
              <Text style={styles.inputLabel}>Upload product photo copy</Text>
              <TouchableOpacity style={styles.uploadButton}>
                <Upload color="#6B7280" size={20} />
                <Text style={styles.uploadText}>Choose File</Text>
              </TouchableOpacity>
            </View>

            {/* Add More Product */}
            <TouchableOpacity style={styles.addMoreButton}>
              <Plus color="#3B82F6" size={20} />
              <Text style={styles.addMoreText}>Add more product</Text>
            </TouchableOpacity>
          </View>

          {/* Terms and Create Button */}
          <View style={styles.bottomSection}>
            <View style={styles.termsContainer}>
              <View style={styles.checkbox} />
              <Text style={styles.termsText}>I agree to Terms & Condition</Text>
            </View>

            <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
              <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  backButton: {
    marginRight: 16,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    margin: 20,
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 6,
  },
  tabActive: {
    backgroundColor: "#E53E3E",
  },
  tabTextInactive: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  tabTextActive: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  content: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  locationContainer: {
    gap: 16,
    position: "relative",
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 12,
  },
  locationInput: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
  },
  swapButton: {
    position: "absolute",
    right: 16,
    top: "50%",
    zIndex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  dateInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  dateText: {
    fontSize: 16,
    color: "#1F2937",
  },
  deliveryAddressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  changeText: {
    fontSize: 14,
    color: "#3B82F6",
    fontWeight: "500",
  },
  addressCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  addressName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 4,
  },
  addressPhone: {
    fontSize: 14,
    color: "#6B7280",
  },
  textInput: {
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 16,
    color: "#1F2937",
  },
  dropdownInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  dropdownText: {
    fontSize: 16,
    color: "#1F2937",
  },
  weightInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  weightTextInput: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
  },
  unitText: {
    fontSize: 16,
    color: "#E53E3E",
    fontWeight: "500",
  },
  dimensionsContainer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  dimensionInputs: {
    flex: 2,
    gap: 12,
  },
  dimensionInput: {
    flex: 1,
  },
  dimensionInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  dimensionTextInput: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
  },
  dimensionUnit: {
    fontSize: 16,
    color: "#E53E3E",
    fontWeight: "500",
  },
  boxVisualization: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: 80,
    height: 80,
    backgroundColor: "#FEF3C7",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#F59E0B",
  },
  boxLabel: {
    fontSize: 10,
    color: "#92400E",
    fontWeight: "500",
  },
  uploadSection: {
    marginBottom: 16,
  },
  uploadButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
    gap: 8,
  },
  uploadText: {
    fontSize: 16,
    color: "#6B7280",
  },
  addMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFF6FF",
    borderRadius: 8,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "#DBEAFE",
    borderStyle: "dashed",
    gap: 8,
  },
  addMoreText: {
    fontSize: 16,
    color: "#3B82F6",
    fontWeight: "500",
  },
  bottomSection: {
    marginBottom: 32,
  },
  termsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#D1D5DB",
  },
  termsText: {
    fontSize: 14,
    color: "#374151",
  },
  createButton: {
    backgroundColor: "#E53E3E",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});