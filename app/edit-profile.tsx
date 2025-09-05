import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiService } from '../services/api';
import { UserRegistrationRequest, UserProfileResponse } from '../types/api';

const editProfileSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  email: z.string().email('Please enter a valid email'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number'),
  age: z.number().min(18, 'Must be at least 18 years old').max(100, 'Invalid age'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
});

type EditProfileFormData = z.infer<typeof editProfileSchema>;

export default function EditProfileScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<UserProfileResponse | null>(null);
  
  // Mock user ID - replace with actual user context
  const userId = 'user123';

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileSchema),
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const userProfile = await apiService.getUserProfile(userId);
      setProfile(userProfile);
      
      // Populate form with current profile data
      reset({
        fullName: userProfile.fullName,
        email: userProfile.email,
        mobile: userProfile.mobile,
        age: userProfile.age,
        gender: userProfile.gender as 'MALE' | 'FEMALE' | 'OTHER',
      });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to load profile');
      router.back();
    }
  };

  const onSubmit = async (data: EditProfileFormData) => {
    setIsLoading(true);
    try {
      const updateData: Partial<UserRegistrationRequest> = {
        fullName: data.fullName,
        email: data.email,
        mobile: data.mobile,
        age: data.age,
        gender: data.gender,
      };

      await apiService.updateUserProfile(userId, updateData);
      Alert.alert('Success', 'Profile updated successfully');
      router.back();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">
        <Text className="text-2xl font-bold mb-6">Edit Profile</Text>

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
        <View className="mb-6">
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

        {/* Note about restricted fields */}
        <View className="bg-gray-50 p-4 rounded-lg mb-6">
          <Text className="text-gray-600 text-sm">
            <Text className="font-medium">Note:</Text> Aadhaar and PAN numbers cannot be changed. 
            Contact support if you need to update these details.
          </Text>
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
            <Text className="text-white text-center font-semibold text-lg">Update Profile</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-gray-500 text-center">Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
