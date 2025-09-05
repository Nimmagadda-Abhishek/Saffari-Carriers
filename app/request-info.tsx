import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import {
  X,
  ChevronDown,
  Plus,
  Upload,
  Edit2,
  Globe,
  MoreVertical,
  FileText,
} from 'lucide-react-native';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';

interface FormData {
  productName: string;
  productType: string;
  weight: string;
  width: string;
  length: string;
  height: string;
}

const COLORS = {
  text: '#111827',
  subText: '#6B7280',
  border: '#E5E7EB',
  red: '#EF4444',
  redDark: '#DC2626',
  redSoft: '#FEE2E2',
  redSofter: '#FFF1F2',
  bg: '#FFFFFF',
  blue: '#2563EB',
  blueBorder: '#BFDBFE',
  grayBtn: '#F3F4F6',
};

const RequestCourierModal: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    productName: '',
    productType: '',
    weight: '',
    width: '',
    length: '',
    height: '',
  });

  const fileInputRef = useRef(null);
  const [imageUri, setImageUri] = useState<string | null>(null);

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        {/* Close */}
        <TouchableOpacity
          accessibilityLabel="Close"
          style={styles.closeBtn}
          onPress={() => router.push('/result-details')}
        >
          <X color="#6B7280" size={22} />
        </TouchableOpacity>

        {/* Top handle */}
        <View style={styles.handleContainer}>
          <View style={styles.handle} />
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Request Info</Text>
          <Text style={styles.subtitle}>"Delivering More Than Just Packages"</Text>
        </View>

        <ScrollView style={{ maxHeight: 680 }} contentContainerStyle={styles.scrollPad}>
          {/* Create New Request label */}
          <Text style={styles.sectionLabel}>Create new request</Text>

          {/* Selected request summary card */}
          <View style={styles.summaryCard}>
            <View style={{ flex: 1 }}>
              
              <View style={styles.publicRow}>
                <Globe size={14} color="#9CA3AF" />
                <Text style={styles.publicText}>Public</Text>
              </View>
            </View>

            <View style={styles.summaryRight}>
              <Text style={styles.summaryMeta}>0.32kg · 14cm × 1.5cm × 3cm</Text>
              <TouchableOpacity style={styles.iconBtn}>
                <Edit2 size={16} color={COLORS.redDark} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <FileText size={16} color={COLORS.redDark} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <MoreVertical size={16} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Product Name */}
          <TextInput
            placeholder="Product Name"
            placeholderTextColor="#9CA3AF"
            value={formData.productName}
            onChangeText={(t) => updateFormData('productName', t)}
            style={styles.input}
          />

          {/* Type + Weight */}
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <View style={styles.inputIconWrap}>
                <TextInput
                  placeholder="Product type"
                  placeholderTextColor="#9CA3AF"
                  value={formData.productType}
                  onChangeText={(t) => updateFormData('productType', t)}
                  style={[styles.input, styles.inputWithIcon]}
                />
                <View style={styles.rightIcon}>
                  <ChevronDown size={18} color="#9CA3AF" />
                </View>
              </View>
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.inputIconWrap}>
                <TextInput
                  placeholder="Weight"
                  placeholderTextColor="#9CA3AF"
                  value={formData.weight}
                  onChangeText={(t) => updateFormData('weight', t)}
                  style={[styles.input, styles.inputWithUnit]}
                  keyboardType={Platform.select({ ios: 'decimal-pad', android: 'numeric' })}
                />
                <View style={styles.unitBadge}>
                  <Text style={styles.unitBadgeText}>/ Kg</Text>
                </View>
              </View>
            </View>
          </View>
          <Text style={styles.hint}>e.g. 1.50kg</Text>

          {/* Dimensions */}
          <View style={styles.dimensionsWrap}>
            <View style={{ flex: 1 }}>
              <View style={styles.rowGap2}>
                <View style={{ flex: 1 }}>
                  <View style={styles.inputIconWrap}>
                    <TextInput
                      placeholder="Width"
                      placeholderTextColor="#9CA3AF"
                      value={formData.width}
                      onChangeText={(t) => updateFormData('width', t)}
                      style={[styles.input, styles.inputWithUnit]}
                      keyboardType={Platform.select({ ios: 'decimal-pad', android: 'numeric' })}
                    />
                    <View style={styles.unitBadgeSm}>
                      <Text style={styles.unitBadgeText}>/ cm</Text>
                    </View>
                  </View>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.inputIconWrap}>
                    <TextInput
                      placeholder="Length"
                      placeholderTextColor="#9CA3AF"
                      value={formData.length}
                      onChangeText={(t) => updateFormData('length', t)}
                      style={[styles.input, styles.inputWithUnit]}
                      keyboardType={Platform.select({ ios: 'decimal-pad', android: 'numeric' })}
                    />
                    <View style={styles.unitBadgeSm}>
                      <Text style={styles.unitBadgeText}>/ cm</Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.inputIconWrap}>
                <TextInput
                  placeholder="Height"
                  placeholderTextColor="#9CA3AF"
                  value={formData.height}
                  onChangeText={(t) => updateFormData('height', t)}
                  style={[styles.input, styles.inputWithUnit]}
                  keyboardType={Platform.select({ ios: 'decimal-pad', android: 'numeric' })}
                />
                <View style={styles.unitBadgeSm}>
                  <Text style={styles.unitBadgeText}>/ cm</Text>
                </View>
              </View>
            </View>

            {/* Diagram */}
            <View style={styles.diagramWrap}>
              <Svg width={100} height={78} viewBox="0 0 90 74">
                <Path d="M10 54V22L45 12L80 22V54L45 64L10 54Z" fill="#F3D2A7" stroke="#DAA16A" strokeWidth={1.5} />
                <Path d="M10 22L45 32L80 22" stroke="#DAA16A" strokeWidth={1.5} />
                <Path d="M45 32V64" stroke="#DAA16A" strokeWidth={1.5} />
                <SvgText x={64} y={18} fontSize={8} fill="#9CA3AF">Height</SvgText>
                <SvgText x={66} y={71} fontSize={8} fill="#9CA3AF">Length</SvgText>
                <SvgText x={18} y={40} fontSize={8} fill="#9CA3AF">Width</SvgText>
              </Svg>
            </View>
          </View>

          {/* Upload */}
          <Text style={styles.uploadLabel}>Upload product photo copy</Text>
          {imageUri ? (
            <View style={{ marginBottom: 10 }}>
              <Image
                source={{ uri: imageUri }}
                style={{ width: '100%', height: 160, borderRadius: 12, marginBottom: 10 }}
                contentFit="cover"
              />
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  style={[styles.uploadBtn, { flex: 1 }]}
                  onPress={async () => {
                    // Replace existing image
                    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
                    if (perm.status !== 'granted') return;
                    const res = await ImagePicker.launchImageLibraryAsync({
                      mediaTypes: ImagePicker.MediaTypeOptions.Images,
                      allowsEditing: true,
                      quality: 0.9,
                    });
                    if (!res.canceled && res.assets?.length) {
                      setImageUri(res.assets[0].uri);
                    }
                  }}
                >
                  <Upload size={18} color="#9CA3AF" />
                  <Text style={styles.uploadBtnText}>Replace</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.uploadBtn, { flex: 1 }]}
                  onPress={() => setImageUri(null)}
                >
                  <X color="#9CA3AF" size={18} />
                  <Text style={styles.uploadBtnText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uploadBtn}
              onPress={async () => {
                // Ask permission then open gallery
                const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (perm.status !== 'granted') return;
                const res = await ImagePicker.launchImageLibraryAsync({
                  mediaTypes: ImagePicker.MediaTypeOptions.Images,
                  allowsEditing: true,
                  quality: 0.9,
                });
                if (!res.canceled && res.assets?.length) {
                  setImageUri(res.assets[0].uri);
                }
              }}
            >
              <Upload size={18} color="#9CA3AF" />
              <Text style={styles.uploadBtnText}>Choose File</Text>
            </TouchableOpacity>
          )}

        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => router.push('/result-details')}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.requestBtn} onPress={() => router.push('/request-courier')}>
            <Text style={styles.requestText}>Request</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    inset: 0 as any,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: COLORS.bg,
    borderRadius: 24,
    overflow: 'hidden',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 6,
    zIndex: 2,
  },
  handleContainer: {
    paddingTop: 10,
  },
  handle: {
    height: 4,
    width: 80,
    alignSelf: 'center',
    backgroundColor: '#FECACA',
    borderRadius: 999,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: COLORS.subText,
  },
  scrollPad: {
    padding: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 12,
  },
  summaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: '#FFF1F2',
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryTitle: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 16,
  },
  summaryDash: { color: '#9CA3AF' },
  summaryType: { color: '#374151', fontSize: 12 },
  iconBtn: { padding: 4 },
  publicRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  publicText: { color: '#6B7280', fontSize: 11 },
  summaryRight: {
    marginLeft: 10,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  summaryMeta: { fontSize: 14, color: '#374151' },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    color: COLORS.text,
    fontSize: 18,
  },
  row: { flexDirection: 'row', gap: 12, marginTop: 12 },
  inputIconWrap: { position: 'relative', justifyContent: 'center' },
  inputWithIcon: { paddingRight: 36 },
  inputWithUnit: { paddingRight: 56 },
  rightIcon: {
    position: 'absolute',
    right: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  unitBadge: {
    position: 'absolute',
    right: 8,
    top: 8,
    bottom: 8,
    alignSelf: 'center',
    backgroundColor: COLORS.redSoft,
    borderRadius: 8,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  unitBadgeSm: {
    position: 'absolute',
    right: 8,
    top: 8,
    bottom: 8,
    alignSelf: 'center',
    backgroundColor: COLORS.redSoft,
    borderRadius: 8,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  unitBadgeText: {
    color: COLORS.redDark,
    fontWeight: '600',
    fontSize: 12,
  },
  hint: { marginTop: 6, marginLeft: 4, color: '#9CA3AF', fontSize: 11 },
  dimensionsWrap: { flexDirection: 'row', gap: 16, marginTop: 10 },
  rowGap2: { flexDirection: 'row', gap: 8 },
  diagramWrap: { width: 110, alignItems: 'center', justifyContent: 'center' },
  uploadLabel: { marginTop: 12, marginBottom: 8, color: '#374151', fontSize: 15, fontWeight: '600' },
  uploadBtn: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadBtnText: { color: '#374151', fontSize: 14 },
  addMoreBtn: {
    marginTop: 14,
    height: 48,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.blueBorder,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  addMoreText: { color: COLORS.blue, fontWeight: '700', fontSize: 16 },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
  cancelBtn: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    backgroundColor: COLORS.grayBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: { color: '#374151', fontWeight: '600' },
  requestBtn: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    backgroundColor: COLORS.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  requestText: { color: 'white', fontWeight: '600' },
});

export default RequestCourierModal;