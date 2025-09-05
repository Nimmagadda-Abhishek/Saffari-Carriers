import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../services/api';
import { 
  UserRegistrationRequest, 
  AddressRequest, 
  DocumentVerificationRequest 
} from '../types/api';
import { handleApiError, showSuccessMessage } from '../utils/errorHandler';

export const useRegisterUser = () => {
  return useMutation({
    mutationFn: ({ userData, profileImage }: { 
      userData: UserRegistrationRequest; 
      profileImage?: File 
    }) => apiService.registerUser(userData, profileImage),
    onSuccess: () => {
      showSuccessMessage('Registration successful! Please complete document verification.');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useUploadDocuments = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, documents }: {
      userId: string;
      documents: {
        aadharFrontImage?: File;
        aadharBackImage?: File;
        panCardImage?: File;
      };
    }) => apiService.uploadDocuments(userId, documents),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['user', variables.userId] });
      showSuccessMessage('Documents uploaded successfully!');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, userData }: {
      userId: string;
      userData: Partial<UserRegistrationRequest>;
    }) => apiService.updateUserProfile(userId, userData),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['user', variables.userId] });
      showSuccessMessage('Profile updated successfully!');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useCreateAddress = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, addressData }: {
      userId: string;
      addressData: AddressRequest;
    }) => apiService.createAddress(userId, addressData),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['addresses', variables.userId] });
      showSuccessMessage('Address added successfully!');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useUpdateAddress = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, addressId, addressData }: {
      userId: string;
      addressId: number;
      addressData: AddressRequest;
    }) => apiService.updateAddress(userId, addressId, addressData),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['addresses', variables.userId] });
      showSuccessMessage('Address updated successfully!');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useDeleteAddress = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, addressId }: {
      userId: string;
      addressId: number;
    }) => apiService.deleteAddress(userId, addressId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['addresses', variables.userId] });
      showSuccessMessage('Address deleted successfully!');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useSetDefaultAddress = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, addressId }: {
      userId: string;
      addressId: number;
    }) => apiService.setDefaultAddress(userId, addressId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['addresses', variables.userId] });
      showSuccessMessage('Default address updated!');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useSendAadhaarOtp = () => {
  return useMutation({
    mutationFn: ({ userId, aadhaarNumber }: {
      userId: string;
      aadhaarNumber: string;
    }) => apiService.sendAadhaarOtp(userId, aadhaarNumber),
    onSuccess: (data) => {
      showSuccessMessage(`OTP sent to ${data.maskedMobileNumber}`);
    },
    onError: (error) => handleApiError(error),
  });
};

export const useVerifyAadhaarOtp = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, referenceId, otp }: {
      userId: string;
      referenceId: string;
      otp: string;
    }) => apiService.verifyAadhaarOtp(userId, referenceId, otp),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['verification', variables.userId] });
      showSuccessMessage('Aadhaar verified successfully!');
    },
    onError: (error) => handleApiError(error),
  });
};

export const useVerifyPan = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, panNumber }: {
      userId: string;
      panNumber: string;
    }) => apiService.verifyPan(userId, panNumber),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['verification', variables.userId] });
      showSuccessMessage('PAN verified successfully!');
    },
    onError: (error) => handleApiError(error),
  });
};
