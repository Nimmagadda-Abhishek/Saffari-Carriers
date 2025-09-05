import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  UserPlus, 
  FileCheck, 
  MapPin, 
  User, 
  Shield,
  Settings
} from 'lucide-react-native';

export default function DemoScreen() {
  const router = useRouter();

  const demoFeatures = [
    {
      title: 'User Registration',
      description: 'Complete user registration with profile image upload',
      icon: UserPlus,
      route: '/register',
      color: '#3B82F6',
    },
    {
      title: 'Document Verification',
      description: 'Aadhaar and PAN verification with OTP',
      icon: FileCheck,
      route: '/document-verification?userId=demo123',
      color: '#10B981',
    },
    {
      title: 'Address Management',
      description: 'Add, edit, and manage delivery addresses',
      icon: MapPin,
      route: '/addresses',
      color: '#F59E0B',
    },
    {
      title: 'User Profile',
      description: 'View and manage user profile information',
      icon: User,
      route: '/profile',
      color: '#8B5CF6',
    },
    {
      title: 'Profile Completion',
      description: 'Track profile completion status',
      icon: Shield,
      route: '/profile',
      color: '#EF4444',
    },
  ];

  const testApiConnection = async () => {
    try {
      // Test API connectivity
      const response = await fetch('https://abad6447dff6.ngrok-free.app/api/users/test123/profile');
      if (response.ok) {
        Alert.alert('Success', 'API connection successful!');
      } else {
        Alert.alert('API Test', `Response status: ${response.status}`);
      }
    } catch (error) {
      Alert.alert('API Test', 'Connection failed - this is expected in demo mode');
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-3xl font-bold text-center mb-2">Courier App Demo</Text>
        <Text className="text-gray-600 text-center mb-8">
          Test all implemented features of the courier service API integration
        </Text>

        {/* API Connection Test */}
        <View className="bg-white rounded-lg p-4 mb-6">
          <Text className="text-lg font-semibold mb-3">API Connection</Text>
          <Text className="text-gray-600 mb-4">
            Backend URL: https://abad6447dff6.ngrok-free.app
          </Text>
          <TouchableOpacity
            onPress={testApiConnection}
            className="bg-blue-500 py-3 rounded-lg"
          >
            <Text className="text-white text-center font-medium">Test API Connection</Text>
          </TouchableOpacity>
        </View>

        {/* Feature List */}
        <Text className="text-xl font-bold mb-4">Available Features</Text>
        
        {demoFeatures.map((feature, index) => {
          const IconComponent = feature.icon;
          return (
            <TouchableOpacity
              key={index}
              onPress={() => router.push(feature.route as any)}
              className="bg-white rounded-lg p-4 mb-4 shadow-sm"
            >
              <View className="flex-row items-center">
                <View 
                  className="w-12 h-12 rounded-lg items-center justify-center mr-4"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <IconComponent size={24} color={feature.color} />
                </View>
                
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-gray-900 mb-1">
                    {feature.title}
                  </Text>
                  <Text className="text-gray-600 text-sm">
                    {feature.description}
                  </Text>
                </View>
                
                <Text className="text-gray-400 text-xl">›</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Implementation Notes */}
        <View className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <Text className="text-blue-800 font-semibold mb-2">Implementation Notes</Text>
          <Text className="text-blue-700 text-sm leading-5">
            • All API endpoints are implemented according to the backend documentation{'\n'}
            • Form validation using Zod schemas{'\n'}
            • File upload support for documents and profile images{'\n'}
            • Error handling with user-friendly messages{'\n'}
            • React Query for efficient data fetching and caching{'\n'}
            • Authentication context for user management{'\n'}
            • Address management with CRUD operations{'\n'}
            • Document verification flow with OTP support
          </Text>
        </View>

        {/* Technical Stack */}
        <View className="bg-gray-100 rounded-lg p-4 mt-4">
          <Text className="text-gray-800 font-semibold mb-2">Technical Stack</Text>
          <Text className="text-gray-700 text-sm leading-5">
            • React Native with Expo{'\n'}
            • TypeScript for type safety{'\n'}
            • React Hook Form with Zod validation{'\n'}
            • TanStack Query for API state management{'\n'}
            • Expo Router for navigation{'\n'}
            • NativeWind for styling{'\n'}
            • Lucide React Native for icons
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
