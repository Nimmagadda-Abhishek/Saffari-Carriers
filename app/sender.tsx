import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { RotateCcw } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { router } from "expo-router";



const SenderScreen = () => {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    productName: '',
    productValue: '',
    productType: '',
    weight: '',
    width: '',
    length: '',
    height: ''
  });

  const updateFormData = useCallback((field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSwapLocations = () => {
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const handleDateChange = () => {
    const today = new Date().toLocaleDateString();
    updateFormData('date', today);
  };

  const handleTimeChange = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateFormData('time', now);
  };

  // Ask permission and open gallery for picking an image
  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'We need access to your photos to upload a product image.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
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
      backgroundColor: '#f3f4f6',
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
      top: 24, // avoid percentage strings which are not supported in RN StyleSheet types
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
    addressContainer: {
      backgroundColor: '#f9fafb',
      padding: 16,
      borderRadius: 8,
      marginBottom: 20,
    },
    addressTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#111827',
      marginBottom: 8,
    },
    addressText: {
      fontSize: 14,
      color: '#6b7280',
      lineHeight: 20,
    },
    uploadContainer: {
      borderWidth: 2,
      borderColor: '#e5e7eb',
      borderStyle: 'dashed',
      borderRadius: 8,
      padding: 32,
      alignItems: 'center',
      marginBottom: 20,
    },
    uploadText: {
      fontSize: 16,
      color: '#6b7280',
    },
    addButton: {
      borderWidth: 2,
      borderColor: '#ef4444',
      borderStyle: 'dashed',
      borderRadius: 8,
      paddingVertical: 16,
      alignItems: 'center',
      marginBottom: 20,
    },
    addButtonText: {
      color: '#ef4444',
      fontSize: 16,
      fontWeight: '500',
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
          style={[styles.tabButton, styles.inactiveTab]}
          onPress={() => { router.push('/create-carrier'); }}
        >
          <Text style={[styles.tabText, styles.inactiveTabText]}>
            Carrier
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, styles.activeTab]}
          onPress={() => { router.push('/create-sender'); }}
        >
          <Text style={[styles.tabText, styles.activeTabText]}>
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
              params: { returnTo: 'sender', currentValue: formData.from }
            })}
          >
            <Text style={{ color: formData.from ? '#111827' : '#6b7280' }}>
              {formData.from || 'Enter pickup location'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.swapButton} onPress={handleSwapLocations}>
            <RotateCcw size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>To</Text>
          <TouchableOpacity 
            style={styles.input}
            onPress={() => router.push({
              pathname: '/to',
              params: { returnTo: 'sender', currentValue: formData.to }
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
            <TextInput
              style={styles.input}
              placeholder="Select date"
              value={formData.date}
              onChangeText={(text) => updateFormData('date', text)}
            />
          </View>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Time</Text>
            <TextInput
              style={styles.input}
              placeholder="Select time"
              value={formData.time}
              onChangeText={(text) => updateFormData('time', text)}
            />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Product Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter product name"
            value={formData.productName}
            onChangeText={(text) => updateFormData('productName', text)}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Value of the product</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter product value"
            value={formData.productValue}
            onChangeText={(text) => updateFormData('productValue', text)}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Product type</Text>
          <TextInput
            style={styles.input}
            placeholder="Select product type"
            value={formData.productType}
            onChangeText={(text) => updateFormData('productType', text)}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Weight</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter weight"
              value={formData.weight}
              onChangeText={(text) => updateFormData('weight', text)}
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Width</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter width"
              value={formData.width}
              onChangeText={(text) => updateFormData('width', text)}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Length</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter length"
              value={formData.length}
              onChangeText={(text) => updateFormData('length', text)}
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.inputContainer, styles.halfInput]}>
            <Text style={styles.label}>Height</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter height"
              value={formData.height}
              onChangeText={(text) => updateFormData('height', text)}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.addressContainer}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <Text style={styles.addressTitle}>Delivery Address</Text>
            <TouchableOpacity>
              <Text style={{ color: '#ef4444', fontSize: 14 }}>Change</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.addressTitle}>Ananth S</Text>
          <Text style={styles.addressText}>
            52/32B, Saran Street, Kuberan Nagar, Madurai,{'\n'}
            Pincode - 620001
          </Text>
          <Text style={styles.addressText}>Phone: 7586214577, 8458652214</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Upload product photo copy</Text>
          <TouchableOpacity style={styles.uploadContainer} onPress={pickImage}>
            {imageUri ? (
              <>
                <Image
                  source={{ uri: imageUri }}
                  style={{ width: 160, height: 120, borderRadius: 8, marginBottom: 8 }}
                  contentFit="cover"
                />
                <Text style={styles.uploadText}>Tap to change photo</Text>
              </>
            ) : (
              <Text style={styles.uploadText}>Choose File</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={()=>router.push('/request-info')}>
          <Text style={styles.addButtonText}>Add more product</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SenderScreen;
