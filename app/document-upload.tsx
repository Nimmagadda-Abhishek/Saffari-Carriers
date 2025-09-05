import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
  ActivityIndicator,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Upload, FileText, Camera, CheckCircle, X, AlertCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';


interface DocumentUpload {
  id: string;
  name: string;
  type: 'aadhaar_front' | 'aadhaar_back' | 'pan_card' | 'profile_photo';
  uri?: string;
  uploaded: boolean;
  required: boolean;
}

export default function DocumentsUpload() {
  
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState<DocumentUpload[]>([
    { id: '1', name: 'Aadhaar Front', type: 'aadhaar_front', uploaded: false, required: true },
    { id: '2', name: 'Aadhaar Back', type: 'aadhaar_back', uploaded: false, required: true },
    { id: '3', name: 'PAN Card', type: 'pan_card', uploaded: false, required: true },
  ]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const successAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please grant camera roll permissions to upload documents.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const pickImage = async (documentId: string) => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const imageUri = result.assets[0].uri;
      setDocuments(prev => prev.map(doc => 
        doc.id === documentId 
          ? { ...doc, uri: imageUri, uploaded: true }
          : doc
      ));
    }
  };

  const takePhoto = async (documentId: string) => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please grant camera permissions to take photos.',
        [{ text: 'OK' }]
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const imageUri = result.assets[0].uri;
      setDocuments(prev => prev.map(doc => 
        doc.id === documentId 
          ? { ...doc, uri: imageUri, uploaded: true }
          : doc
      ));
    }
  };

  const removeDocument = (documentId: string) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === documentId 
        ? { ...doc, uri: undefined, uploaded: false }
        : doc
    ));
  };

  const showImageOptions = (documentId: string) => {
    Alert.alert(
      'Select Image',
      'Choose how you want to add the document',
      [
        { text: 'Camera', onPress: () => takePhoto(documentId) },
        { text: 'Gallery', onPress: () => pickImage(documentId) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const showSuccessAnimation = () => {
    Animated.sequence([
      Animated.spring(successAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.delay(1500),
    ]).start(() => {
      router.push('/(tabs)');
    });
  };

  const handleSubmit = async () => {
    const requiredDocs = documents.filter(doc => doc.required);
    const uploadedDocs = requiredDocs.filter(doc => doc.uploaded);
    
    if (uploadedDocs.length !== requiredDocs.length) {
      Alert.alert(
        'Missing Documents',
        'Please upload all required documents before continuing.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      setLoading(true);
      
      // Prepare form data for upload
      const formData = new FormData();
      documents.forEach(doc => {
        if (doc.uri) {
          formData.append(doc.type, {
            uri: doc.uri,
            type: 'image/jpeg',
            name: `${doc.type}.jpg`,
          } as any);
        }
      });

      // Simulate API call
      const result = await new Promise(resolve => {
        setTimeout(() => {
          // Simulate success
          resolve(true);
          // Simulate failure (uncomment to test failure scenario)
          // resolve(false);
        }, 1500); // Simulate network delay
      });
      
      if (result) {
        showSuccessAnimation();
      } else {
        Alert.alert(
          'Upload Failed',
          'Simulated upload failed. Please try again.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert(
        'Upload Failed',
        'An unexpected error occurred during simulated upload. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
    }
  };

  const allRequiredUploaded = documents
    .filter(doc => doc.required)
    .every(doc => doc.uploaded);

  return (
    <LinearGradient
      colors={['#0F172A', '#1E293B', '#334155']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View 
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                })}],
              },
            ]}
          >
            <View style={styles.iconContainer}>
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.iconGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Upload size={32} color="#FFFFFF" strokeWidth={2} />
              </LinearGradient>
            </View>

            <Text style={styles.title}>Upload Documents</Text>
            <Text style={styles.subtitle}>
              Please upload clear photos of your documents for verification
            </Text>

            <View style={styles.documentsContainer}>
              {documents.map((document) => (
                <View key={document.id} style={styles.documentCard}>
                  <View style={styles.documentHeader}>
                    <View style={styles.documentInfo}>
                      <FileText size={20} color="#F8FAFC" />
                      <Text style={styles.documentName}>{document.name}</Text>
                      {document.required && (
                        <Text style={styles.requiredText}>*</Text>
                      )}
                    </View>
                    {document.uploaded && (
                      <CheckCircle size={20} color="#10B981" />
                    )}
                  </View>

                  {document.uri ? (
                    <View style={styles.imageContainer}>
                      <Image source={{ uri: document.uri }} style={styles.documentImage} />
                      <TouchableOpacity
                        style={styles.removeButton}
                        onPress={() => removeDocument(document.id)}
                      >
                        <X size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.uploadButton}
                      onPress={() => showImageOptions(document.id)}
                      activeOpacity={0.7}
                    >
                      <Camera size={24} color="#CBD5E1" />
                      <Text style={styles.uploadButtonText}>Tap to upload</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoIcon}>
                <AlertCircle size={20} color="#10B981" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>Document Guidelines</Text>
                <Text style={styles.infoText}>
                  • Ensure documents are clear and readable{'\n'}
                  • All four corners should be visible{'\n'}
                  • Avoid glare and shadows{'\n'}
                  • File size should be less than 5MB
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.submitButton, !allRequiredUploaded && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={!allRequiredUploaded || loading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={!allRequiredUploaded ? ['#64748B', '#475569'] : ['#10B981', '#059669']}
                style={styles.submitButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.submitButtonText}>Complete Verification</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View 
            style={[
              styles.successOverlay,
              {
                opacity: successAnim,
                transform: [{ scale: successAnim }],
                pointerEvents: 'none',
              },
            ]}
          >
            <View style={styles.successCard}>
              <CheckCircle size={64} color="#10B981" strokeWidth={2} />
              <Text style={styles.successText}>Verification Complete!</Text>
              <Text style={styles.successSubtext}>Welcome to the platform</Text>
            </View>
          </Animated.View>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  content: {
    flex: 1,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  documentsContainer: {
    marginBottom: 24,
  },
  documentCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#475569',
  },
  documentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  documentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  documentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginLeft: 8,
  },
  requiredText: {
    fontSize: 16,
    color: '#EF4444',
    marginLeft: 4,
  },
  imageContainer: {
    position: 'relative',
  },
  documentImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.8)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadButton: {
    backgroundColor: '#334155',
    borderRadius: 8,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#475569',
    borderStyle: 'dashed',
  },
  uploadButtonText: {
    fontSize: 14,
    color: '#CBD5E1',
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  infoIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#10B981',
    lineHeight: 18,
  },
  submitButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  successOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  successCard: {
    alignItems: 'center',
  },
  successText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#10B981',
    marginTop: 16,
  },
  successSubtext: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
  },
});
