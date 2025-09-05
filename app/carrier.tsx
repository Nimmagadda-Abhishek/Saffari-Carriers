import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { RotateCcw, Calendar, ChevronDown } from 'lucide-react-native';
import { router } from "expo-router";

const CarrierFormScreen = () => {
  const [activeTab, setActiveTab] = useState('Carrier');
  const [selectedGender, setSelectedGender] = useState('Male');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    transportType: '',
    maxWeight: '',
    maxQty: '',
    pickupPoint: '',
    fullName: '',
    mobileNo: '',
    age: '',
    productType: '',
    productTypeOther: '',
  });

  // date/time picker state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  // dropdown state
  const [transportOpen, setTransportOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSwapLocations = () => {
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
    },
    header: {
      paddingHorizontal: 20,
      paddingVertical: 24,
      borderBottomWidth: 1,
      borderBottomColor: '#e5e5e5',
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 12,
      color: '#6b7280',
    },
    tabContainer: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      marginBottom: 20,
    },
    tabButton: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 20,
      marginHorizontal: 4,
    },
    activeTab: {
      backgroundColor: '#ef4444',
    },
    inactiveTab: {
      backgroundColor: '#fce7f3',
    },
    tabText: {
      textAlign: 'center',
      fontWeight: '500',
    },
    activeTabText: {
      color: '#fff',
    },
    inactiveTabText: {
      color: '#6b7280',
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
    },
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: '500',
      color: '#374151',
      marginBottom: 8,
    },
    input: {
      borderWidth: 1,
      borderColor: '#e5e7eb',
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 12,
      fontSize: 16,
      color: '#6b7280',
    },
    swapButton: {
      position: 'absolute',
      right: 16,
      top: 24, // use fixed value to avoid percentage in RN StyleSheet types
      backgroundColor: '#ef4444',
      padding: 10,
      borderRadius: 20,
      zIndex: 10,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    halfInput: {
      flex: 1,
      marginRight: 8,
    },
    genderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 24,
    },
    genderOption: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 32,
    },
    radioButton: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: '#d1d5db',
      marginRight: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    radioButtonSelected: {
      borderColor: '#ef4444',
      backgroundColor: '#ef4444',
    },
    radioButtonInner: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#fff',
    },
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 32,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderWidth: 2,
      borderColor: '#d1d5db',
      borderRadius: 4,
      marginRight: 12,
      marginTop: 2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkboxSelected: {
      borderColor: '#ef4444',
      backgroundColor: '#ef4444',
    },
    checkboxInner: {
      width: 12,
      height: 8,
    },
    createButton: {
      backgroundColor: '#ef4444',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
    },
    createButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
    bottomNav: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: '#fff',
      borderTopWidth: 1,
      borderTopColor: '#e5e5e5',
      paddingVertical: 8,
    },
    navContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    navButton: {
      alignItems: 'center',
    },
    navIcon: {
      marginBottom: 4,
    },
    navText: {
      fontSize: 10,
      color: '#6b7280',
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Select Create</Text>
        <Text style={styles.subtitle}>"Delivering More Than Just Packages"</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Carrier' ? styles.activeTab : styles.inactiveTab]}
          onPress={() => setActiveTab('Carrier')}
        >
          <Text style={[styles.tabText, activeTab === 'Carrier' ? styles.activeTabText : styles.inactiveTabText]}>
            Carrier
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, styles.inactiveTab]}
          onPress={() => router.push('/sender')}
        >
          <Text style={[styles.tabText, styles.inactiveTabText]}>
            Sender
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* From/To Section */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>From</Text>
          <TouchableOpacity 
            style={styles.input}
            onPress={() => router.push({
              pathname: '/from',
              params: { returnTo: 'carrier', currentValue: formData.from }
            })}
          >
            <Text style={{ color: formData.from ? '#111827' : '#6b7280' }}>
              {formData.from || 'Enter pickup location'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.swapButton} onPress={handleSwapLocations}>
            <RotateCcw size={16} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>To</Text>
          <TouchableOpacity 
            style={styles.input}
            onPress={() => router.push({
              pathname: '/to',
              params: { returnTo: 'carrier', currentValue: formData.to }
            })}
          >
            <Text style={{ color: formData.to ? '#111827' : '#6b7280' }}>
              {formData.to || 'Enter delivery location'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Date</Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <View style={[styles.input, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }] }>
                <Text style={{ color: formData.date ? '#111827' : '#6b7280' }}>{formData.date || 'Select date'}</Text>
                <Calendar size={18} color="#6b7280" />
              </View>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={formData.date ? new Date(formData.date) : new Date()}
                mode="date"
                display="default"
                onChange={(_, date) => {
                  setShowDatePicker(false);
                  if (date) {
                    updateFormData('date', date.toISOString());
                  }
                }}
              />
            )}
          </View>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Time</Text>
            <TouchableOpacity onPress={() => setShowTimePicker(true)}>
              <View style={[styles.input, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }] }>
                <Text style={{ color: formData.time ? '#111827' : '#6b7280' }}>{formData.time || 'Select time'}</Text>
                <Calendar size={18} color="#6b7280" />
              </View>
            </TouchableOpacity>
            {showTimePicker && (
              <DateTimePicker
                value={formData.time ? new Date(formData.time) : new Date()}
                mode="time"
                display="default"
                onChange={(_, date) => {
                  setShowTimePicker(false);
                  if (date) {
                    updateFormData('time', date.toISOString());
                  }
                }}
              />
            )}
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Transport type</Text>
          <TouchableOpacity onPress={() => setTransportOpen((v) => !v)}>
            <View style={[styles.input, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }] }>
              <Text style={{ color: formData.transportType ? '#111827' : '#6b7280' }}>
                {formData.transportType || 'Select transport type'}
              </Text>
              <ChevronDown size={18} color="#6b7280" />
            </View>
          </TouchableOpacity>
          {transportOpen && (
            <View style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, marginTop: 8 }}>
              {['Private', 'Public', 'Commercial'].map(option => (
                <TouchableOpacity
                  key={option}
                  onPress={() => { updateFormData('transportType', option); setTransportOpen(false); }}
                  style={{ paddingVertical: 12, paddingHorizontal: 16 }}
                >
                  <Text>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Max weight / Kg</Text>
            <TextInput
              style={styles.input}
              placeholder="Max weight"
              value={formData.maxWeight}
              onChangeText={(text) => updateFormData('maxWeight', text)}
            />
          </View>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Max Qty.</Text>
            <TextInput
              style={styles.input}
              placeholder="Max quantity"
              value={formData.maxQty}
              onChangeText={(text) => updateFormData('maxQty', text)}
            />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Pickup point</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter pickup point"
            value={formData.pickupPoint}
            onChangeText={(text) => updateFormData('pickupPoint', text)}
          />
        </View>

        <Text style={[styles.label, { fontSize: 16, fontWeight: '600', marginTop: 20 }]}>Carrier person details</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter full name"
            value={formData.fullName}
            onChangeText={(text) => updateFormData('fullName', text)}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Mobile No.</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter mobile number"
              value={formData.mobileNo}
              onChangeText={(text) => updateFormData('mobileNo', text)}
              keyboardType="phone-pad"
            />
          </View>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Age</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter age"
              value={formData.age}
              onChangeText={(text) => updateFormData('age', text)}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={styles.genderOption}
            onPress={() => setSelectedGender('Male')}
          >
            <View style={[styles.radioButton, selectedGender === 'Male' && styles.radioButtonSelected]}>
              {selectedGender === 'Male' && <View style={styles.radioButtonInner} />}
            </View>
            <Text style={{ marginLeft: 8 }}>Male</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.genderOption}
            onPress={() => setSelectedGender('Female')}
          >
            <View style={[styles.radioButton, selectedGender === 'Female' && styles.radioButtonSelected]}>
              {selectedGender === 'Female' && <View style={styles.radioButtonInner} />}
            </View>
            <Text style={{ marginLeft: 8 }}>Female</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.genderOption}
            onPress={() => setSelectedGender('Others')}
          >
            <View style={[styles.radioButton, selectedGender === 'Others' && styles.radioButtonSelected]}>
              {selectedGender === 'Others' && <View style={styles.radioButtonInner} />}
            </View>
            <Text style={{ marginLeft: 8 }}>Others</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Product type accepted</Text>
          <TouchableOpacity onPress={() => setProductOpen((v) => !v)}>
            <View style={[styles.input, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }] }>
              <Text style={{ color: formData.productType ? '#111827' : '#6b7280' }}>
                {formData.productType || 'Select product type'}
              </Text>
              <ChevronDown size={18} color="#6b7280" />
            </View>
          </TouchableOpacity>
          {productOpen && (
            <View style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, marginTop: 8 }}>
              {['Medical', 'Food', 'Furniture', 'Electrical appliances', 'Others'].map(option => (
                <TouchableOpacity
                  key={option}
                  onPress={() => {
                    updateFormData('productType', option);
                    setProductOpen(false);
                  }}
                  style={{ paddingVertical: 12, paddingHorizontal: 16 }}
                >
                  <Text>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          {formData.productType === 'Others' && (
            <View style={{ marginTop: 12 }}>
              <TextInput
                style={styles.input}
                placeholder="Describe the product type"
                value={formData.productTypeOther}
                onChangeText={(text) => updateFormData('productTypeOther', text)}
              />
            </View>
          )}
        </View>

        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            style={[styles.checkbox, acceptedTerms && styles.checkboxSelected]}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
          >
            {acceptedTerms && <View style={styles.checkboxInner} />}
          </TouchableOpacity>
          <Text style={{ flex: 1, fontSize: 14, color: '#374151' }}>
            I agree to <Text style={{ color: '#3b82f6', textDecorationLine: 'underline' }}>Terms & Condition</Text>
          </Text>
        </View>

        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>Create</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default CarrierFormScreen;
