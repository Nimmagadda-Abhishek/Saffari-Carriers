import { 
  ApiResponse, 
  UserRegistrationRequest, 
  UserProfileResponse, 
  AddressRequest, 
  AddressResponse, 
  DocumentVerificationRequest, 
  DocumentVerificationResponse,
  ProfileCompletionResponse 
} from '../types/api';

const BASE_URL = 'https://abad6447dff6.ngrok-free.app';

class ApiError extends Error {
  constructor(public status: number, message: string, public data?: any) {
    super(message);
    this.name = 'ApiError';
  }
}

class ApiService {
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(response.status, data.message || 'Request failed', data);
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(0, 'Network error occurred');
    }
  }

  private async uploadRequest<T>(
    endpoint: string,
    formData: FormData
  ): Promise<ApiResponse<T>> {
    const url = `${BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
        headers: {
          // Don't set Content-Type for FormData, let browser set it with boundary
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(response.status, data.message || 'Upload failed', data);
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(0, 'Network error occurred');
    }
  }

  // User Management APIs
  async registerUser(userData: UserRegistrationRequest, profileImage?: File): Promise<UserProfileResponse> {
    const formData = new FormData();
    
    // Add JSON data as form field
    formData.append('userData', JSON.stringify(userData));
    
    // Add profile image if provided
    if (profileImage) {
      formData.append('profileImage', profileImage);
    }

    const response = await this.uploadRequest<UserProfileResponse>('/api/users/register', formData);
    return response.data;
  }

  async uploadDocuments(
    userId: string, 
    documents: {
      aadharFrontImage?: File;
      aadharBackImage?: File;
      panCardImage?: File;
    }
  ): Promise<UserProfileResponse> {
    const formData = new FormData();
    
    if (documents.aadharFrontImage) {
      formData.append('aadharFrontImage', documents.aadharFrontImage);
    }
    if (documents.aadharBackImage) {
      formData.append('aadharBackImage', documents.aadharBackImage);
    }
    if (documents.panCardImage) {
      formData.append('panCardImage', documents.panCardImage);
    }

    const response = await this.uploadRequest<UserProfileResponse>(
      `/api/users/${userId}/upload-documents`, 
      formData
    );
    return response.data;
  }

  async getUserProfile(userId: string): Promise<UserProfileResponse> {
    const response = await this.request<UserProfileResponse>(`/api/users/${userId}/profile`);
    return response.data;
  }

  async updateUserProfile(userId: string, userData: Partial<UserRegistrationRequest>): Promise<UserProfileResponse> {
    const response = await this.request<UserProfileResponse>(`/api/users/${userId}/profile`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
    return response.data;
  }

  async getProfileCompletionStatus(userId: string): Promise<ProfileCompletionResponse> {
    const response = await this.request<ProfileCompletionResponse>(`/api/users/${userId}/completion-status`);
    return response.data;
  }

  async canAccessFeatures(userId: string): Promise<boolean> {
    const response = await this.request<boolean>(`/api/users/${userId}/can-access-features`);
    return response.data;
  }

  // Address Management APIs
  async createAddress(userId: string, addressData: AddressRequest): Promise<AddressResponse> {
    const response = await this.request<AddressResponse>(`/user/${userId}/address`, {
      method: 'POST',
      body: JSON.stringify(addressData),
    });
    return response.data;
  }

  async getUserAddresses(userId: string): Promise<AddressResponse[]> {
    const response = await this.request<AddressResponse[]>(`/user/${userId}/address`);
    return response.data;
  }

  async updateAddress(userId: string, addressId: number, addressData: AddressRequest): Promise<AddressResponse> {
    const response = await this.request<AddressResponse>(`/user/${userId}/address/${addressId}`, {
      method: 'PUT',
      body: JSON.stringify(addressData),
    });
    return response.data;
  }

  async deleteAddress(userId: string, addressId: number): Promise<void> {
    await this.request(`/user/${userId}/address/${addressId}`, {
      method: 'DELETE',
    });
  }

  async getDefaultAddress(userId: string): Promise<AddressResponse> {
    const response = await this.request<AddressResponse>(`/user/${userId}/address/default`);
    return response.data;
  }

  async setDefaultAddress(userId: string, addressId: number): Promise<AddressResponse> {
    const response = await this.request<AddressResponse>(`/user/${userId}/address/${addressId}/set-default`, {
      method: 'PUT',
    });
    return response.data;
  }

  // Document Verification APIs
  async sendAadhaarOtp(userId: string, aadhaarNumber: string): Promise<DocumentVerificationResponse> {
    const response = await this.request<DocumentVerificationResponse>(`/document-verification/${userId}/aadhaar/send-otp`, {
      method: 'POST',
      body: JSON.stringify({ aadhaarNumber }),
    });
    return response.data;
  }

  async verifyAadhaarOtp(userId: string, referenceId: string, otp: string): Promise<DocumentVerificationResponse> {
    const response = await this.request<DocumentVerificationResponse>(`/document-verification/${userId}/aadhaar/verify-otp`, {
      method: 'POST',
      body: JSON.stringify({ referenceId, otp }),
    });
    return response.data;
  }

  async verifyPan(userId: string, panNumber: string): Promise<DocumentVerificationResponse> {
    const response = await this.request<DocumentVerificationResponse>(`/document-verification/${userId}/pan/verify`, {
      method: 'POST',
      body: JSON.stringify({ panNumber }),
    });
    return response.data;
  }

  async getVerificationStatus(userId: string): Promise<DocumentVerificationResponse[]> {
    const response = await this.request<DocumentVerificationResponse[]>(`/document-verification/${userId}/status`);
    return response.data;
  }
}

export const apiService = new ApiService();
export { ApiError };
