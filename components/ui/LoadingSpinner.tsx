import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  message?: string;
  fullScreen?: boolean;
}

export default function LoadingSpinner({ 
  size = 'large', 
  color = '#3B82F6', 
  message,
  fullScreen = false 
}: LoadingSpinnerProps) {
  const containerClass = fullScreen 
    ? 'flex-1 justify-center items-center bg-white' 
    : 'justify-center items-center py-8';

  return (
    <View className={containerClass}>
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text className="text-gray-600 mt-3 text-center">{message}</Text>
      )}
    </View>
  );
}
