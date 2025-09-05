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
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiService } from '../services/api';
import { AddressRequest, AddressResponse } from '../types/api';

const addressSchema = z.object({
  addressType: z.enum(['HOME', 'OFFICE', 'SHOP']),
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  address: z.string().min(10, 'Address must be at least 10 characters').max(500, 'Address too long'),
  city: z.string().min(2, 'City must be at least 2 characters').max(100, 'City name too long'),
  state: z.string().min(2, 'State must be at least 2 characters').max(100, 'State name too long'),
  country: z.string().min(2, 'Country must be at least 2 characters').max(100, 'Country name too long'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Pincode must be 6 digits and cannot start with 0'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number').optional().or(z.literal('')),
  isDefault: z.boolean().optional(),
});

type AddressFormData = z.infer<typeof addressSchema>;

export default function AddAddressScreen() {
  const router = useRouter();
  const { edit, addressId } = useLocalSearchParams<{ edit?: string; addressId?: string }>();
  
  const [isLoading, setIsLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(edit === 'true');
  
  // Mock user ID - replace with actual user context
  const userId = 'user123';

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      addressType: 'HOME',
      country: 'India',
      isDefault: false,
    },
  });

  useEffect(() => {
    if (isEdit && addressId) {
      loadAddress();
    }
  }, [isEdit, addressId]);

  const loadAddress = async () => {
    try {
      const addresses = await apiService.getUserAddresses(userId);
      const address = addresses.find(addr => addr.addressId === parseInt(addressId!));
      
      if (address) {
        reset({
          addressType: address.addressType as 'HOME' | 'OFFICE' | 'SHOP',
          fullName: address.fullName,
          address: address.address,
          city: address.city,
          state: address.state,
          country: address.country,
          pincode: address.pincode,
          mobile: address.mobile || '',
          isDefault: address.isDefault,
        });
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to load address');
      router.back();
    }
  };

  const onSubmit = async (data: AddressFormData) => {
    setIsLoading(true);
    try {
      const addressData: AddressRequest = {
        ...data,
        mobile: data.mobile || undefined,
      };

      if (isEdit && addressId) {
        await apiService.updateAddress(userId, parseInt(addressId), addressData);
        Alert.alert('Success', 'Address updated successfully');
      } else {
        await apiService.createAddress(userId, addressData);
        Alert.alert('Success', 'Address added successfully');
      }
      
      router.back();
    } catch (error: any) {
      if (error.status === 403) {
        Alert.alert(
          'Verification Required',
          'Please complete document verification to manage addresses.',
          [{ text: 'Verify Now', onPress: () => router.push('/document-verification') }]
        );
      } else {
        Alert.alert('Error', error.message || 'Failed to save address');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">
        <Text className="text-2xl font-bold mb-6">
          {isEdit ? 'Edit Address' : 'Add New Address'}
        </Text>

        {/* Address Type */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Address Type *</Text>
          <View className="flex-row space-x-4">
            {['HOME', 'OFFICE', 'SHOP'].map((type) => (
              <TouchableOpacity
                key={type}
                onPress={() => setValue('addressType', type as any)}
                className={`flex-1 py-3 rounded-lg border ${
                  watch('addressType') === type
                    ? 'bg-blue-500 border-blue-500'
                    : 'bg-white border-gray-300'
                }`}
              >
                <Text
                  className={`text-center ${
                    watch('addressType') === type ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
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
                placeholder="Enter full name"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.fullName && (
            <Text className="text-red-500 text-sm mt-1">{errors.fullName.message}</Text>
          )}
        </View>

        {/* Address */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Address *</Text>
          <Controller
            control={control}
            name="address"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter complete address"
                value={value}
                onChangeText={onChange}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            )}
          />
          {errors.address && (
            <Text className="text-red-500 text-sm mt-1">{errors.address.message}</Text>
          )}
        </View>

        {/* City */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">City *</Text>
          <Controller
            control={control}
            name="city"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter city"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.city && (
            <Text className="text-red-500 text-sm mt-1">{errors.city.message}</Text>
          )}
        </View>

        {/* State */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">State *</Text>
          <Controller
            control={control}
            name="state"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter state"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.state && (
            <Text className="text-red-500 text-sm mt-1">{errors.state.message}</Text>
          )}
        </View>

        {/* Country */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Country *</Text>
          <Controller
            control={control}
            name="country"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter country"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.country && (
            <Text className="text-red-500 text-sm mt-1">{errors.country.message}</Text>
          )}
        </View>

        {/* Pincode */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Pincode *</Text>
          <Controller
            control={control}
            name="pincode"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="Enter 6-digit pincode"
                value={value}
                onChangeText={onChange}
                keyboardType="numeric"
                maxLength={6}
              />
            )}
          />
          {errors.pincode && (
            <Text className="text-red-500 text-sm mt-1">{errors.pincode.message}</Text>
          )}
        </View>

        {/* Mobile */}
        <View className="mb-4">
          <Text className="text-sm font-medium mb-2">Mobile Number (Optional)</Text>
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

        {/* Set as Default */}
        <View className="mb-6">
          <TouchableOpacity
            onPress={() => setValue('isDefault', !watch('isDefault'))}
            className="flex-row items-center"
          >
            <View
              className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center ${
                watch('isDefault') ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
              }`}
            >
              {watch('isDefault') && <Text className="text-white text-xs">✓</Text>}
            </View>
            <Text className="text-gray-700">Set as default address</Text>
          </TouchableOpacity>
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
            <Text className="text-white text-center font-semibold text-lg">
              {isEdit ? 'Update Address' : 'Add Address'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-gray-500 text-center">Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
