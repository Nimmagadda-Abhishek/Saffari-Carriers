import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api';

export const useUserProfile = (userId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => apiService.getUserProfile(userId),
    enabled: enabled && !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useProfileCompletion = (userId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['profile-completion', userId],
    queryFn: () => apiService.getProfileCompletionStatus(userId),
    enabled: enabled && !!userId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useUserAddresses = (userId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['addresses', userId],
    queryFn: () => apiService.getUserAddresses(userId),
    enabled: enabled && !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useDefaultAddress = (userId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['default-address', userId],
    queryFn: () => apiService.getDefaultAddress(userId),
    enabled: enabled && !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useVerificationStatus = (userId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['verification', userId],
    queryFn: () => apiService.getVerificationStatus(userId),
    enabled: enabled && !!userId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useFeatureAccess = (userId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['feature-access', userId],
    queryFn: () => apiService.canAccessFeatures(userId),
    enabled: enabled && !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
