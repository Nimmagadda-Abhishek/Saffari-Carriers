import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppStore } from '@/store/appStore';
import DatePickerModal from '@/components/ui/DatePickerModal';
import DateTimePicker from '@react-native-community/datetimepicker';

const CreateCarrierScreen = () => {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const { fromLocation: storeFrom, toLocation: storeTo } = useAppStore();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [transportType, setTransportType] = useState('');
  const [maxWeight, setMaxWeight] = useState('');
  const [maxQty, setMaxQty] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [productType, setProductType] = useState('');
  const [otherProductType, setOtherProductType] = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const productTypes = ['Medical', 'Food', 'Furniture', 'Electrical Appliances', 'Others'];
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showTransportModal, setShowTransportModal] = useState(false);

  const handleDateSelect = (selected: string) => {
    setDate(selected);
  };

  // Ensure time follows Indian Standard Time (UTC+05:30), and display in 12-hour format with AM/PM
  const handleTimeChange = (event: any, selected?: Date) => {
    if (selected) {
      const utcH = selected.getUTCHours();
      const utcM = selected.getUTCMinutes();
      let totalMinutes = utcH * 60 + utcM + 330; // IST = UTC + 330 minutes
      totalMinutes = ((totalMinutes % 1440) + 1440) % 1440; // clamp to 0..1439

      const istH24 = Math.floor(totalMinutes / 60);
      const istM = totalMinutes % 60;
      const period = istH24 >= 12 ? 'PM' : 'AM';
      const istH12 = istH24 % 12 === 0 ? 12 : istH24 % 12;

      const hh = istH12.toString().padStart(2, '0');
      const mm = istM.toString().padStart(2, '0');
      setTime(`${hh}:${mm} ${period}`);
    }
    setShowTimePicker(false);
  };

  const closeSuccessModal = () => setShowSuccessModal(false);
  const handleSuccessOk = () => {
    setShowSuccessModal(false);
    router.push('/(tabs)/deliver');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* From Location */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>From</Text>
          <TouchableOpacity onPress={() => router.push('/from')}>
            <View style={styles.locationInputContainer}>
              <View style={styles.locationDot} />
              <TextInput
                style={styles.locationInput}
                value={storeFrom?.description || fromLocation}
                onChangeText={setFromLocation}
                placeholder="Enter starting location"
                editable={false}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* To Location */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>To</Text>
          <TouchableOpacity onPress={() => router.push('/to')}>
            <View style={styles.locationInputContainer}>
              <View style={styles.locationDot} />
              <TextInput
                style={styles.locationInput}
                value={storeTo?.description || toLocation}
                onChangeText={setToLocation}
                placeholder="Enter destination"
                editable={false}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Date and Time */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.flex1]}>
            <Text style={styles.inputLabel}>Date</Text>
            <TouchableOpacity style={styles.dateTimeContainer} onPress={() => setShowDateModal(true)}>
              <Ionicons name="calendar-outline" size={20} color="#666" />
              <Text style={styles.dateTimeText}>{date || 'Select date'}</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.inputGroup, styles.flex1, styles.marginLeft]}>
            <Text style={styles.inputLabel}>Time</Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => setShowTimePicker(true)}>
              <Text style={styles.dropdownText}>{time || 'Select time'}</Text>
              <Ionicons name="chevron-down" size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Transport Type */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Transport type</Text>
          <TouchableOpacity style={styles.dropdown} onPress={() => setShowTransportModal(true)}>
            <Text style={styles.dropdownText}>{transportType || 'Select transport type'}</Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Max Weight and Max Qty */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.flex1]}>
            <Text style={styles.inputLabel}>Max weight / Kg</Text>
            <TextInput
              style={styles.textInput}
              value={maxWeight}
              onChangeText={setMaxWeight}
              placeholder="Enter max weight"
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.inputGroup, styles.flex1, styles.marginLeft]}>
            <Text style={styles.inputLabel}>Max Qty</Text>
            <TextInput
              style={styles.textInput}
              value={maxQty}
              onChangeText={setMaxQty}
              placeholder="Enter max quantity"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Carrier Person Details */}
        <Text style={styles.sectionTitle}>Carrier person details</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Full name</Text>
          <TextInput
            style={styles.textInput}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter full name"
          />
        </View>

        {/* Mobile No and Age */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.flex1]}>
            <Text style={styles.inputLabel}>Mobile No</Text>
            <TextInput
              style={styles.textInput}
              value={mobileNo}
              onChangeText={setMobileNo}
              placeholder="Enter mobile number"
              keyboardType="phone-pad"
            />
          </View>
          <View style={[styles.inputGroup, styles.flex1, styles.marginLeft]}>
            <Text style={styles.inputLabel}>Age</Text>
            <TextInput
              style={styles.textInput}
              value={age}
              onChangeText={setAge}
              placeholder="Enter age"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Gender Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Gender</Text>
          <View style={styles.genderContainer}>
            <TouchableOpacity
              style={[styles.genderButton, gender === 'Male' && styles.genderButtonActive]}
              onPress={() => setGender('Male')}
            >
              <View style={[styles.radioButton, gender === 'Male' && styles.radioButtonActive]} />
              <Text style={[styles.genderText, gender === 'Male' && styles.genderTextActive]}>Male</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.genderButton, gender === 'Female' && styles.genderButtonActive]}
              onPress={() => setGender('Female')}
            >
              <View style={[styles.radioButton, gender === 'Female' && styles.radioButtonActive]} />
              <Text style={[styles.genderText, gender === 'Female' && styles.genderTextActive]}>Female</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.genderButton, gender === 'Others' && styles.genderButtonActive]}
              onPress={() => setGender('Others')}
            >
              <View style={[styles.radioButton, gender === 'Others' && styles.radioButtonActive]} />
              <Text style={[styles.genderText, gender === 'Others' && styles.genderTextActive]}>Others</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Accepted Products */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>What product type you accepted?</Text>
          <TouchableOpacity style={styles.dropdown} onPress={() => setShowProductModal(true)}>
            <Text style={styles.dropdownText}>{productType || 'Select product types'}</Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {productType === 'Others' && (
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Other Product Type</Text>
            <TextInput
              style={styles.textInput}
              value={otherProductType}
              onChangeText={setOtherProductType}
              placeholder="Enter product type"
            />
          </View>
        )}

        <View style={styles.spacer} />
      </ScrollView>

      {/* Create Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.createButton} onPress={() => setShowSuccessModal(true)}>
          <Text style={styles.createButtonText}>Create</Text>
        </TouchableOpacity>
      </View>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent={true}
        animationType="fade"
        onRequestClose={closeSuccessModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={60} color="#4CAF50" />
            </View>
            <Text style={styles.successTitle}>Carrier request has been updated!</Text>
            <TouchableOpacity style={styles.okButton} onPress={handleSuccessOk}>
              <Text style={styles.okButtonText}>Ok</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Date Picker Modal */}
      <DatePickerModal
        visible={showDateModal}
        onClose={() => setShowDateModal(false)}
        onDateSelect={handleDateSelect}
        selectedDate={date}
      />

      {/* Time Picker (native) */}
      {showTimePicker && (
        <DateTimePicker
          value={time ? new Date(`1970-01-01T${time}:00`) : new Date()}
          mode="time"
          is24Hour={true}
          display="default"
          onChange={handleTimeChange}
        />
      )}

      {/* Transport Type Modal */}
      <Modal
        visible={showTransportModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowTransportModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.successTitle}>Select Transport Type</Text>
            {['Private', 'Public', 'Commercial'].map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.dropdown, { marginBottom: 8 }]}
                onPress={() => { setTransportType(t); setShowTransportModal(false); }}
              >
                <Text style={{ fontSize: 16, color: '#333' }}>{t}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.okButton, { backgroundColor: '#666' }]} onPress={() => setShowTransportModal(false)}>
              <Text style={styles.okButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Product Type Modal */}
      <Modal
        visible={showProductModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowProductModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.successTitle}>Select Product Type</Text>
            {productTypes.map((p) => (
              <TouchableOpacity
                key={p}
                style={[styles.dropdown, { marginBottom: 8 }]}
                onPress={() => { setProductType(p); setShowProductModal(false); }}
              >
                <Text style={{ fontSize: 16, color: '#333' }}>{p}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.okButton, { backgroundColor: '#666' }]} onPress={() => setShowProductModal(false)}>
              <Text style={styles.okButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginHorizontal: 32,
    minWidth: 280,
  },
  successIcon: {
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  okButton: {
    backgroundColor: '#E53E3E',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  okButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  locationInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  locationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E53E3E',
    marginRight: 12,
  },
  locationInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
  },
  flex1: {
    flex: 1,
  },
  marginLeft: {
    marginLeft: 12,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dateTimeText: {
    fontSize: 16,
    color: '#999',
    marginLeft: 8,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dropdownText: {
    fontSize: 16,
    color: '#999',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
    marginTop: 8,
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  genderButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    marginRight: 8,
  },
  radioButtonActive: {
    borderColor: '#E53E3E',
    backgroundColor: '#E53E3E',
  },
  genderText: {
    fontSize: 16,
    color: '#666',
  },
  genderTextActive: {
    color: '#333',
    fontWeight: '600',
  },
  spacer: {
    height: 100,
  },
  bottomContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  createButton: {
    backgroundColor: '#E53E3E',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default CreateCarrierScreen;
