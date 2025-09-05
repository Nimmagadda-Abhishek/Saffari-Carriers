import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { apiService } from '../services/api';
import { DocumentVerificationResponse } from '../types/api';

export default function DocumentVerificationScreen() {
  const router = useRouter();
  const { userId } = useLocalSearchParams<{ userId: string }>();
  
  const [step, setStep] = useState<'upload' | 'aadhaar' | 'pan' | 'complete'>('upload');
  const [isLoading, setIsLoading] = useState(false);
  
  // Document images
  const [aadharFront, setAadharFront] = useState<string | null>(null);
  const [aadharBack, setAadharBack] = useState<string | null>(null);
  const [panCard, setPanCard] = useState<string | null>(null);
  
  // Aadhaar verification
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [maskedMobile, setMaskedMobile] = useState('');
  const [otpExpiry, setOtpExpiry] = useState<Date | null>(null);
  
  // PAN verification
  const [panNumber, setPanNumber] = useState('');
  
  // Verification status
  const [verificationStatus, setVerificationStatus] = useState<DocumentVerificationResponse[]>([]);

  useEffect(() => {
    if (userId) {
      loadVerificationStatus();
    }
  }, [userId]);

  const loadVerificationStatus = async () => {
    try {
      const status = await apiService.getVerificationStatus(userId!);
      setVerificationStatus(status);
    } catch (error) {
      console.error('Failed to load verification status:', error);
    }
  };

  const pickImage = async (type: 'aadharFront' | 'aadharBack' | 'panCard') => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      switch (type) {
        case 'aadharFront':
          setAadharFront(uri);
          break;
        case 'aadharBack':
          setAadharBack(uri);
          break;
        case 'panCard':
          setPanCard(uri);
          break;
      }
    }
  };

  const uploadDocuments = async () => {
    if (!aadharFront || !aadharBack || !panCard) {
      Alert.alert('Error', 'Please upload all required documents');
      return;
    }

    setIsLoading(true);
    try {
      const documents: any = {};
      
      if (aadharFront) {
        const response = await fetch(aadharFront);
        const blob = await response.blob();
        documents.aadharFrontImage = new File([blob], 'aadhaar_front.jpg', { type: 'image/jpeg' });
      }
      
      if (aadharBack) {
        const response = await fetch(aadharBack);
        const blob = await response.blob();
        documents.aadharBackImage = new File([blob], 'aadhaar_back.jpg', { type: 'image/jpeg' });
      }
      
      if (panCard) {
        const response = await fetch(panCard);
        const blob = await response.blob();
        documents.panCardImage = new File([blob], 'pan_card.jpg', { type: 'image/jpeg' });
      }

      await apiService.uploadDocuments(userId!, documents);
      setStep('aadhaar');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to upload documents');
    } finally {
      setIsLoading(false);
    }
  };

  const sendAadhaarOtp = async () => {
    if (!aadhaarNumber || aadhaarNumber.length !== 12) {
      Alert.alert('Error', 'Please enter a valid 12-digit Aadhaar number');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiService.sendAadhaarOtp(userId!, aadhaarNumber);
      setOtpSent(true);
      setReferenceId(response.referenceId || '');
      setMaskedMobile(response.maskedMobileNumber || '');
      
      if (response.otpExpiryMinutes) {
        const expiryTime = new Date();
        expiryTime.setMinutes(expiryTime.getMinutes() + response.otpExpiryMinutes);
        setOtpExpiry(expiryTime);
      }
      
      Alert.alert('Success', `OTP sent to ${response.maskedMobileNumber}`);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const verifyAadhaarOtp = async () => {
    if (!otp || otp.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit OTP');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiService.verifyAadhaarOtp(userId!, referenceId, otp);
      if (response.status === 'VERIFIED') {
        Alert.alert('Success', 'Aadhaar verified successfully!');
        setStep('pan');
      } else {
        Alert.alert('Error', response.message || 'OTP verification failed');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'OTP verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const verifyPan = async () => {
    if (!panNumber || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber)) {
      Alert.alert('Error', 'Please enter a valid PAN number (e.g., ABCDE1234F)');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiService.verifyPan(userId!, panNumber);
      if (response.status === 'VERIFIED') {
        Alert.alert('Success', 'PAN verified successfully!');
        setStep('complete');
        loadVerificationStatus();
      } else {
        Alert.alert('Error', response.message || 'PAN verification failed');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'PAN verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const renderUploadStep = () => (
    <View>
      <Text className="text-xl font-bold mb-4">Upload Documents</Text>
      <Text className="text-gray-600 mb-6">
        Please upload clear photos of your documents for verification
      </Text>

      {/* Aadhaar Front */}
      <View className="mb-4">
        <Text className="text-sm font-medium mb-2">Aadhaar Card (Front) *</Text>
        <TouchableOpacity
          onPress={() => pickImage('aadharFront')}
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 items-center"
        >
          {aadharFront ? (
            <Image source={{ uri: aadharFront }} className="w-full h-32 rounded" />
          ) : (
            <Text className="text-gray-500">Tap to upload Aadhaar front</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Aadhaar Back */}
      <View className="mb-4">
        <Text className="text-sm font-medium mb-2">Aadhaar Card (Back) *</Text>
        <TouchableOpacity
          onPress={() => pickImage('aadharBack')}
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 items-center"
        >
          {aadharBack ? (
            <Image source={{ uri: aadharBack }} className="w-full h-32 rounded" />
          ) : (
            <Text className="text-gray-500">Tap to upload Aadhaar back</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* PAN Card */}
      <View className="mb-6">
        <Text className="text-sm font-medium mb-2">PAN Card *</Text>
        <TouchableOpacity
          onPress={() => pickImage('panCard')}
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 items-center"
        >
          {panCard ? (
            <Image source={{ uri: panCard }} className="w-full h-32 rounded" />
          ) : (
            <Text className="text-gray-500">Tap to upload PAN card</Text>
          )}
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={uploadDocuments}
        disabled={isLoading || !aadharFront || !aadharBack || !panCard}
        className={`py-4 rounded-lg ${
          aadharFront && aadharBack && panCard ? 'bg-blue-500' : 'bg-gray-300'
        }`}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white text-center font-semibold">Continue</Text>
        )}
      </TouchableOpacity>
    </View>
  );

  const renderAadhaarStep = () => (
    <View>
      <Text className="text-xl font-bold mb-4">Verify Aadhaar</Text>
      
      {!otpSent ? (
        <View>
          <Text className="text-gray-600 mb-4">
            Enter your Aadhaar number to receive OTP for verification
          </Text>
          
          <View className="mb-4">
            <Text className="text-sm font-medium mb-2">Aadhaar Number *</Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-4 py-3"
              placeholder="Enter 12-digit Aadhaar number"
              value={aadhaarNumber}
              onChangeText={setAadhaarNumber}
              keyboardType="numeric"
              maxLength={12}
            />
          </View>

          <TouchableOpacity
            onPress={sendAadhaarOtp}
            disabled={isLoading || aadhaarNumber.length !== 12}
            className={`py-4 rounded-lg ${
              aadhaarNumber.length === 12 ? 'bg-blue-500' : 'bg-gray-300'
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-center font-semibold">Send OTP</Text>
            )}
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <Text className="text-gray-600 mb-4">
            OTP sent to {maskedMobile}. Please enter the 6-digit OTP.
          </Text>
          
          <View className="mb-4">
            <Text className="text-sm font-medium mb-2">Enter OTP *</Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-4 py-3"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChangeText={setOtp}
              keyboardType="numeric"
              maxLength={6}
            />
          </View>

          <TouchableOpacity
            onPress={verifyAadhaarOtp}
            disabled={isLoading || otp.length !== 6}
            className={`py-4 rounded-lg mb-4 ${
              otp.length === 6 ? 'bg-blue-500' : 'bg-gray-300'
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-center font-semibold">Verify OTP</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setOtpSent(false)}>
            <Text className="text-blue-500 text-center">Resend OTP</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  const renderPanStep = () => (
    <View>
      <Text className="text-xl font-bold mb-4">Verify PAN</Text>
      <Text className="text-gray-600 mb-4">
        Enter your PAN number for verification
      </Text>
      
      <View className="mb-4">
        <Text className="text-sm font-medium mb-2">PAN Number *</Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3"
          placeholder="Enter PAN number (e.g., ABCDE1234F)"
          value={panNumber}
          onChangeText={(text) => setPanNumber(text.toUpperCase())}
          autoCapitalize="characters"
          maxLength={10}
        />
      </View>

      <TouchableOpacity
        onPress={verifyPan}
        disabled={isLoading || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber)}
        className={`py-4 rounded-lg ${
          /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber) ? 'bg-blue-500' : 'bg-gray-300'
        }`}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white text-center font-semibold">Verify PAN</Text>
        )}
      </TouchableOpacity>
    </View>
  );

  const renderCompleteStep = () => (
    <View className="items-center">
      <Text className="text-xl font-bold mb-4 text-green-600">Verification Complete!</Text>
      <Text className="text-gray-600 mb-6 text-center">
        Your documents have been verified successfully. You can now access all features.
      </Text>
      
      <View className="w-full mb-6">
        <Text className="text-lg font-semibold mb-2">Verification Status:</Text>
        {verificationStatus.map((status, index) => (
          <View key={index} className="flex-row justify-between items-center py-2">
            <Text className="text-gray-700">{status.documentType}</Text>
            <Text className={`font-semibold ${
              status.status === 'VERIFIED' ? 'text-green-600' : 'text-orange-600'
            }`}>
              {status.status}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        onPress={() => router.push('/profile')}
        className="bg-blue-500 py-4 px-8 rounded-lg"
      >
        <Text className="text-white font-semibold">Go to Profile</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">
        {/* Progress Indicator */}
        <View className="flex-row justify-between mb-8">
          {['upload', 'aadhaar', 'pan', 'complete'].map((stepName, index) => (
            <View key={stepName} className="flex-1 items-center">
              <View
                className={`w-8 h-8 rounded-full items-center justify-center ${
                  step === stepName || 
                  ['upload', 'aadhaar', 'pan', 'complete'].indexOf(step) > index
                    ? 'bg-blue-500'
                    : 'bg-gray-300'
                }`}
              >
                <Text className="text-white text-xs">{index + 1}</Text>
              </View>
              <Text className="text-xs mt-1 capitalize">{stepName}</Text>
            </View>
          ))}
        </View>

        {/* Step Content */}
        {step === 'upload' && renderUploadStep()}
        {step === 'aadhaar' && renderAadhaarStep()}
        {step === 'pan' && renderPanStep()}
        {step === 'complete' && renderCompleteStep()}
      </View>
    </ScrollView>
  );
}
