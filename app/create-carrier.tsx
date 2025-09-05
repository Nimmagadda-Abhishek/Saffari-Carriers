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
  MapPin
} from "lucide-react-native";
import { router } from "expo-router";

export default function CreateCarrierScreen() {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [transportType, setTransportType] = useState("");
  const [maxWeight, setMaxWeight] = useState("");
  const [maxQty, setMaxQty] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [productTypes, setProductTypes] = useState("");

  const handleBack = () => {
    router.push('/request-info');
  };

  const handleSwapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const handleCreate = () => {
    console.log("Creating carrier route...");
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
            <Text style={styles.headerTitle}>Create Carrier</Text>
            <Text style={styles.headerSubtitle}>Delivering More Than Just Packages</Text>
          </View>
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

          {/* Transport Type */}
          <View style={styles.section}>
            <Text style={styles.inputLabel}>Transport type</Text>
            <TouchableOpacity style={styles.dropdownInput}>
              <Text style={[styles.dropdownText, !transportType && { color: "#9CA3AF" }]}>
                {transportType || "Select transport type"}
              </Text>
              <ChevronDown color="#6B7280" size={20} />
            </TouchableOpacity>
          </View>

          {/* Weight and Quantity */}
          <View style={styles.section}>
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Max weight / Kg</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder=""
                  value={maxWeight}
                  onChangeText={setMaxWeight}
                  keyboardType="numeric"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Max Qty.</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder=""
                  value={maxQty}
                  onChangeText={setMaxQty}
                  keyboardType="numeric"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>
          </View>

          {/* Carrier Person Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Carrier person details</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Full name</Text>
              <TextInput
                style={styles.textInput}
                placeholder=""
                value={fullName}
                onChangeText={setFullName}
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Mobile No.</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder=""
                  value={mobileNo}
                  onChangeText={setMobileNo}
                  keyboardType="phone-pad"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Age</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder=""
                  value={age}
                  onChangeText={setAge}
                  keyboardType="numeric"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Gender Selection */}
            <View style={styles.genderContainer}>
              <TouchableOpacity 
                style={[styles.genderOption, gender === "male" && styles.genderSelected]}
                onPress={() => setGender("male")}
              >
                <View style={[styles.radio, gender === "male" && styles.radioSelected]} />
                <Text style={styles.genderText}>Male</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.genderOption, gender === "female" && styles.genderSelected]}
                onPress={() => setGender("female")}
              >
                <View style={[styles.radio, gender === "female" && styles.radioSelected]} />
                <Text style={styles.genderText}>Female</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.genderOption, gender === "others" && styles.genderSelected]}
                onPress={() => setGender("others")}
              >
                <View style={[styles.radio, gender === "others" && styles.radioSelected]} />
                <Text style={styles.genderText}>Others</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>What product type you accepted?</Text>
              <TouchableOpacity style={styles.dropdownInput}>
                <Text style={[styles.dropdownText, !productTypes && { color: "#9CA3AF" }]}>
                  {productTypes || "Select product types"}
                </Text>
                <ChevronDown color="#6B7280" size={20} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Create Button */}
          <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
            <Text style={styles.createButtonText}>Create</Text>
          </TouchableOpacity>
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
  content: {
    padding: 20,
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
  genderContainer: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 16,
  },
  genderOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  genderSelected: {},
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#D1D5DB",
  },
  radioSelected: {
    borderColor: "#E53E3E",
    backgroundColor: "#E53E3E",
  },
  genderText: {
    fontSize: 16,
    color: "#374151",
  },
  createButton: {
    backgroundColor: "#E53E3E",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 24,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});