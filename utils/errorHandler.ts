import { Alert } from 'react-native';
import { ApiError } from '../services/api';

export const handleApiError = (error: unknown, customMessage?: string) => {
  let title = 'Error';
  let message = customMessage || 'An unexpected error occurred';

  if (error instanceof ApiError) {
    switch (error.status) {
      case 400:
        title = 'Invalid Request';
        message = error.message || 'Please check your input and try again';
        break;
      case 401:
        title = 'Authentication Required';
        message = 'Please log in to continue';
        break;
      case 403:
        title = 'Access Denied';
        message = error.message || 'You do not have permission to perform this action';
        break;
      case 404:
        title = 'Not Found';
        message = error.message || 'The requested resource was not found';
        break;
      case 500:
        title = 'Server Error';
        message = 'Something went wrong on our end. Please try again later';
        break;
      default:
        message = error.message || message;
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  Alert.alert(title, message);
};

export const handleValidationErrors = (errors: Record<string, string>) => {
  const errorMessages = Object.entries(errors)
    .map(([field, message]) => `${field}: ${message}`)
    .join('\n');
  
  Alert.alert('Validation Error', errorMessages);
};

export const showSuccessMessage = (message: string, title: string = 'Success') => {
  Alert.alert(title, message);
};

export const showConfirmDialog = (
  title: string,
  message: string,
  onConfirm: () => void,
  onCancel?: () => void
) => {
  Alert.alert(
    title,
    message,
    [
      {
        text: 'Cancel',
        style: 'cancel',
        onPress: onCancel,
      },
      {
        text: 'Confirm',
        onPress: onConfirm,
      },
    ]
  );
};
