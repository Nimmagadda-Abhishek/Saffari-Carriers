import React, { useState } from 'react';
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
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiService } from '../services/api';
import { UserRegistrationRequest } from '../types/api';

const registrationSchema = z.object({
  firebaseUid: z.string().min(1, 'Firebase UID is required'),
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  email: z.string().email('Please enter a valid email'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number'),
  age: z.number().min(18, 'Must be at least 18 years old').max(100, 'Invalid age'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  userType: z.enum(['CUSTOMER', 'CARRIER']),
  aadharNumber: z.string().regex(/^\d{12}$/, 'Aadhaar must be exactly 12 digits'),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format (e.g., ABCDE1234F)'),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export default function RegisterScreen() {
  const router = useRouter();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      firebaseUid: 'temp_uid_' + Date.now(), // Replace with actual Firebase UID
      gender: 'MALE',
      userType: 'CUSTOMER',
    },
  });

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

  const onSubmit = async (data: RegistrationFormData) => {
    setIsLoading(true);
    try {
      let imageFile: File | undefined;
      
      if (profileImage) {
        // Convert image URI to File for upload
        const response = await fetch(profileImage);
        const blob = await response.blob();
        imageFile = new File([blob], 'profile.jpg', { type: 'image/jpeg' });
      }

      const userProfile = await apiService.registerUser(data, imageFile);
      
      Alert.alert(
        'Success',
        'Registration successful! Please complete document verification.',
        [
          {
            text: 'Continue',
            onPress: () => router.push(`/document-verification?userId=${userProfile.userId}`),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">
        <Text className="text-2xl font-bold text-center mb-6">Create Account</Text>

        {/* Profile Image */}
        <View className="items-center mb-6">
          <TouchableOpacity onPress={pickImage} className="relative">
            {profileImage ? (
              <Image source={{ uri: profileImage }} className="w-24 h-24 rounded-full" />
            ) : (
              <View className="w-24 h-24 rounded-full bg-gray-200 items-center justify-center">
                <Text className="text-gray-500">Add Photo</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Full Name */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Full Name *</Text>
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter your full name"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.fullName && (
            <Text className="text-red-500 text-sm mt-1">{errors.fullName.message}</Text>
          )}
        </View>

        {/* Email */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Email *</Text>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter your email"
                value={value}
                onChangeText={onChange}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            )}
          />
          {errors.email && (
            <Text className="text-red-500 text-sm mt-1">{errors.email.message}</Text>
          )}
        </View>

        {/* Mobile */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Mobile Number *</Text>
          <Controller
            control={control}
            name="mobile"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter 10-digit mobile number"
                value={value}
                onChangeText={onChange}
                keyboardType="numeric"
                maxLength={10}
              />
            )}
          />
          {errors.mobile && (
            <Text className="text-red-500 text-sm mt-1">{errors.mobile.message}</Text>
          )}
        </View>

        {/* Age */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Age *</Text>
          <Controller
            control={control}
            name="age"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter your age"
                value={value?.toString() || ''}
                onChangeText={(text) => onChange(parseInt(text) || 0)}
                keyboardType="numeric"
              />
            )}
          />
          {errors.age && (
            <Text className="text-red-500 text-sm mt-1">{errors.age.message}</Text>
          )}
        </View>

        {/* Gender */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Gender *</Text>
          <View className="flex-row space-x-4">
            {['MALE', 'FEMALE', 'OTHER'].map((gender) => (
              <TouchableOpacity
                key={gender}
                onPress={() => setValue('gender', gender as any)}
                className={`flex-1 py-3 rounded-lg border ${
                  watch('gender') === gender
                    ? 'bg-blue-500 border-blue-500'
                    : 'bg-white border-gray-300'
                }`}
              >
                <Text
                  className={`text-center ${
                    watch('gender') === gender ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  {gender}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* User Type */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">User Type *</Text>
          <View className="flex-row space-x-4">
            {['CUSTOMER', 'CARRIER'].map((type) => (
              <TouchableOpacity
                key={type}
                onPress={() => setValue('userType', type as any)}
                className={`flex-1 py-3 rounded-lg border ${
                  watch('userType') === type
                    ? 'bg-blue-500 border-blue-500'
                    : 'bg-white border-gray-300'
                }`}
              >
                <Text
                  className={`text-center ${
                    watch('userType') === type ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Aadhaar Number */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Aadhaar Number *</Text>
          <Controller
            control={control}
            name="aadharNumber"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter 12-digit Aadhaar number"
                value={value}
                onChangeText={onChange}
                keyboardType="numeric"
                maxLength={12}
              />
            )}
          />
          {errors.aadharNumber && (
            <Text className="text-red-500 text-sm mt-1">{errors.aadharNumber.message}</Text>
          )}
        </View>

        {/* PAN Number */}
        <View className="mb-6">
          <Text className="text-sm font-medium mb-2">PAN Number *</Text>
          <Controller
            control={control}
            name="panNumber"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter PAN number (e.g., ABCDE1234F)"
                value={value}
                onChangeText={(text) => onChange(text.toUpperCase())}
                autoCapitalize="characters"
                maxLength={10}
              />
            )}
          />
          {errors.panNumber && (
            <Text className="text-red-500 text-sm mt-1">{errors.panNumber.message}</Text>
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          disabled={isLoading}
          className="bg-blue-500 py-4 rounded-lg mb-4"
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-center font-semibold text-lg">Register</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-blue-500 text-center">Already have an account? Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
