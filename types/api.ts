// API Types based on backend documentation
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface UserRegistrationRequest {
  firebaseUid: string;
  fullName: string;
  email: string;
  mobile: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  userType: 'CUSTOMER' | 'CARRIER';
  aadharNumber: string;
  panNumber: string;
  imageUrl?: string;
}

export interface UserProfileResponse {
  userId: string;
  fullName: string;
  email: string;
  mobile: string;
  age: number;
  gender: string;
  userType: 'CUSTOMER' | 'CARRIER';
  isVerified: boolean;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  userStatus: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  canAccessFeatures: boolean;
  addresses: AddressResponse[];
  carrierProfile?: CarrierProfileResponse;
  createdAt: string;
  updatedAt: string;
  maskedAadharNumber: string;
  maskedPanNumber: string;
  profileUrl?: string;
  aadharFrontUrl?: string;
  aadharBackUrl?: string;
  panCardUrl?: string;
}

export interface CarrierProfileResponse {
  carrierId: string;
  vehicleType: string;
  vehicleNumber: string;
  licenseNumber: string;
  isActive: boolean;
}

export interface AddressRequest {
  addressType: 'HOME' | 'OFFICE' | 'SHOP';
  fullName: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  mobile?: string;
  isDefault?: boolean;
}

export interface AddressResponse {
  addressId: number;
  addressType: string;
  fullName: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  mobile?: string;
  isDefault: boolean;
  createdAt: string;
  latitude?: number;
  longitude?: number;
}

export interface DocumentVerificationRequest {
  aadhaarNumber?: string;
  panNumber?: string;
  referenceId?: string;
  otp?: string;
}

export interface DocumentVerificationResponse {
  documentType: 'AADHAAR' | 'PAN';
  status: 'OTP_SENT' | 'VERIFIED' | 'FAILED';
  message: string;
  referenceId?: string;
  maskedMobileNumber?: string;
  otpExpiryMinutes?: number;
  attemptsRemaining?: number;
  expiryTime?: string;
  verifiedName?: string;
  canRetry?: boolean;
}

export interface ProfileCompletionResponse {
  completionPercentage: number;
  missingFields: string[];
  isProfileComplete: boolean;
  nextSteps: string[];
}

export interface ValidationError {
  [field: string]: string;
}

export interface ErrorResponse {
  success: false;
  message: string;
  errors?: ValidationError;
  timestamp: string;
}
