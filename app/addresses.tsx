import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Trash2, Edit, MapPin, Plus } from 'lucide-react-native';
import { apiService } from '../services/api';
import { AddressResponse } from '../types/api';

export default function AddressesScreen() {
  const router = useRouter();
  const [addresses, setAddresses] = useState<AddressResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // Mock user ID - replace with actual user context
  const userId = 'user123';

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      const userAddresses = await apiService.getUserAddresses(userId);
      setAddresses(userAddresses);
    } catch (error: any) {
      if (error.status === 403) {
        Alert.alert(
          'Verification Required',
          'Please complete document verification to manage addresses.',
          [{ text: 'Verify Now', onPress: () => router.push('/document-verification') }]
        );
      } else {
        Alert.alert('Error', error.message || 'Failed to load addresses');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAddresses();
    setRefreshing(false);
  };

  const deleteAddress = async (addressId: number) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await apiService.deleteAddress(userId, addressId);
              await loadAddresses();
              Alert.alert('Success', 'Address deleted successfully');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to delete address');
            }
          },
        },
      ]
    );
  };

  const setDefaultAddress = async (addressId: number) => {
    try {
      await apiService.setDefaultAddress(userId, addressId);
      await loadAddresses();
      Alert.alert('Success', 'Default address updated');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to set default address');
    }
  };

  const renderAddressCard = (address: AddressResponse) => (
    <View key={address.addressId} className="bg-white rounded-lg p-4 mb-4 shadow-sm border border-gray-200">
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <View className="flex-row items-center mb-1">
            <Text className="text-lg font-semibold">{address.fullName}</Text>
            {address.isDefault && (
              <View className="bg-blue-100 px-2 py-1 rounded ml-2">
                <Text className="text-blue-600 text-xs font-medium">Default</Text>
              </View>
            )}
          </View>
          <Text className="text-sm text-gray-600 mb-1">{address.addressType}</Text>
        </View>
        
        <View className="flex-row space-x-2">
          <TouchableOpacity
            onPress={() => router.push(`/add-address?edit=true&addressId=${address.addressId}`)}
            className="p-2"
          >
            <Edit size={16} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => deleteAddress(address.addressId)}
            className="p-2"
          >
            <Trash2 size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="flex-row items-start mb-2">
        <MapPin size={16} color="#6B7280" className="mt-1 mr-2" />
        <Text className="text-gray-700 flex-1">
          {address.address}, {address.city}, {address.state} - {address.pincode}
        </Text>
      </View>

      {address.mobile && (
        <Text className="text-gray-600 text-sm mb-3">Mobile: {address.mobile}</Text>
      )}

      <View className="flex-row space-x-3">
        {!address.isDefault && (
          <TouchableOpacity
            onPress={() => setDefaultAddress(address.addressId)}
            className="bg-blue-50 px-3 py-2 rounded"
          >
            <Text className="text-blue-600 text-sm font-medium">Set as Default</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          onPress={() => router.push(`/add-address?edit=true&addressId=${address.addressId}`)}
          className="bg-gray-50 px-3 py-2 rounded"
        >
          <Text className="text-gray-600 text-sm font-medium">Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <View className="flex-1 bg-gray-50 justify-center items-center">
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text className="text-gray-600 mt-2">Loading addresses...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView
        className="flex-1"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View className="p-4">
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-2xl font-bold">My Addresses</Text>
            <TouchableOpacity
              onPress={() => router.push('/add-address')}
              className="bg-blue-500 px-4 py-2 rounded-lg flex-row items-center"
            >
              <Plus size={16} color="white" />
              <Text className="text-white font-medium ml-1">Add</Text>
            </TouchableOpacity>
          </View>

          {addresses.length === 0 ? (
            <View className="bg-white rounded-lg p-8 items-center">
              <MapPin size={48} color="#9CA3AF" />
              <Text className="text-gray-500 text-lg font-medium mt-4 mb-2">No addresses found</Text>
              <Text className="text-gray-400 text-center mb-6">
                Add your first address to start using delivery services
              </Text>
              <TouchableOpacity
                onPress={() => router.push('/add-address')}
                className="bg-blue-500 px-6 py-3 rounded-lg"
              >
                <Text className="text-white font-medium">Add Address</Text>
              </TouchableOpacity>
            </View>
          ) : (
            addresses.map(renderAddressCard)
          )}
        </View>
      </ScrollView>
    </View>
  );
}
