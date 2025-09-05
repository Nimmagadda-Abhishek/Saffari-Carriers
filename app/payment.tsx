import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { CreditCard, Check, ArrowLeft, Building2 } from 'lucide-react-native';
import { Colors } from '@/constants/colors';

export default function PaymentScreen() {
  const [formData, setFormData] = useState({
    accountHolderName: '',
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: '',
    bankName: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (field: string, value: string) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'accountHolderName':
        if (!value.trim()) {
          newErrors.accountHolderName = 'Account holder name is required';
        } else if (value.trim().length < 2) {
          newErrors.accountHolderName = 'Name must be at least 2 characters';
        } else {
          delete newErrors.accountHolderName;
        }
        break;

      case 'accountNumber':
        if (!value.trim()) {
          newErrors.accountNumber = 'Account number is required';
        } else if (!/^\d{9,18}$/.test(value.trim())) {
          newErrors.accountNumber = 'Account number must be 9-18 digits';
        } else {
          delete newErrors.accountNumber;
        }
        break;

      case 'confirmAccountNumber':
        if (!value.trim()) {
          newErrors.confirmAccountNumber = 'Please confirm account number';
        } else if (value.trim() !== formData.accountNumber) {
          newErrors.confirmAccountNumber = 'Account numbers do not match';
        } else {
          delete newErrors.confirmAccountNumber;
        }
        break;

      case 'ifscCode':
        if (!value.trim()) {
          newErrors.ifscCode = 'IFSC code is required';
        } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(value.toUpperCase())) {
          newErrors.ifscCode = 'Invalid IFSC format (e.g., SBIN0001234)';
        } else {
          delete newErrors.ifscCode;
        }
        break;

      case 'bankName':
        if (!value.trim()) {
          newErrors.bankName = 'Bank name is required';
        } else {
          delete newErrors.bankName;
        }
        break;
    }

    setErrors(newErrors);
  };

  const handleFieldChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (touched[field]) {
      validateField(field, value);
    }

    // Re-validate confirm account number when account number changes
    if (field === 'accountNumber' && touched.confirmAccountNumber) {
      validateField('confirmAccountNumber', formData.confirmAccountNumber);
    }
  };

  const handleFieldBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field as keyof typeof formData]);
  };

  const isFormValid = () => {
    return Object.keys(errors).length === 0 &&
           formData.accountHolderName.trim() &&
           formData.accountNumber.trim() &&
           formData.confirmAccountNumber.trim() &&
           formData.ifscCode.trim() &&
           formData.bankName.trim();
  };

  const handleSubmit = () => {
    // Validate all fields
    Object.keys(formData).forEach(field => {
      handleFieldBlur(field);
    });

    if (isFormValid()) {
      // Here you would typically save to backend
      Alert.alert(
        'Success',
        'Payment method added successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.back()
          }
        ]
      );
    } else {
      Alert.alert('Error', 'Please correct the errors in the form');
    }
  };

  const renderInput = (
    field: keyof typeof formData,
    label: string,
    placeholder: string,
    keyboardType: 'default' | 'numeric' = 'default',
    autoCapitalize: 'none' | 'words' | 'sentences' | 'characters' = 'none',
    maxLength?: number
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={[
        styles.inputContainer,
        touched[field] && errors[field] && styles.inputError,
        touched[field] && !errors[field] && formData[field] && styles.inputSuccess
      ]}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={Colors.textLight}
          value={formData[field]}
          onChangeText={(value) => handleFieldChange(field, value)}
          onBlur={() => handleFieldBlur(field)}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          maxLength={maxLength}
          secureTextEntry={field.includes('account') && field !== 'accountHolderName'}
        />
        {touched[field] && !errors[field] && formData[field] && (
          <Check size={20} color={Colors.success} />
        )}
      </View>
      {touched[field] && errors[field] && (
        <Text style={styles.errorText}>{errors[field]}</Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Payment Method</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.iconBackground}>
              <CreditCard color={Colors.primary} size={32} />
            </View>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {renderInput(
              'accountHolderName',
              'Account Holder Name *',
              'Enter account holder name',
              'default',
              'words'
            )}

            {renderInput(
              'accountNumber',
              'Account Number *',
              'Enter 9-18 digit account number',
              'numeric',
              'none',
              18
            )}

            {renderInput(
              'confirmAccountNumber',
              'Re-enter Account Number *',
              'Confirm account number',
              'numeric',
              'none',
              18
            )}

            {renderInput(
              'ifscCode',
              'IFSC Code *',
              'Enter IFSC code (e.g., SBIN0001234)',
              'default',
              'characters',
              11
            )}

            {renderInput(
              'bankName',
              'Bank Name *',
              'Enter bank name',
              'default',
              'words'
            )}
          </View>

          {/* Info Section */}
          <View style={styles.infoSection}>
            <Building2 color={Colors.textSecondary} size={20} />
            <Text style={styles.infoText}>
              Your bank details are encrypted and securely stored.
              We use this information only for commission payments.
            </Text>
          </View>
        </ScrollView>

        {/* Submit Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.submitButton,
              !isFormValid() && styles.submitButtonDisabled
            ]}
            onPress={handleSubmit}
            disabled={!isFormValid()}
          >
            <Text style={[
              styles.submitButtonText,
              !isFormValid() && styles.submitButtonTextDisabled
            ]}>
              Add Payment Method
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  iconContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  iconBackground: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.gray[50],
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
  },
  inputError: {
    borderColor: Colors.error,
    backgroundColor: '#FEF2F2',
  },
  inputSuccess: {
    borderColor: Colors.success,
    backgroundColor: '#F0FDF4',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  errorText: {
    fontSize: 12,
    color: Colors.error,
    marginTop: 4,
    marginLeft: 4,
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.gray[50],
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  footer: {
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonDisabled: {
    backgroundColor: Colors.gray[300],
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  submitButtonTextDisabled: {
    color: Colors.gray[500],
  },
});
