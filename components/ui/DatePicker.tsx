import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { tokens } from '@/constants/tokens';
import { X } from 'lucide-react-native';

interface DatePickerProps {
  visible: boolean;
  onClose: () => void;
  onDateSelect: (date: string) => void;
  selectedDate?: string;
  minimumDate?: Date;
}

export default function DatePicker({
  visible,
  onClose,
  onDateSelect,
  selectedDate,
  minimumDate,
}: DatePickerProps) {
  const [currentDate, setCurrentDate] = useState(
    selectedDate ? new Date(selectedDate) : new Date()
  );
  const [showPicker, setShowPicker] = useState(false);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setCurrentDate(selectedDate);
      const formattedDate = selectedDate.toISOString().split('T')[0];
      onDateSelect(formattedDate);
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Select Date</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color={tokens.colors.gray[600]} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.pickerContainer}>
            {Platform.OS === 'ios' ? (
              <DateTimePicker
                value={currentDate}
                mode="date"
                display="spinner"
                onChange={handleDateChange}
                minimumDate={minimumDate}
                style={styles.datePicker}
              />
            ) : (
              <DateTimePicker
                value={currentDate}
                mode="date"
                display="default"
                onChange={handleDateChange}
                minimumDate={minimumDate}
                style={styles.datePicker}
              />
            )}
          </View>
          
          {Platform.OS === 'ios' && (
            <TouchableOpacity style={styles.confirmButton} onPress={onClose}>
              <Text style={styles.confirmButtonText}>Done</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: tokens.colors.white,
    borderRadius: tokens.borderRadius.xl,
    padding: tokens.spacing.lg,
    ...tokens.shadows.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  title: {
    fontSize: tokens.fontSize.xl,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.gray[800],
  },
  closeButton: {
    padding: tokens.spacing.xs,
  },
  pickerContainer: {
    marginVertical: tokens.spacing.md,
  },
  datePicker: {
    width: '100%',
  },
  confirmButton: {
    backgroundColor: tokens.colors.primary.main,
    borderRadius: tokens.borderRadius.lg,
    paddingVertical: tokens.spacing.md,
    alignItems: 'center',
    marginTop: tokens.spacing.lg,
  },
  confirmButtonText: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.white,
  },
});
