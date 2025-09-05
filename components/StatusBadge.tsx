import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, StatusColors } from '@/constants/colors';

interface StatusBadgeProps {
  status: string;
  size?: 'small' | 'medium';
}

export function StatusBadge({ status, size = 'medium' }: StatusBadgeProps) {
  const getStatusText = (status: string) => {
    if (!status) return null;
    const statusString = String(status);
    switch (statusString) {
      case 'in-transit': return 'In Transit';
      case 'picked-up': return 'Picked Up';
      default: return statusString.charAt(0).toUpperCase() + statusString.slice(1);
    }
  };

  return (
    <View style={[
      styles.badge,
      { backgroundColor: StatusColors[status as keyof typeof StatusColors] || Colors.gray[500] },
      size === 'small' && styles.smallBadge
    ]}>
      <Text style={[
        styles.badgeText,
        size === 'small' && styles.smallBadgeText
      ]}>
        {getStatusText(status)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  smallBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  smallBadgeText: {
    fontSize: 10,
  },
});